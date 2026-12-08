import { Component, computed, inject, model, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import {
    type Module,
    type System,
    systems as systems_v7,
} from '@placeos/ts-client';
import { orThrowPage } from '@placeos/ts-client/compat';

import {
    MODULE_STATUS_TONES,
    moduleStatus,
} from '../modules/modules.utilities';
import { BindingDirective } from '../ui/binding.directive';
import { FormFieldComponent } from '../ui/controls/form-field.component';
import { ProgressBarComponent } from '../ui/controls/progress-bar.component';
import { SpinnerComponent } from '../ui/controls/spinner.component';
import { TooltipDirective } from '../ui/controls/tooltip.directive';
import { CustomTooltipComponent } from '../ui/custom-tooltip.component';
import { IconComponent } from '../ui/icon.component';
import { SimpleTableComponent } from '../ui/simple-table.component';
import { TranslatePipe } from '../ui/translate.pipe';
import { DriverStateService } from './driver-state.service';

@Component({
    selector: 'driver-devices',
    template: `
        <div class="flex h-full min-h-0 w-full flex-col p-4">
            <section class="mb-4 flex items-center">
                <app-form-field class="h-12 flex-1">
                    <div class="prefix" prefix>
                        <icon class="relative -left-0.5 text-2xl">
                            search
                        </icon>
                    </div>
                    <input
                        [(ngModel)]="filter"
                        [attr.aria-label]="'MODULES.SEARCH' | translate"
                        [placeholder]="'MODULES.SEARCH' | translate"
                        class="rounded-none"
                    />
                </app-form-field>
            </section>
            <section class="flex min-h-0 flex-1 flex-col">
                <app-progress-bar
                    mode="indeterminate"
                    class="w-full"
                    [class.invisible]="!loading()"
                />
                <!-- Virtual rows: only the visible modules render -->
                <simple-table
                    class="block min-h-0 w-full min-w-lg flex-1 text-sm"
                    [virtual_row_height]="64"
                    [data]="modules()"
                    [columns]="[
                        {
                            key: 'state',
                            name: 'MODULES.FIELD_STATE' | translate,
                            content: state_template,
                            size: '6.5rem',
                            sortable: false,
                        },
                        {
                            key: 'name',
                            name: 'DRIVERS.MODULE_NAME' | translate,
                            content: name_template,
                        },
                        {
                            key: 'actions',
                            name: 'COMMON.ACTIONS' | translate,
                            hide_name: true,
                            content: actions_template,
                            size: '6rem',
                            sortable: false,
                        },
                    ]"
                    [sortable]="true"
                    [empty_message]="'DRIVERS.MODULES_EMPTY' | translate"
                />
                <ng-template #state_template let-row="row">
                    @if (row.system) {
                        <i
                            binding
                            [(model)]="row.connected"
                            [sys]="row.system.id"
                            [mod]="row"
                            bind="connected"
                        ></i>
                    }
                    <!-- Colour alone does not show the state, so name it -->
                    @let status = moduleStatus(row);
                    <span
                        class="ml-4"
                        [attr.status-pill]="status_tones[status]"
                        [attr.pulse]="
                            status === 'MODULES.STATUS_WAITING' ? '' : null
                        "
                    >
                        {{ status | translate }}
                    </span>
                </ng-template>
                <ng-template #name_template let-row="row">
                    <div
                        class="flex max-w-full flex-col items-start overflow-hidden px-4 py-2 leading-snug"
                    >
                        <a
                            class="max-w-full truncate font-medium underline"
                            [routerLink]="['/modules', row.id]"
                        >
                            {{ row.name }}
                        </a>
                        <div class="font-mono text-xs opacity-60">
                            {{ row.id }}
                        </div>
                    </div>
                </ng-template>
                <ng-template #actions_template let-row="row">
                    <div class="mx-auto flex items-center gap-1 px-2 py-1">
                        <button
                            icon
                            default
                            ripple
                            [appTooltip]="'DRIVERS.VIEW_SYSTEMS' | translate"
                            [attr.aria-label]="
                                ('DRIVERS.VIEW_SYSTEMS' | translate) +
                                ': ' +
                                row.name
                            "
                            customTooltip
                            [content]="content"
                            (click)="loadSystems(row)"
                        >
                            <icon>visibility</icon>
                        </button>
                        <button
                            icon
                            default
                            error
                            ripple
                            [appTooltip]="'MODULES.DELETE' | translate"
                            [attr.aria-label]="
                                ('MODULES.DELETE' | translate) + ': ' + row.name
                            "
                            (click)="removeModule(row)"
                        >
                            <icon>delete</icon>
                        </button>
                        <ng-template #content>
                            <div
                                class="bg-base-100 border-base-300 relative border"
                            >
                                @let is_loading = loading_systems() === row.id;
                                <div
                                    class="bg-base-100 border-base-300 text-base-content/70 absolute left-1 -translate-y-full rounded-t-lg border-x border-t px-3 py-1 font-mono text-[0.625rem] font-medium"
                                >
                                    {{
                                        'DRIVERS.SYSTEM_COUNT'
                                            | translate
                                                : {
                                                      count: is_loading
                                                          ? '?'
                                                          : systemCount(row.id),
                                                  }
                                                : systemCount(row.id)
                                    }}
                                </div>
                                @if (is_loading) {
                                    <div
                                        class="text-base-content/70 flex min-w-72 items-center space-x-3 px-4 py-3 text-sm"
                                    >
                                        <app-spinner [diameter]="24" />
                                        <span>{{
                                            'DRIVERS.LOADING_SYSTEMS'
                                                | translate
                                        }}</span>
                                    </div>
                                } @else if (systems()[row.id]?.length) {
                                    <div
                                        class="max-h-80 min-w-72 overflow-auto"
                                    >
                                        @for (
                                            system of systems()[row.id] || [];
                                            track system.id
                                        ) {
                                            <a
                                                class="hover:bg-base-200 focus-visible:bg-base-200 flex min-h-14 items-center px-4 leading-tight outline-none"
                                                [routerLink]="[
                                                    '/systems',
                                                    system.id,
                                                ]"
                                            >
                                                <div
                                                    class="flex h-full min-w-0 items-center space-x-3 py-1"
                                                >
                                                    <icon
                                                        class="text-base-content/50 text-xl"
                                                    >
                                                        meeting_room
                                                    </icon>
                                                    <div
                                                        class="flex min-w-0 flex-col justify-center leading-tight"
                                                    >
                                                        <div
                                                            class="text-base-content truncate text-sm font-medium"
                                                        >
                                                            {{
                                                                system.display_name ||
                                                                    system.name
                                                            }}
                                                        </div>
                                                        <div
                                                            class="text-base-content/40 font-mono text-[0.625rem]"
                                                        >
                                                            {{ system.id }}
                                                        </div>
                                                    </div>
                                                </div>
                                            </a>
                                        }
                                    </div>
                                } @else {
                                    <div
                                        class="text-base-content/50 flex min-w-72 items-center space-x-3 px-4 py-3 text-sm"
                                    >
                                        <icon class="text-xl">info</icon>
                                        <span>
                                            {{
                                                'DRIVERS.SYSTEM_COUNT'
                                                    | translate
                                                        : {
                                                              count: 0,
                                                          }
                                                        : 0
                                            }}
                                        </span>
                                    </div>
                                }
                            </div>
                        </ng-template>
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

            [role='table'] > div {
                width: 100%;
                min-width: 28rem;
            }
        `,
    ],
    imports: [
        ProgressBarComponent,
        SpinnerComponent,
        TooltipDirective,
        FormFieldComponent,
        RouterModule,
        TranslatePipe,
        SimpleTableComponent,
        FormsModule,
        IconComponent,
        RouterModule,
        BindingDirective,
        CustomTooltipComponent,
    ],
})
export class DriverModulesComponent {
    private _service = inject(DriverStateService);

    public readonly status_tones = MODULE_STATUS_TONES;
    public readonly moduleStatus = moduleStatus;
    public readonly loading_systems = signal('');
    /** Signal holding the value of the search */
    public readonly filter = model('');
    /** Whether systems are being loaded */
    public readonly loading = this._service.loading;
    /** Currently active driver */
    public readonly item = this._service.item;
    /** List of systems associated with modules */
    public readonly systems = signal<Record<string, readonly System[]>>({});
    /** List of modules */
    public readonly module_list = this._service.modules;
    public readonly modules = computed(() => {
        const filter = this.filter().toLowerCase();
        const modules = this.module_list();
        return filter
            ? modules.filter(
                  (mod) =>
                      mod.name.toLowerCase().includes(filter) ||
                      mod.custom_name.toLowerCase().includes(filter),
              )
            : modules;
    });

    public readonly removeModule = (d) => this._service.removeModule(d);
    public readonly systemCount = (module_id: string) =>
        this.systems()[module_id]?.length || 0;

    public async loadSystems(mod: Module) {
        this.loading_systems.set(mod.id);
        this.systems.update((state) => ({ ...state, [mod.id]: [] }));
        try {
            const { data: systems } = await systems_v7
                .query({ module_id: mod.id })
                .then(orThrowPage);
            this.systems.update((state) => ({
                ...state,
                [mod.id]: systems || [],
            }));
        } finally {
            this.loading_systems.set('');
        }
    }
}
