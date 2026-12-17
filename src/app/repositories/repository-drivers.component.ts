import { Component, inject } from '@angular/core';

import { ProgressBarComponent } from '../ui/controls/progress-bar.component';
import { TooltipDirective } from '../ui/controls/tooltip.directive';
import { IconComponent } from '../ui/icon.component';
import { DriverFormatPipe } from '../ui/pipes/driver-format.pipe';
import { SimpleTableComponent } from '../ui/simple-table.component';
import { TranslatePipe } from '../ui/translate.pipe';
import { RepositoriesStateService } from './repositories-state.service';

@Component({
    selector: 'repository-drivers',
    template: `
        <div class="flex h-full w-full flex-col overflow-auto p-4">
            <h3 class="mb-2 text-lg font-medium">
                {{ 'REPOS.AVAILABLE_DRIVERS' | translate }}
            </h3>
            <app-progress-bar
                mode="indeterminate"
                class="w-full"
                [class.invisible]="!loading()"
            />
            @if (driver_list_error()) {
                <div
                    class="border-error bg-error/10 text-error my-4 rounded-sm border p-3 text-sm"
                >
                    <div class="flex items-start space-x-2">
                        <icon class="text-xl">error</icon>
                        <div class="min-w-0 flex-1">
                            <div class="font-medium">
                                {{ 'REPOS.DRIVER_LIST_LOAD_ERROR' | translate }}
                            </div>
                            <div class="mt-1 font-mono text-xs break-words">
                                {{ driver_list_error() }}
                            </div>
                        </div>
                    </div>
                </div>
            }
            <simple-table
                class="block min-h-0 overflow-auto text-sm"
                [data]="driver_list"
                [columns]="[
                    {
                        key: 'name',
                        name: 'COMMON.FIELD_NAME' | translate,
                        content: name_template,
                    },
                    {
                        key: 'actions',
                        name: 'COMMON.ACTIONS' | translate,
                        hide_name: true,
                        size: '3.25rem',
                        sortable: false,
                        content: actions_template,
                    },
                ]"
                [sortable]="true"
                [empty_message]="'REPOS.DRIVER_LIST_EMPTY' | translate"
            />
            <div class="h-8 w-full"></div>
            <ng-template #name_template let-row="row">
                <div
                    class="flex items-center px-4 py-3 font-mono text-sm wrap-anywhere"
                    [innerHTML]="row | driverFormat"
                ></div>
            </ng-template>
            <ng-template #actions_template let-row="row">
                <div class="flex items-center gap-1 px-2 py-1">
                    <button
                        icon
                        default
                        ripple
                        [appTooltip]="'DRIVERS.NEW' | translate"
                        [attr.aria-label]="
                            ('DRIVERS.NEW' | translate) + ': ' + row
                        "
                        appTooltipPosition="left"
                        (click)="newDriver(row)"
                    >
                        <icon>add</icon>
                    </button>
                </div>
            </ng-template>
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
        TooltipDirective,
        IconComponent,
        TranslatePipe,
        DriverFormatPipe,
        SimpleTableComponent,
    ],
})
export class RepositoryDriversComponent {
    private _service = inject(RepositoriesStateService);

    /** Whether driver list is loading */
    public readonly loading = this._service.loading;
    /** List of drivers available in the repository */
    public readonly driver_list = this._service.driver_list;
    public readonly driver_list_error = this._service.driver_list_error;

    public readonly newDriver = (driver: string) =>
        this._service.newDriver(driver);
}
