import { AsyncPipe } from '@angular/common';
import { Component, computed, effect, inject, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { type Domain, domains, type Group, groups } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';
import { TooltipDirective } from '../ui/controls/tooltip.directive';
import { DateFromPipe } from '../ui/pipes/date-from.pipe';
import { MarkdownPipe } from '../ui/pipes/markdown.pipe';
import { TranslatePipe } from '../ui/translate.pipe';
import { groupPermissionLabels } from './group-permissions';
import { GroupStateService } from './group-state.service';

@Component({
    selector: 'group-about',
    template: `
        <section class="mb-4 flex flex-col gap-4 p-4 md:flex-row">
            <div class="w-full">
                <div class="record-fields">
                    @if (item()?.authority_id) {
                        <div class="record-label">
                            {{ 'GROUPS.AUTHORITY_ID' | translate }}
                        </div>
                        <a
                            class="text-sm underline select-text"
                            [routerLink]="[
                                '/domains',
                                item()?.authority_id,
                                'about',
                            ]"
                        >
                            {{ authority()?.name || item()?.authority_id }}
                        </a>
                    }
                    @if (item()?.parent_id) {
                        <div class="record-label">
                            {{ 'GROUPS.PARENT_ID' | translate }}
                        </div>
                        <a
                            class="text-sm underline select-text"
                            [routerLink]="[
                                '/groups',
                                item()?.parent_id,
                                'about',
                            ]"
                        >
                            {{ parent()?.name || item()?.parent_id }}
                        </a>
                    }
                    <div class="record-label">
                        {{ 'GROUPS.SUBSYSTEMS' | translate }}
                    </div>
                    <div class="-mx-1 flex flex-1 flex-wrap">
                        @for (
                            subsystem of item()?.subsystems || [];
                            track subsystem
                        ) {
                            <div
                                tag
                                class="mono m-1 max-w-full whitespace-normal select-text"
                            >
                                {{ subsystem }}
                            </div>
                        }
                        @if (!item()?.subsystems?.length) {
                            <span class="text-muted">{{
                                'GROUPS.SUBSYSTEMS_EMPTY' | translate
                            }}</span>
                        }
                    </div>
                    <div class="record-label">
                        {{ 'GROUPS.DEFAULT_PERMISSIONS' | translate }}
                    </div>
                    <div class="-mx-1 flex flex-1 flex-wrap">
                        @for (
                            label of permissionLabels(
                                item()?.default_permissions || 0
                            );
                            track label
                        ) {
                            <span tag class="max-w-full whitespace-normal">
                                {{ label | translate }}
                            </span>
                        } @empty {
                            <span class="text-muted">{{
                                'COMMON.NONE' | translate
                            }}</span>
                        }
                    </div>
                    <div class="record-label">
                        {{ 'GROUPS.AD_GROUPS' | translate }}
                    </div>
                    <div class="flex flex-col gap-1">
                        @for (ad_group of ad_groups(); track ad_group.id) {
                            <div class="flex flex-wrap items-center gap-1">
                                <span class="text-sm select-text">
                                    {{ ad_group.name }}
                                </span>
                                <span
                                    class="mono text-muted text-xs select-text"
                                >
                                    {{ ad_group.id }}
                                </span>
                                @for (
                                    label of permissionLabels(
                                        ad_group.permissions
                                    );
                                    track label
                                ) {
                                    <span
                                        tag
                                        class="max-w-full whitespace-normal"
                                    >
                                        {{ label | translate }}
                                    </span>
                                }
                            </div>
                        } @empty {
                            <span class="text-muted">{{
                                'GROUPS.AD_GROUPS_EMPTY' | translate
                            }}</span>
                        }
                    </div>
                    <div class="record-label">
                        {{ 'GROUPS.CHILDREN_COUNT' | translate }}
                    </div>
                    <div class="select-text">
                        {{ item()?.children_count || 0 }}
                    </div>
                    <div class="record-label">
                        {{ 'COMMON.CREATED_AT' | translate }}
                    </div>
                    <div class="flex items-center">
                        <span
                            class="select-text"
                            [appTooltip]="item()?.created_at"
                        >
                            {{ created_at() * 1000 | dateFrom }}
                        </span>
                    </div>
                    <div class="record-label">
                        {{ 'COMMON.UPDATED_AT' | translate }}
                    </div>
                    <div class="flex items-center">
                        <span
                            class="select-text"
                            [appTooltip]="item()?.updated_at"
                        >
                            {{ updated_at() * 1000 | dateFrom }}
                        </span>
                    </div>
                </div>
            </div>
        </section>
        @if (item()?.description) {
            <div class="border-divider w-full rounded-lg border">
                <h3 class="section-heading px-4 pt-4">
                    {{ 'COMMON.FIELD_DESCRIPTION' | translate }}
                </h3>
                <div
                    class="markdown selectable w-full overflow-auto p-4 text-sm"
                    [innerHTML]="item()?.description | markdown | async"
                ></div>
            </div>
        }
    `,
    styles: [
        `
            :host {
                height: 100%;
                width: 100%;
            }
        `,
    ],
    imports: [
        TooltipDirective,
        TranslatePipe,
        DateFromPipe,
        MarkdownPipe,
        RouterModule,
        AsyncPipe,
    ],
})
export class GroupAboutComponent {
    private _service = inject(GroupStateService);

    public readonly item = this._service.item;
    public readonly parent = signal<Group | null>(null);
    public readonly authority = signal<Domain | null>(null);
    public readonly permissionLabels = groupPermissionLabels;
    public readonly ad_groups = computed(() =>
        Object.entries(this.item()?.ad_group_mappings || {}).map(
            ([id, [name, permissions]]) => ({ id, name, permissions }),
        ),
    );
    public readonly created_at = computed(
        () => Date.parse(this.item()?.created_at || '') / 1000,
    );
    public readonly updated_at = computed(
        () => Date.parse(this.item()?.updated_at || '') / 1000,
    );
    constructor() {
        effect(() => {
            const authority_id = this.item()?.authority_id;
            this.authority.set(null);
            if (authority_id) void this.loadAuthority(authority_id);
        });
        effect(() => {
            const parent_id = this.item()?.parent_id;
            this.parent.set(null);
            if (parent_id) void this.loadParent(parent_id);
        });
    }

    private async loadAuthority(authority_id: string) {
        const authority = await domains
            .show({ id: authority_id })
            .then(orThrow)
            .catch(() => null);
        if (this.item()?.authority_id === authority_id) {
            this.authority.set(authority);
        }
    }

    private async loadParent(parent_id: string) {
        const parent = await groups
            .show({ id: parent_id })
            .then(orThrow)
            .catch(() => null);
        if (this.item()?.parent_id === parent_id) this.parent.set(parent);
    }
}
