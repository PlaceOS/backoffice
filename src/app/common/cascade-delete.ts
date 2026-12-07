import {
    Application,
    type Domain,
    domains,
    oauth_applications,
    type System,
    systems,
    type Zone,
    zones as zones_v7,
} from '@placeos/ts-client';
import { orThrow, orThrowPage } from '@placeos/ts-client/compat';
import { tenants as tenants_v7 } from '@placeos/ts-client/staff';
import type { PlaceTenant } from '../admin/staff-api.component';
import { httpError } from './errors';
import { i18n } from './locale.service';
import { tenancyEnforced } from './organisation-access';
import { asDomain, newItem } from './placeos';
import { collectPages, mapPage } from './types';

/**
 * Resolution and execution of "delete the things associated with this item".
 *
 * PlaceOS already cascades most relationships server side — deleting a zone
 * takes its child zones, trigger instances, metadata, settings and group links;
 * deleting a system takes any module used by only that system. The one
 * relationship that is *not* cascaded is `sys.zones`, a text array, so a system
 * whose only zones are deleted is left orphaned with `zones: []`. Everything
 * here exists to close that gap, plus the handful of authority-scoped records
 * that have no foreign key back to `authority`.
 *
 * See tasks/PPT-1203 for the full relationship audit.
 */

/** Page size used when walking collections. Server caps a page at 10000. */
const PAGE_SIZE = 500;
/** Ceiling on zones walked in one subtree, guards against a cyclic `parent_id`. */
const MAX_ZONES = 5000;
/** Ceiling on pages followed for a single query. A longer list is an error */
const MAX_PAGES = 100;
/** Concurrent requests issued while resolving a plan. */
const READ_CONCURRENCY = 8;

/** Kinds of resource a cascade can remove directly. */
export type CascadeResourceType =
    | 'system'
    | 'zone'
    | 'application'
    | 'tenant'
    | 'domain';

/** A resource a cascade removed, or is about to. */
export interface CascadeResource {
    type: CascadeResourceType;
    id: string;
    name: string;
}

/** i18n key for the progress message of each resource type */
const REMOVING_KEY: Record<CascadeResourceType, string> = {
    system: 'CASCADE.REMOVING_SYSTEM',
    zone: 'CASCADE.REMOVING_ZONE',
    application: 'CASCADE.REMOVING_APPLICATION',
    tenant: 'CASCADE.REMOVING_TENANT',
    domain: 'CASCADE.REMOVING_DOMAIN',
};

/** Progress message shown while `resource` is being removed. */
export const removingLabel = (resource: CascadeResource) =>
    i18n(REMOVING_KEY[resource.type], { name: resource.name });

/** A single removal performed as part of a cascade. */
export interface CascadeStep {
    /** What the step removes, reported back once it has run */
    resource: CascadeResource;
    /** Performs the removal. Rejects on failure. */
    run: () => Promise<unknown>;
}

/** What a cascade would do, resolved before the user confirms it. */
export interface CascadePlan {
    /** Lines describing the scope the cascade was resolved over */
    scope: string[];
    /** Lines describing what the cascade will remove */
    summary: string[];
    /** Lines describing what the cascade deliberately leaves alone */
    warnings: string[];
    /** Removals, in the order they must happen */
    steps: CascadeStep[];
}

/** Result of executing a `CascadePlan`. */
export interface CascadeOutcome {
    /** Resources that were removed, in the order they went */
    removed: CascadeResource[];
    /** Steps that threw, kept so the caller can report them */
    failures: { resource: CascadeResource; error: unknown }[];
    /** Steps never attempted because an earlier one failed */
    skipped: CascadeResource[];
}

const emptyPlan = (): CascadePlan => ({
    scope: [],
    summary: [],
    warnings: [],
    steps: [],
});

/**
 * Runs `fn` over `list` in order with at most `limit` requests in flight.
 * After the first failure no new items start; it rejects with that error once
 * the requests in flight settle, so callers see everything that happened.
 */
export async function mapLimit<T, R>(
    list: readonly T[],
    limit: number,
    fn: (item: T) => Promise<R>,
): Promise<R[]> {
    const results: R[] = new Array(list.length);
    let next_index = 0;
    let failure: { error: unknown } | null = null;
    const worker = async () => {
        while (!failure && next_index < list.length) {
            const index = next_index++;
            try {
                results[index] = await fn(list[index]);
            } catch (error) {
                failure ||= { error };
            }
        }
    };
    const size = Math.min(limit, list.length);
    await Promise.all(new Array(size).fill(0).map(() => worker()));
    if (failure) throw failure.error;
    return results;
}

/**
 * IDs of `zone_id` and every zone beneath it, walked breadth first. `parent_id`
 * accepts a comma separated list so this costs one request per level of the
 * tree rather than one per zone.
 */
export async function zoneSubtreeIds(zone_id: string): Promise<string[]> {
    if (!zone_id) return [];
    const found = [zone_id];
    const seen = new Set(found);
    let level = [zone_id];
    while (level.length) {
        // Truncating here would understate the tree, which decides both what
        // gets deleted and whether another domain shares it. Same reasoning as
        // `collectPages`: an incomplete answer must not look like a complete
        // one.
        if (found.length >= MAX_ZONES) {
            throw new Error(
                `Zone tree beneath ${zone_id} exceeds ${MAX_ZONES} zones`,
            );
        }
        const children = await collectPages(
            zones_v7
                .query({ parent_id: level, limit: PAGE_SIZE })
                .then(orThrowPage),
            MAX_PAGES,
        );
        level = [];
        for (const zone of children) {
            if (!zone?.id || seen.has(zone.id)) continue;
            seen.add(zone.id);
            found.push(zone.id);
            level.push(zone.id);
        }
    }
    return found;
}

/** Systems in a zone subtree, split by whether they survive its removal. */
export interface ZoneSystemSplit {
    /** Systems whose every zone is inside the subtree — these would be orphaned */
    orphaned: System[];
    /** Systems that also belong to a zone outside the subtree — these are kept */
    retained: System[];
}

/**
 * Resolves the systems attached to a zone subtree.
 *
 * `GET /systems?zone_id=` ANDs its zone list server side, so "in any of these
 * zones" needs one query per zone, deduplicated by system id.
 *
 * Listing results can be stale by the time they are acted on — a concurrent
 * edit can race this walk, and older backends serve the listing from a
 * lagging search index. Since a stale `zones` array here would mean deleting
 * a system that still belongs somewhere, every removal candidate is re-read
 * through `systems.show` (which reads the database) and re-checked before it
 * makes the list.
 */
export async function splitZoneSystems(
    zone_ids: string[],
): Promise<ZoneSystemSplit> {
    const subtree = new Set(zone_ids);
    // A system with no zones at all is not "entirely inside" the subtree — it
    // has no relationship to it. `[].every()` is `true`, so without the length
    // check a system whose zones were just cleared, and which the search index
    // still lists under this zone, would be treated as orphaned and deleted.
    const inside = (system: System) => {
        const zones = system.zones || [];
        return zones.length > 0 && zones.every((id) => subtree.has(id));
    };

    const found = new Map<string, System>();
    // Not caught, for the same reason as the domain listings: a zone whose
    // systems cannot be listed would contribute nothing to the plan, and the
    // zone would then be deleted with those systems still inside it.
    const pages = await mapLimit(zone_ids, READ_CONCURRENCY, (zone_id) =>
        collectPages(
            systems
                .query({ zone_id: [zone_id], limit: PAGE_SIZE })
                .then(orThrowPage),
            MAX_PAGES,
        ),
    );
    for (const list of pages) {
        for (const system of list) if (system?.id) found.set(system.id, system);
    }

    const candidates: System[] = [];
    const retained: System[] = [];
    for (const system of found.values()) {
        (inside(system) ? candidates : retained).push(system);
    }

    const confirmed = await mapLimit(candidates, READ_CONCURRENCY, (system) =>
        systems
            .show({ sys_id: system.id })
            .then(orThrow)
            // Only a 404 means the system is gone. Any other failure stops
            // the plan, so a system is never left out by mistake.
            .catch((error: unknown) => {
                if (httpError(error)?.status === 404) return null;
                throw error;
            }),
    );
    const orphaned: System[] = [];
    confirmed.forEach((current) => {
        // A system that has since been deleted, or that has picked up a zone
        // outside the subtree, is left alone.
        if (!current) return;
        (inside(current) ? orphaned : retained).push(current);
    });
    return { orphaned, retained };
}

/**
 * Resolves the removals needed so that deleting `zone_id` does not leave
 * orphaned systems behind. Does **not** include removal of the zone itself —
 * for a zone delete that is the caller's existing `remove` action, and for a
 * domain delete `planDomainCascade` appends it.
 */
export async function planZoneCascade(
    zone_id: string,
    /** Subtree ids, when the caller has already walked them. */
    subtree_ids?: string[],
): Promise<CascadePlan> {
    const plan = emptyPlan();
    const zone_ids = subtree_ids ?? (await zoneSubtreeIds(zone_id));
    if (!zone_ids.length) return plan;
    const { orphaned, retained } = await splitZoneSystems(zone_ids);
    const module_count = new Set(
        orphaned.flatMap((system) => [...(system.modules || [])]),
    ).size;

    const child_count = zone_ids.length - 1;
    if (child_count) {
        plan.scope.push(
            i18n('CASCADE.SCOPE_ZONES', { count: child_count }, child_count),
        );
    }
    if (orphaned.length) {
        plan.summary.push(
            i18n(
                'CASCADE.REMOVE_SYSTEMS',
                { count: orphaned.length },
                orphaned.length,
            ),
        );
        if (module_count) {
            plan.summary.push(
                i18n(
                    'CASCADE.REMOVE_MODULES',
                    { count: module_count },
                    module_count,
                ),
            );
        }
    }
    if (retained.length) {
        plan.warnings.push(
            i18n(
                'CASCADE.KEEP_SYSTEMS',
                { count: retained.length },
                retained.length,
            ),
        );
    }
    plan.steps = orphaned.map((system) => ({
        resource: {
            type: 'system' as const,
            id: system.id,
            name: system.name,
        },
        run: () => systems.destroy({ sys_id: system.id }).then(orThrow),
    }));
    return plan;
}

/**
 * Tenants configured in the staff API against `domain`.
 *
 * Not caught. This listing crosses a service boundary — staff API is separate
 * and its tenants index is admin gated — so it fails for reasons that have
 * nothing to do with the domain having no tenant: a restart, an ingress 502, a
 * token that PlaceOS accepts but staff API does not. Returning an empty list
 * for those made the plan say "Nothing else to remove", which is a positive
 * claim of absence, and the tenant would then survive the domain that owned it
 * still holding its encrypted calendar credentials.
 */
async function domainTenants(domain: string): Promise<PlaceTenant[]> {
    if (!domain) return [];
    const tenants = await tenants_v7.query({}).then(orThrow);
    return tenants.filter((tenant) => tenant?.domain === domain);
}

/** The `org_zone` a domain points at, if it declares one. */
function orgZoneId(domain: Domain): string {
    return `${domain?.config?.org_zone || ''}`;
}

/**
 * Resolves the removals associated with a domain.
 *
 * Users, auth sources, groups, playlists, signage plugins, shorteners, pending
 * mail, asset categories and alert dashboards already cascade when the domain
 * is deleted (model callbacks and DB foreign keys), so they are not listed
 * here. What does not cascade — and so is handled here — is OAuth applications
 * (`oauth_applications.owner_id` has no foreign key) and the staff API tenant
 * (a separate service, linked only by matching domain name).
 *
 * Zones are only reachable through the `authority.config.org_zone` convention.
 * That convention is not exclusive — multiple domains can and do point at the
 * same org zone — so the zone tree is only included when no other domain
 * references it.
 */
export async function planDomainCascade(domain: Domain): Promise<CascadePlan> {
    const plan = emptyPlan();
    const org_zone_id = orgZoneId(domain);
    // Read once, so the domain query and the zone decision below agree
    const enforced = tenancyEnforced();
    // None of these are caught. A failed or truncated listing used to read as
    // "nothing found", which is the dangerous direction: an unavailable
    // ownership list makes a shared org zone look unshared, and this function
    // would then plan to delete another domain's zone tree. Letting the
    // rejection through means the caller cannot offer a cascade it has not
    // been able to size.
    const [applications, tenants, all_domains] = await Promise.all([
        collectPages(
            oauth_applications
                .query({ authority_id: domain.id, limit: PAGE_SIZE })
                .then(orThrowPage)
                // The API document gives the list items as plain JSON
                .then((page) =>
                    mapPage(page, (item) => newItem(Application, item)),
                ),
            MAX_PAGES,
        ),
        domainTenants(domain.domain),
        // Under enforcement the list has one organisation, so the zone stays
        // (below). Without it, no selection lists the domains of every
        // organisation, so none that uses the zone is hidden.
        org_zone_id && !enforced
            ? collectPages(
                  domains
                      .query({ limit: PAGE_SIZE, organisation_id: null })
                      .then(orThrowPage)
                      .then((page) => mapPage(page, asDomain)),
                  MAX_PAGES,
              )
            : Promise.resolve([] as Domain[]),
    ]);

    if (applications.length) {
        plan.summary.push(
            i18n(
                'CASCADE.REMOVE_APPLICATIONS',
                { count: applications.length },
                applications.length,
            ),
        );
        plan.steps.push(
            ...applications.map((application) => ({
                resource: {
                    type: 'application' as const,
                    id: `${application.id}`,
                    name: application.name,
                },
                run: () =>
                    oauth_applications
                        .destroy({ id: application.id })
                        .then(orThrow),
            })),
        );
    }

    if (tenants.length) {
        plan.summary.push(
            i18n(
                'CASCADE.REMOVE_TENANTS',
                { count: tenants.length },
                tenants.length,
            ),
        );
        plan.steps.push(
            ...tenants.map((tenant) => ({
                resource: {
                    type: 'tenant' as const,
                    id: `${tenant.id}`,
                    name: tenant.name || tenant.domain,
                },
                run: () => tenants_v7.destroy({ id: tenant.id }).then(orThrow),
            })),
        );
    }

    if (!org_zone_id) {
        plan.warnings.push(i18n('CASCADE.NO_ORG_ZONE'));
        return plan;
    }
    // A domain of another organisation can still use the zone tree, and
    // under enforcement this check cannot see it
    if (enforced) {
        plan.warnings.push(i18n('CASCADE.ORG_ZONE_UNCHECKED'));
        return plan;
    }

    // Deleting the org zone destroys every zone beneath it as well — `Zone`
    // declares its children `dependent: :destroy`. So another domain is
    // affected not only when it points at this exact zone, but when it points
    // at anything inside the tree that is about to go. Comparing ids alone let
    // a domain whose org zone was a *child* of this one be silently destroyed.
    const org_subtree_ids = await zoneSubtreeIds(org_zone_id);
    const org_subtree = new Set(org_subtree_ids);
    const sharing = all_domains.filter((other) => {
        if (other.id === domain.id) return false;
        const other_zone = orgZoneId(other);
        return !!other_zone && org_subtree.has(other_zone);
    });
    if (sharing.length) {
        plan.warnings.push(
            i18n('CASCADE.ORG_ZONE_SHARED', {
                names: sharing.map((other) => other.name).join(', '),
            }),
        );
        return plan;
    }

    const org_zone: Zone | null = await zones_v7
        .show({ id: org_zone_id })
        .then(orThrow)
        .catch(() => null);
    if (!org_zone) {
        plan.warnings.push(
            i18n('CASCADE.ORG_ZONE_MISSING', { id: org_zone_id }),
        );
        return plan;
    }

    // Reuse the walk done for the sharing check rather than repeating it.
    const zone_plan = await planZoneCascade(org_zone_id, org_subtree_ids);
    // The org zone line already says "and everything beneath it", so the zone
    // plan's own scope line would just repeat it.
    plan.scope.push(i18n('CASCADE.SCOPE_ORG_ZONE', { name: org_zone.name }));
    plan.summary.push(...zone_plan.summary, i18n('CASCADE.REMOVE_ORG_ZONE'));
    plan.warnings.push(...zone_plan.warnings);
    plan.steps.push(...zone_plan.steps, {
        resource: {
            type: 'zone' as const,
            id: org_zone_id,
            name: org_zone.name,
        },
        run: () => zones_v7.destroy({ id: org_zone_id }).then(orThrow),
    });
    return plan;
}

/** System removals run at once. Each is independent of the others. */
const SYSTEM_REMOVAL_CONCURRENCY = 4;

/**
 * Executes a plan's steps in order. Neighbouring system removals do not
 * depend on each other, so they run a few at a time; every other step runs on
 * its own. Each system removal cascades work on the server, which is why the
 * pool stays small.
 *
 * The run stops at the first failure. Steps are ordered so that later ones
 * depend on earlier ones having gone: `planDomainCascade` appends the org zone
 * after the systems inside it, so carrying on past a failed system removal
 * would delete the zone out from under it. No new step starts after a
 * failure, removals already in flight finish, and everything not attempted is
 * reported as skipped.
 */
export async function runCascade(
    plan: CascadePlan,
    progress: (message: string) => void = () => undefined,
): Promise<CascadeOutcome> {
    const outcome: CascadeOutcome = { removed: [], failures: [], skipped: [] };
    const steps = plan.steps;
    const total = steps.length;
    const runStep = async (index: number) => {
        const step = steps[index];
        if (outcome.failures.length) {
            outcome.skipped.push(step.resource);
            return;
        }
        progress(
            i18n('CASCADE.PROGRESS', {
                step: removingLabel(step.resource),
                index: index + 1,
                total,
            }),
        );
        try {
            await step.run();
            outcome.removed.push(step.resource);
        } catch (error) {
            outcome.failures.push({ resource: step.resource, error });
        }
    };
    // `start` grows by at least one each pass, so this ends after `total`
    for (let start = 0; start < total; ) {
        let end = start + 1;
        if (steps[start].resource.type === 'system') {
            while (end < total && steps[end].resource.type === 'system') end++;
        }
        const indexes = Array.from(
            { length: end - start },
            (_, offset) => start + offset,
        );
        // `runStep` records failures rather than throwing
        await mapLimit(indexes, SYSTEM_REMOVAL_CONCURRENCY, runStep);
        start = end;
    }
    return outcome;
}
