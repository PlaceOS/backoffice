import { Component, computed, inject, signal } from '@angular/core';
import { type Zone } from '@placeos/ts-client';
import { ItemDrafts } from '../common/item-drafts';
import { querySupportZones as queryZones } from '../common/support-access';

import { moveItemInArray } from '@angular/cdk/drag-drop';

import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ProgressBarComponent } from '../ui/controls/progress-bar.component';
import { TooltipDirective } from '../ui/controls/tooltip.directive';
import { ItemSearchFieldComponent } from '../ui/custom-fields/item-search-field.component';
import { IconComponent } from '../ui/icon.component';
import { SimpleTableComponent } from '../ui/simple-table.component';
import { TranslatePipe } from '../ui/translate.pipe';
import { SystemStateService } from './system-state.service';

@Component({
    selector: 'system-zones',
    template: `
        <div class="flex h-full w-full flex-col">
            <section class="mt-4 mb-2 flex items-center space-x-2 px-4">
                <item-search-field
                    [placeholder]="'SYSTEMS.ZONE_SEARCH' | translate"
                    class="h-12 flex-1"
                    [query_fn]="query_fn"
                    [exclude]="exclude_fn"
                    [clear_on_select]="true"
                    [ngModel]="null"
                    (ngModelChange)="addPendingZone($event)"
                />
            </section>
            <section class="mb-2 flex items-center space-x-2 px-4">
                <button
                    btn
                    ripple
                    [disabled]="!has_changes()"
                    class="inverse flex-1"
                    (click)="clearChanges()"
                >
                    {{ 'COMMON.CLEAR' | translate }}
                </button>
                <button
                    btn
                    ripple
                    class="inverse flex-1"
                    type="button"
                    [disabled]="!has_changes()"
                    [attr.aria-pressed]="viewing_original()"
                    (click)="show_original.set(!show_original())"
                >
                    {{ 'SYSTEMS.VIEW_ORIGINAL' | translate }}
                </button>
                <button
                    btn
                    ripple
                    class="flex-1"
                    [disabled]="!has_changes()"
                    (click)="saveChanges()"
                >
                    {{ 'COMMON.SAVE_CHANGES' | translate }}
                </button>
            </section>
            @if (zone_issues()) {
                <div
                    class="item-center border-warning bg-warning/10 mx-4 mb-2 flex gap-2 overflow-hidden rounded-sm border"
                >
                    <div
                        class="bg-warning text-warning-content flex h-full items-center p-1 text-2xl"
                    >
                        <icon>brightness_alert</icon>
                    </div>
                    <div class="mono px-2 py-3 text-xs">
                        {{ zone_issues() }}
                    </div>
                </div>
            }
            <section class="h-1/2 w-full flex-1 overflow-auto px-4">
                <app-progress-bar
                    mode="indeterminate"
                    class="w-full"
                    [class.invisible]="!loading().zones"
                />
                <simple-table
                    class="block text-sm"
                    [data]="viewing_original() ? original_zones() : zones()"
                    [columns]="[
                        {
                            key: 'name',
                            sticky: 'start',
                            name: 'SYSTEMS.ZONE_FIELD_NAME' | translate,
                            content: name_template,
                            size: 'minmax(14rem, 1fr)',
                        },
                        {
                            key: 'description',
                            priority: 1,
                            name: 'SYSTEMS.ZONE_FIELD_DESCRIPTION' | translate,
                            content: description_template,
                        },
                        {
                            key: 'actions',
                            sticky: 'end',
                            name: 'COMMON.ACTIONS' | translate,
                            hide_name: true,
                            size: '3.5rem',
                            content: actions_template,
                            show: zones().length > 1,
                        },
                    ]"
                    [color]="viewing_original() ? {} : changed_colours()"
                    [can_reorder]="!viewing_original()"
                    (ondrop)="reorder($event)"
                    empty_message="No zones for selected system"
                />
                <div class="h-12 w-full"></div>
                <ng-template #name_template let-row="row">
                    <div
                        class="flex w-full min-w-0 flex-col items-start overflow-hidden px-4 py-2 leading-snug"
                    >
                        <a
                            class="max-w-full truncate text-left font-medium underline"
                            [routerLink]="['/zones', row.id]"
                        >
                            {{ row.name }}
                        </a>
                        <div class="flex max-w-full items-center gap-2">
                            <span class="truncate font-mono text-xs opacity-60">
                                {{ row.id }}
                            </span>
                            <!-- The row tint alone does not show the state -->
                            @if (!viewing_original() && isUnsaved(row)) {
                                <span tag="warning">
                                    {{ 'SYSTEMS.ZONE_UNSAVED' | translate }}
                                </span>
                            }
                        </div>
                    </div>
                </ng-template>
                <ng-template #description_template let-data="data">
                    <div
                        class="w-full overflow-hidden px-4 py-2 text-left text-xs select-text"
                    >
                        {{ data }}
                        @if (!data) {
                            <span class="opacity-60">
                                {{
                                    'SYSTEMS.ZONE_DESCRIPTION_EMPTY' | translate
                                }}
                            </span>
                        }
                    </div>
                </ng-template>
                <ng-template #actions_template let-row="row">
                    <div class="mx-auto flex items-center gap-1 px-2 py-1">
                        <button
                            icon
                            default
                            error
                            ripple
                            [appTooltip]="'SYSTEMS.ZONE_REMOVE' | translate"
                            [attr.aria-label]="
                                ('SYSTEMS.ZONE_REMOVE' | translate) +
                                ': ' +
                                row.name
                            "
                            (click)="removeZone(row)"
                        >
                            <icon>delete</icon>
                        </button>
                    </div>
                </ng-template>
            </section>
        </div>
    `,
    styles: [
        `
            :host {
                height: 100%;
                width: 100%;
            }

            [desc] {
                min-width: 8rem;
            }
        `,
    ],
    imports: [
        ProgressBarComponent,
        TooltipDirective,
        IconComponent,
        TranslatePipe,
        SimpleTableComponent,
        ItemSearchFieldComponent,
        FormsModule,
        RouterModule,
    ],
})
export class SystemZonesComponent {
    private _service = inject(SystemStateService);

    private readonly _drafts = inject(ItemDrafts);

    /** Whether the user chose to see the saved zones, not the changes */
    public readonly show_original = signal(false);

    public readonly original_zones = this._service.zones;

    public readonly item_signal = this._service.item;

    /** Zones that the user added, which are not saved yet */
    public get pending_zones() {
        return this._drafts.current.pending_zones;
    }
    /** Zone ids in the new order. Empty when the order did not change */
    public get zone_order() {
        return this._drafts.current.zone_order;
    }
    /** Whether zones for active item are loading */
    public readonly loading = this._service.loading;
    /**
     * Zones of the active item in the new order. Zones that are not in
     * `zone_order`, such as a zone added after a move, go last
     */
    public readonly zones = computed(() => {
        const order = this.zone_order();
        const rank = (id: string) => {
            const index = order.indexOf(id);
            return index < 0 ? order.length : index;
        };
        return [
            ...this.original_zones(),
            ...this.pending_zones().map((_) => ({ ..._, pending: true })),
        ].sort((a, b) => rank(a.id) - rank(b.id));
    });

    public readonly changed_colours = computed(() => {
        const colours: Record<number, string> = {};
        this.zones().forEach((item, index) => {
            if (this.isUnsaved(item)) colours[index] = 'var(--warn-light)';
        });
        return colours;
    });

    /** Whether the zone is new or moved, and not saved yet */
    public isUnsaved(zone: Zone) {
        return (
            !!this._drafts.current.moved[zone.id] ||
            this.pending_zones().some((_) => _.id === zone.id)
        );
    }

    public readonly zone_issues = computed(() => {
        const item = this.item_signal();
        const zones = this.original_zones();
        if (!item?.email && !item?.map_id) return '';
        // The zones come from a list load, so `tags` can be `null`
        const has_org = zones.find((_) => _.tags?.includes('org'));
        const has_building = zones.find((_) => _.tags?.includes('building'));
        const has_level = zones.find((_) => _.tags?.includes('level'));
        if (has_org && has_building && has_level) return '';
        const missing = [];
        if (!has_org) missing.push('org');
        if (!has_building) missing.push('building');
        if (!has_level) missing.push('level');
        return `Zones with tags required for a room system are missing. [${missing.join(
            ', ',
        )}]`;
    });

    public readonly has_changes = computed(
        () => this.pending_zones().length > 0 || this.zone_order().length > 0,
    );

    /** Whether the table shows the saved zones. Ends when no changes are left */
    public readonly viewing_original = computed(
        () => this.show_original() && this.has_changes(),
    );

    /** Query function for zones */
    public readonly query_fn = (_: string, signal?: AbortSignal) =>
        queryZones({ q: _ }, { signal }).then((resp) => resp.data);

    public readonly exclude_fn = (zone: Zone, __: string) =>
        this.item.zones.indexOf(zone.id) >= 0;

    public readonly removeZone = (z) =>
        z.pending
            ? this.pending_zones.set(
                  this.pending_zones().filter((_) => _.id !== z.id),
              )
            : this._service.removeZone(z);

    public readonly addPendingZone = (z) =>
        this.pending_zones.update((pending) => [...pending, z]);

    /** Adds the pending zones to the system. False when the save fails */
    public readonly savePendingZones = async () => {
        const draft = this._drafts.current;
        const pending = draft.pending_zones();
        if (!pending.length) return true;
        if (!(await this._service.addZones(pending))) return false;
        draft.pending_zones.update((zones) =>
            zones.filter((zone) => !pending.includes(zone)),
        );
        return true;
    };

    /**
     * Saves the new zone order. Saved zones that are not in `zone_order`
     * keep their place at the end, as the table shows them
     */
    public readonly saveZoneOrder = async () => {
        const saved: readonly string[] = this._service.active_item?.zones ?? [];
        const draft = this._drafts.current;
        const original = draft.zone_order();
        const order = original.filter((id) => saved.includes(id));
        order.push(...saved.filter((id) => !order.includes(id)));
        const unchanged = saved.every((id, index) => order[index] === id);
        // Keep the draft when the user cancels or the save fails
        if (!unchanged && !(await this._service.reorderZones(order))) return;
        if (draft.zone_order() !== original) return;
        draft.moved = {};
        draft.zone_order.set([]);
    };

    public async saveChanges() {
        const draft = this._drafts.current;
        const order = draft.zone_order();
        if (
            !(await this.savePendingZones()) ||
            draft !== this._drafts.current ||
            order !== draft.zone_order()
        )
            return;
        await this.saveZoneOrder();
    }

    public clearChanges() {
        this.show_original.set(false);
        this._drafts.current.moved = {};
        this.zone_order.set([]);
        this.pending_zones.set([]);
    }

    public get item() {
        return this._service.active_item;
    }

    public async reorder([previous, current]: [number, number]) {
        const zones = [...this.zones()];
        moveItemInArray(zones, previous, current);
        this._drafts.current.moved[zones[current].id] = true;
        this.zone_order.set(zones.map(({ id }) => id));
    }
}
