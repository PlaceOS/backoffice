import { computed, signal } from '@angular/core';
import {
    organisations as organisations_api,
    type OrganisationsCurrentReach,
    type OrganisationsSummary,
    type User,
} from '@placeos/ts-client';
import { CallFailed, orThrowPage } from '@placeos/ts-client/compat';
import { setOrganisation } from './placeos';
import { collectPages } from './types';
import { current_user } from './user-state';

/** Organisations to load for the switcher, at most */
const ORGANISATIONS_MAX = 5000;
/** Time for all discovery requests. Less than the 30 s start-up limit, so a retry fits */
const DISCOVERY_TIMEOUT_MS = 15_000;

let storage_key = '';
const _reach = signal<OrganisationsCurrentReach | null>(null);
const _organisations = signal<readonly OrganisationsSummary[]>([]);
const _selected_id = signal('');

/** The caller's reach, or null when the API has no organisation routes */
export const reach = _reach.asReadonly();
/** Organisations the caller can reach, sorted by name */
export const organisations = _organisations.asReadonly();
/** Organisation selected for every request, or `''` for the API default */
export const selected_organisation_id = _selected_id.asReadonly();

/** Whether the API has organisation routes. Older APIs do not */
export const tenancyAvailable = computed(() => !!_reach());
/** Whether the API keeps organisations separate */
export const tenancyEnforced = computed(() => !!_reach()?.enforcing);
/** Cluster staff: administrators of the management organisation */
export const isClusterReach = computed(() => _reach()?.reach === 'cluster');
/** The organisation that owns the login domain */
export const home_organisation = computed(() => _reach()?.organisation || null);
export const home_partner = computed(() => _reach()?.partner || null);
/** Enforced, and the login domain has no organisation, so it reaches no estate */
export const selectionRequired = computed(
    () => !!_reach()?.selection_required && !_selected_id(),
);
/** The switcher is only useful with more than one organisation */
export const hasOrganisationPicker = computed(
    () => tenancyAvailable() && _organisations().length > 1,
);
/**
 * Without enforcement an unselected list spans every organisation. With it,
 * requests without a selection use the home organisation.
 */
export const canSelectAll = computed(
    () => tenancyAvailable() && !tenancyEnforced(),
);
/**
 * The organisation that requests operate in. With enforcement and no
 * selection it is the home organisation, while `selected_organisation_id`
 * stays `''`. `null` when that organisation is not in the loaded list: every
 * organisation if `canSelectAll()`, an older API, or a login domain with no
 * organisation.
 */
export const selected_organisation = computed(() => {
    const id = _selected_id() || (canSelectAll() ? '' : home_id());
    return _organisations().find((item) => item.id === id) || null;
});

const home_id = computed(() => _reach()?.organisation?.id || '');

/** Name of an organisation in reach, or `''` */
export function organisationName(id: string | null | undefined) {
    if (!id) return '';
    return _organisations().find((item) => item.id === id)?.name || '';
}

function savedOrganisationId() {
    try {
        return localStorage.getItem(storage_key) || '';
    } catch {
        /* Storage is optional. */
        return '';
    }
}

/**
 * Save the organisation to use for every request. The app reloads after a
 * switch so that no data from the previous organisation remains.
 * @returns false when the organisation is not in reach
 */
export function saveOrganisation(id: string) {
    if (id && !_organisations().some((item) => item.id === id)) return false;
    if (!id && !canSelectAll() && !home_id()) return false;
    try {
        localStorage.setItem(storage_key, id);
    } catch {
        return false;
    }
    return true;
}

/** @private Browser navigation, replaceable in tests */
export const app_location = {
    hash: () => location.hash,
    reload: (hash: string) => {
        location.hash = hash;
        location.reload();
    },
};

/**
 * Where to open the app after a switch. Item IDs belong to the previous
 * organisation, so an item page becomes its section's list.
 */
export function switchTarget(hash: string) {
    const path = hash.replace(/^#?\/?/, '').split(/[?#]/)[0];
    const [section] = path.split('/');
    if (!section) return '#/';
    if (section === 'admin') return `#/${path}`;
    return `#/${section}/-`;
}

/**
 * Save the organisation and reload the app in it
 * @returns false when the organisation is unchanged or not in reach
 */
export function switchOrganisation(id: string) {
    if (id === _selected_id() || !saveOrganisation(id)) return false;
    app_location.reload(switchTarget(app_location.hash()));
    return true;
}

/** Clear the state, for sign out and tests */
export function resetOrganisationAccess() {
    _reach.set(null);
    _organisations.set([]);
    _selected_id.set('');
    setOrganisation('');
}

/**
 * Load the caller's reach and the organisations they can switch between,
 * and select the saved organisation for every later request. Requests made
 * before this resolves use the API default.
 * A 404 from `organisations/current` means an older API, and clears the state.
 * @throws when discovery fails in another way or takes longer than
 * `DISCOVERY_TIMEOUT_MS`, so that the caller retries instead of starting in
 * the wrong organisation. The state from the last load stays.
 */
export async function loadOrganisationAccess(
    user: Pick<User, 'id' | 'authority_id'>,
) {
    storage_key = `BACKOFFICE.organisation.${user.authority_id}.${user.id}`;
    // The selection is not sent: the reach is of the login domain
    const signal = AbortSignal.timeout(DISCOVERY_TIMEOUT_MS);
    const result = await organisations_api.current(
        { organisation_id: null },
        { signal },
    );
    if (result.ok === false) {
        const { error } = result;
        // Older APIs do not have the route
        if (error.kind === 'http' && error.status === 404) {
            return resetOrganisationAccess();
        }
        throw new CallFailed(error);
    }
    const details = result.value.data;
    const list =
        details.organisations ??
        (await collectPages(
            organisations_api
                .query({ limit: 500, organisation_id: null }, { signal })
                .then(orThrowPage),
            ORGANISATIONS_MAX / 500,
        ));
    const sorted = list
        .filter((item) => !!item.id)
        .sort((a, b) => a.name.localeCompare(b.name));
    const saved = savedOrganisationId();
    const selected = sorted.some(({ id }) => id === saved) ? saved : '';
    _organisations.set(sorted);
    _selected_id.set(selected);
    setOrganisation(selected);
    _reach.set(details);
}

/**
 * The `organisation_id` input of `domains.update`. The client does not add the
 * selection there, because without enforcement the parameter moves the domain.
 * With enforcement it selects the organisation of the domain.
 */
export function domainUpdateScope(): { organisation_id?: string } {
    const id = _selected_id();
    return tenancyEnforced() && id ? { organisation_id: id } : {};
}

/** Cluster administrators repair ownership on the Reconciliation page */
export const canReconcile = computed(
    () => isClusterReach() && !!current_user()?.sys_admin,
);

/** Admin sections whose every request needs cluster reach under enforcement */
const CLUSTER_ONLY_SECTIONS = ['clusters', 'brokers'];

/** Hide sections the API refuses outright, instead of showing a page of errors */
export function isClusterOnlySectionHidden(section: string) {
    return (
        CLUSTER_ONLY_SECTIONS.includes(section) &&
        tenancyEnforced() &&
        !isClusterReach()
    );
}
