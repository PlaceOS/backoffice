import { Component, computed, inject, model } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { FormFieldComponent } from '../ui/controls/form-field.component';
import { ProgressBarComponent } from '../ui/controls/progress-bar.component';
import { IconComponent } from '../ui/icon.component';
import { SimpleTableComponent } from '../ui/simple-table.component';
import { TranslatePipe } from '../ui/translate.pipe';
import { ZonesStateService } from './zones-state.service';

@Component({
    selector: 'zone-children',
    template: `
        <div class="flex h-full min-h-0 w-full flex-col p-4">
            <div class="flex items-center">
                <app-form-field class="flex-1">
                    <div class="prefix" prefix>
                        <icon class="relative -left-0.5 text-2xl">
                            search
                        </icon>
                    </div>
                    <input
                        [(ngModel)]="filter"
                        name="search-filter"
                        [attr.aria-label]="'ZONES.SEARCH' | translate"
                        [placeholder]="'ZONES.SEARCH' | translate"
                    />
                </app-form-field>
            </div>
            <app-progress-bar
                mode="indeterminate"
                class="w-full"
                [class.invisible]="!loading()"
            />
            <simple-table
                class="block min-h-0 w-full flex-1 text-sm"
                [virtual_row_height]="64"
                [data]="children()"
                [columns]="[
                    {
                        key: 'name',
                        name: 'COMMON.FIELD_NAME' | translate,
                        content: name_template,
                    },
                    {
                        key: 'description',
                        name: 'COMMON.FIELD_DESCRIPTION' | translate,
                        content: description_template,
                    },
                ]"
                [sortable]="true"
                [empty_message]="'ZONES.CHILDREN_EMPTY' | translate"
            />
            <ng-template #name_template let-row="row">
                <div
                    class="flex max-w-full flex-col items-start overflow-hidden px-4 py-2 leading-snug"
                >
                    <a
                        class="max-w-full truncate font-medium underline"
                        [routerLink]="['/zones', row.id]"
                    >
                        {{ row.name }}
                    </a>
                    <div class="font-mono text-xs opacity-60">
                        {{ row.id }}
                    </div>
                </div>
            </ng-template>
            <ng-template #description_template let-data="data">
                <div
                    class="line-clamp-3 w-full px-4 text-xs wrap-anywhere select-text"
                    [title]="data || ''"
                >
                    {{ data }}
                    @if (!data) {
                        <span class="opacity-60">
                            {{ 'ZONES.DESCRIPTION_EMPTY' | translate }}
                        </span>
                    }
                </div>
            </ng-template>
        </div>
    `,
    styles: [
        `
            :host {
                width: 100%;
                height: 100%;
            }
        `,
    ],
    imports: [
        ProgressBarComponent,
        FormFieldComponent,
        TranslatePipe,
        SimpleTableComponent,
        IconComponent,
        FormsModule,
        RouterModule,
    ],
})
export class ZoneChildrenComponent {
    private _state = inject(ZonesStateService);

    public readonly filter = model('');
    public readonly loading = this._state.loading;
    private readonly _children = this._state.children;
    /** List of triggers associated with the zone */
    public readonly children = computed(() => {
        const filter = this.filter().toLowerCase();
        const zones = this._children();
        return !filter
            ? zones
            : zones.filter((sys) => sys.name.toLowerCase().includes(filter));
    });
}
