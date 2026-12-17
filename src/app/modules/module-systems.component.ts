import { Component, computed, inject, model } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { FormFieldComponent } from '../ui/controls/form-field.component';
import { ProgressBarComponent } from '../ui/controls/progress-bar.component';
import { IconComponent } from '../ui/icon.component';
import { DateFromPipe } from '../ui/pipes/date-from.pipe';
import { SimpleTableComponent } from '../ui/simple-table.component';
import { TranslatePipe } from '../ui/translate.pipe';
import { ModuleStateService } from './module-state.service';

@Component({
    selector: 'module-systems',
    template: `
        <div class="flex h-full flex-col p-4">
            <section class="mb-4 flex items-center">
                <app-form-field class="h-12 flex-1">
                    <div class="prefix" prefix>
                        <icon class="relative -left-0.5 text-2xl">
                            search
                        </icon>
                    </div>
                    <input
                        [(ngModel)]="filter"
                        [attr.aria-label]="'SYSTEMS.SEARCH' | translate"
                        [placeholder]="'SYSTEMS.SEARCH' | translate"
                        class="rounded-none"
                    />
                </app-form-field>
            </section>
            <section class="min-h-0 overflow-auto">
                <app-progress-bar
                    mode="indeterminate"
                    class="w-full"
                    [class.invisible]="loading() !== true"
                />
                <simple-table
                    class="block text-sm"
                    [data]="system_list()"
                    [columns]="[
                        {
                            key: 'name',
                            name: 'COMMON.FIELD_NAME' | translate,
                            content: name_template,
                            size: 'minmax(10rem, 1fr)',
                        },
                        {
                            key: 'module_count',
                            align: 'end',
                            name:
                                'MODULES.SYSTEMS_FIELD_MODULE_COUNT'
                                | translate,
                            size: '10rem',
                        },
                        {
                            key: 'created_at',
                            name: 'COMMON.CREATED_AT' | translate,
                            content: added_template,
                            size: '10rem',
                        },
                    ]"
                    [sortable]="true"
                    [empty_message]="'MODULES.SYSTEMS_EMPTY' | translate"
                />
                <ng-template #name_template let-row="row">
                    <div
                        class="flex max-w-full flex-col items-start overflow-hidden px-4 py-2 leading-snug"
                    >
                        <a
                            class="max-w-full truncate font-medium underline"
                            [routerLink]="['/systems', row.id]"
                        >
                            {{ row.name }}
                        </a>
                        <div class="font-mono text-xs opacity-60">
                            {{ row.id }}
                        </div>
                    </div>
                </ng-template>
                <ng-template #added_template let-row="row">
                    <div class="px-4 py-3">
                        {{ +row.created_at * 1000 | dateFrom }}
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
        `,
    ],
    imports: [
        ProgressBarComponent,
        FormFieldComponent,
        DateFromPipe,
        SimpleTableComponent,
        RouterModule,
        TranslatePipe,
        FormsModule,
        IconComponent,
        RouterModule,
    ],
})
export class ModuleSystemsComponent {
    private _service = inject(ModuleStateService);

    /** Signal holding the value of the search */
    public readonly filter = model('');
    /** Whether systems are being loaded */
    public readonly loading = this._service.loading;
    public readonly systems = this._service.system_list;

    public readonly system_list = computed(() => {
        const filter = this.filter().toLowerCase();
        const systems = this.systems().map((sys) => ({
            ...sys,
            module_count: sys.modules?.length || 0,
        }));
        return filter
            ? systems.filter((sys) => sys.name.toLowerCase().includes(filter))
            : systems;
    });
}
