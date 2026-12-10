import { AsyncPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterModule } from '@angular/router';
import {
    type UtilsReconciliationChange,
    type UtilsReconciliationPreview,
} from '@placeos/ts-client';
import { IconComponent } from '../../ui/icon.component';
import { ResourceNamePipe } from '../../ui/pipes/resource-name.pipe';
import { TranslatePipe } from '../../ui/translate.pipe';
import {
    ownerName,
    resourceRoute,
    resourceTypeKey,
} from './reconciliation-utilities';

/** Lists the blockers, ownership changes and access effects of a plan */
@Component({
    selector: 'app-reconciliation-changes',
    imports: [
        AsyncPipe,
        IconComponent,
        ResourceNamePipe,
        RouterModule,
        TranslatePipe,
    ],
    template: `
        @if (data(); as data) {
            @if (data.blockers.length) {
                <section data-testid="blockers" class="mb-4">
                    <h4
                        class="text-error mb-2 flex items-center gap-2 font-medium"
                    >
                        <icon>block</icon>
                        {{
                            'RECONCILIATION.BLOCKERS'
                                | translate: { count: data.blockers.length }
                        }}
                    </h4>
                    <ul class="space-y-1 text-sm">
                        @for (item of data.blockers; track $index) {
                            <li class="bg-error/10 rounded-sm px-3 py-2">
                                <code class="mr-2">{{ item.code }}</code>
                                {{ item.message }}
                                @if (item.resource_id) {
                                    <span class="opacity-60">
                                        ({{ item.resource_type }}
                                        {{ item.resource_id }})
                                    </span>
                                }
                            </li>
                        }
                    </ul>
                </section>
            }
            @for (warning of data.warnings; track $index) {
                <p
                    class="bg-warning/20 mb-4 flex items-center gap-2 rounded-sm px-3 py-2 text-sm"
                >
                    <icon>warning</icon>{{ warning }}
                </p>
            }
            <section data-testid="changes" class="mb-4">
                <h4 class="mb-2 font-medium">
                    {{
                        'RECONCILIATION.CHANGES'
                            | translate: { count: data.changes.length }
                    }}
                </h4>
                @for (group of change_groups(); track group.type) {
                    <!-- The toggle event renders the view again, so the rows and
                        their name lookups are only made while the group is open -->
                    <details
                        #details
                        class="border-base-200 group mb-2 rounded-sm border"
                        (toggle)="(true)"
                    >
                        <summary
                            class="flex cursor-pointer list-none items-center gap-1 px-3 py-2 text-sm [&::-webkit-details-marker]:hidden"
                        >
                            <icon
                                class="text-xl group-open:rotate-90 motion-safe:transition-transform"
                                >chevron_right</icon
                            >
                            {{ type_key(group.type) | translate }}:
                            {{ group.items.length }}
                        </summary>
                        @if (details.open) {
                            <ul class="divide-base-200 divide-y text-sm">
                                @for (
                                    item of group.items;
                                    track item.resource_id
                                ) {
                                    <li
                                        class="flex flex-wrap items-center gap-2 px-3 py-1"
                                    >
                                        @let name =
                                            (item.resource_id
                                                | resourceName
                                                    : item.resource_type
                                                    : owner_of(item)
                                                | async) || item.resource_id;
                                        @if (
                                            route(
                                                item.resource_type,
                                                item.resource_id
                                            );
                                            as link
                                        ) {
                                            <a
                                                class="underline"
                                                [routerLink]="link"
                                                >{{ name }}</a
                                            >
                                        } @else {
                                            <span>{{ name }}</span>
                                        }
                                        <span class="opacity-60">
                                            <span class="sr-only"
                                                >{{
                                                    'RECONCILIATION.SOURCE'
                                                        | translate
                                                }}:</span
                                            >
                                            {{
                                                owner(
                                                    item.source_organisation_id
                                                ) ||
                                                    ('RECONCILIATION.NO_OWNER'
                                                        | translate)
                                            }}
                                        </span>
                                        <span
                                            class="opacity-60"
                                            aria-hidden="true"
                                            >→</span
                                        >
                                        <span
                                            ><span class="sr-only"
                                                >{{
                                                    'RECONCILIATION.TARGET'
                                                        | translate
                                                }}:</span
                                            >
                                            {{
                                                owner(
                                                    item.target_organisation_id
                                                )
                                            }}</span
                                        >
                                    </li>
                                }
                            </ul>
                        }
                    </details>
                } @empty {
                    <p class="text-sm opacity-60">
                        {{ 'RECONCILIATION.NO_CHANGES' | translate }}
                    </p>
                }
            </section>
            @if (data.access_changes.length) {
                <section data-testid="access-changes" class="mb-4">
                    <h4 class="mb-2 font-medium">
                        {{ 'RECONCILIATION.ACCESS_CHANGES' | translate }}
                    </h4>
                    <ul class="space-y-2 text-sm">
                        @for (
                            item of data.access_changes;
                            track item.authority_id
                        ) {
                            <li
                                class="border-base-200 rounded-sm border px-3 py-2"
                            >
                                <div class="font-medium">
                                    <a
                                        class="underline"
                                        [routerLink]="[
                                            '/domains',
                                            item.authority_id,
                                        ]"
                                        >{{
                                            (item.authority_id
                                                | resourceName
                                                    : 'authority'
                                                    : owner_of(item)
                                                | async) || item.authority_id
                                        }}</a
                                    >
                                    :
                                    <span class="sr-only"
                                        >{{
                                            'RECONCILIATION.SOURCE' | translate
                                        }}:</span
                                    >
                                    {{
                                        owner(item.source_organisation_id) ||
                                            ('RECONCILIATION.NO_OWNER'
                                                | translate)
                                    }}
                                    <span aria-hidden="true">→</span>
                                    <span class="sr-only"
                                        >{{
                                            'RECONCILIATION.TARGET' | translate
                                        }}:</span
                                    >
                                    {{ owner(item.target_organisation_id) }}
                                </div>
                                <div class="opacity-80">
                                    {{
                                        'RECONCILIATION.ACCESS_SUMMARY'
                                            | translate
                                                : {
                                                      users: item.users_affected,
                                                      keys: item.api_keys_affected,
                                                      admins: item.active_administrators,
                                                      support:
                                                          item.active_support,
                                                  }
                                    }}
                                    @if (!item.sample_complete) {
                                        {{
                                            'RECONCILIATION.SAMPLE_PARTIAL'
                                                | translate
                                        }}
                                    }
                                </div>
                            </li>
                        }
                    </ul>
                </section>
            }
            @if (
                data.grant_changes.length || data.target_grant_effects.length
            ) {
                <section data-testid="grant-changes" class="mb-4">
                    <h4 class="mb-2 font-medium">
                        {{ 'RECONCILIATION.GRANT_CHANGES' | translate }}
                    </h4>
                    <ul class="space-y-1 text-sm">
                        @for (item of data.grant_changes; track item.grant_id) {
                            <li>
                                {{
                                    'RECONCILIATION.GRANT_MOVES'
                                        | translate
                                            : {
                                                  user: item.user_id,
                                                  source: owner(
                                                      item.source_scope_id
                                                  ),
                                                  target: owner(
                                                      item.target_scope_id
                                                  ),
                                              }
                                }}
                            </li>
                        }
                        @for (
                            item of data.target_grant_effects;
                            track item.scope_id
                        ) {
                            <li>
                                {{
                                    'RECONCILIATION.GRANT_EFFECT'
                                        | translate
                                            : {
                                                  count: item.grants_affected,
                                                  scope: owner(item.scope_id),
                                              }
                                }}
                            </li>
                        }
                    </ul>
                </section>
            }
            @if (data.retained_organisations.length) {
                <p class="mb-4 text-sm opacity-80">
                    {{
                        'RECONCILIATION.RETAINED'
                            | translate: { names: retained_names() }
                    }}
                </p>
            }
        }
    `,
})
export class ReconciliationChangesComponent {
    /** A preview, or the result of an apply */
    public readonly data = input<UtilsReconciliationPreview | null>(null);
    /** Whether `data` is an apply result, so resources are in their target organisation */
    public readonly applied = input(false);

    public readonly change_groups = computed(() => {
        const groups = new Map<string, UtilsReconciliationChange[]>();
        for (const item of this.data()?.changes || []) {
            groups.set(item.resource_type, [
                ...(groups.get(item.resource_type) || []),
                item,
            ]);
        }
        return [...groups.entries()].map(([type, items]) => ({ type, items }));
    });
    public readonly retained_names = computed(() =>
        (this.data()?.retained_organisations || []).map(ownerName).join(', '),
    );

    /** Organisation that holds a changed resource now, for its name lookup */
    public owner_of(
        item: Pick<
            UtilsReconciliationChange,
            'source_organisation_id' | 'target_organisation_id'
        >,
    ) {
        return this.applied()
            ? item.target_organisation_id
            : item.source_organisation_id;
    }

    public readonly owner = ownerName;
    public readonly route = resourceRoute;
    public readonly type_key = resourceTypeKey;
}
