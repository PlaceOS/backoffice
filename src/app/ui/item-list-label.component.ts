import { AsyncPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { PlaceDriverRole } from '@placeos/ts-client/compat';
import type { DisplayItem } from './item-details.component';
import { ResourceNamePipe } from './pipes/resource-name.pipe';
import { TranslatePipe } from './translate.pipe';

interface ListItem extends DisplayItem {
    parent_id?: string;
    deleted?: boolean;
    uri?: string;
    ip?: string;
    control_system_id?: string;
    control_system?: { name?: string };
    repo_type?: string;
}

/** Keep picker and sidebar names in step with the details header. */
@Component({
    selector: 'item-list-label',
    host: { class: 'block min-w-0' },
    imports: [AsyncPipe, ResourceNamePipe, TranslatePipe],
    template: `
        @let row = item();
        <div class="flex min-w-0 items-center gap-2">
            <p class="min-w-0 flex-1 truncate">{{ name() }}</p>
            @if (route() === 'users' && row.deleted) {
                <span
                    class="bg-error text-error-content shrink-0 rounded-full px-2 py-0.5 text-xs"
                >
                    {{ 'USERS.DELETED' | translate }}
                </span>
            }
        </div>
        @if (route() === 'zones') {
            <!-- A touch user can scroll a long ID without opening the record. -->
            <div
                extra
                class="mt-1 overflow-x-auto text-xs whitespace-nowrap opacity-75"
            >
                <span class="mono">{{ row.id }}</span>
                @if (row.parent_id) {
                    ·
                    {{
                        (row.parent_id | resourceName: 'zone' | async) ||
                            row.parent_id
                    }}
                }
                @if (row.name && row.name !== name()) {
                    · {{ row.name }}
                }
            </div>
        } @else {
            <div extra class="mono mt-1 truncate text-xs opacity-75">
                {{ detail() }}
            </div>
        }
    `,
})
export class ItemListLabelComponent {
    public readonly item = input.required<ListItem>();
    public readonly route = input.required<string>();
    public readonly name = computed(() => {
        const row = this.item();
        return row.display_name || row.custom_name || row.name || '<Unnamed>';
    });
    public readonly detail = computed(() => {
        const row = this.item();
        const extra = this._extra();
        return row.name && row.name !== this.name()
            ? `${row.name} · ${extra}`
            : extra;
    });

    private _extra() {
        const row = this.item();
        if (this.route() === 'modules') {
            if (row.role === PlaceDriverRole.Service) return row.uri || row.id;
            if (row.role === PlaceDriverRole.Logic)
                return (
                    [row.control_system?.name, row.control_system_id]
                        .filter(Boolean)
                        .join(' | ') || row.id
                );
            return row.ip || row.id;
        }
        if (this.route() === 'repositories') return row.repo_type || row.id;
        return row.id;
    }
}
