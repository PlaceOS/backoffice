import { DialogRef } from '@angular/cdk/dialog';
import { SlicePipe } from '@angular/common';
import { Component, computed, inject, resource, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { type Driver, drivers as drivers_v7 } from '@placeos/ts-client';
import { orThrow, orThrowPage } from '@placeos/ts-client/compat';
import { describeError } from '../common/errors';
import { reportLoadError } from '../common/load-error';
import { i18n } from '../common/locale.service';
import { notifyError, notifySuccess } from '../common/notifications';
import { DialogCloseDirective } from '../ui/controls/dialog';
import { SpinnerComponent } from '../ui/controls/spinner.component';
import { TooltipDirective } from '../ui/controls/tooltip.directive';
import { DialogTitleDirective } from '../ui/dialog-title.directive';
import { IconComponent } from '../ui/icon.component';
import { DateFromPipe } from '../ui/pipes/date-from.pipe';
import { TranslatePipe } from '../ui/translate.pipe';

@Component({
    selector: 'driver-update-list-modal',
    template: `
        <header
            class="border-base-100 bg-base-200 z-10 mx-auto my-2 flex w-[calc(100%-1rem)] justify-between rounded-sm border px-4 py-2"
        >
            <h2
                appDialogTitle
                class="flex items-center space-x-4 text-xl font-medium"
            >
                <div>{{ 'DRIVERS.UPDATE' | translate }}</div>
                @if (!loading()) {
                    <code class="mono bg-base-300 rounded-sm px-2 py-1 text-xs">
                        {{
                            'DRIVERS.UPDATE_COUNT'
                                | translate
                                    : {
                                          count:
                                              drivers_with_updates().total || 0,
                                      }
                        }}
                    </code>
                }
            </h2>
            @if (!loading()) {
                <button
                    icon
                    ripple
                    appDialogClose
                    [attr.aria-label]="'COMMON.CLOSE' | translate"
                >
                    <icon>close</icon>
                </button>
            }
        </header>
        @if (drivers_with_updates() && !loading()) {
            <main class="max-h-[65vh] w-[80vw] max-w-3xl overflow-y-auto">
                <table class="mx-2 w-[calc(100%-1rem)] rounded-sm">
                    <thead class="sticky top-0 z-10 text-left">
                        <tr class="bg-base-300!">
                            <th>
                                <input
                                    #all_box
                                    type="checkbox"
                                    [attr.aria-label]="
                                        'COMMON.SELECT_ALL_ROWS' | translate
                                    "
                                    [checked]="all_selected()"
                                    [indeterminate]="some_selected()"
                                    (change)="toggleAll(all_box.checked)"
                                />
                            </th>
                            <th>{{ 'COMMON.FIELD_NAME' | translate }}</th>
                            <th>{{ 'COMMON.VERSION_CURRENT' | translate }}</th>
                            <th>{{ 'COMMON.VERSION_LATEST' | translate }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        @if (drivers_with_updates(); as drivers) {
                            @if (drivers.total > 0) {
                                @for (driver of drivers.data; track driver.id) {
                                    <tr>
                                        <td>
                                            <input
                                                type="checkbox"
                                                [attr.aria-label]="driver.name"
                                                [ngModel]="
                                                    selected_drivers().includes(
                                                        driver.id
                                                    )
                                                "
                                                (ngModelChange)="
                                                    toggleDriver(
                                                        driver.id,
                                                        $event
                                                    )
                                                "
                                            />
                                        </td>
                                        <td>{{ driver.name }}</td>
                                        <td>
                                            <code
                                                [appTooltip]="driver.commit"
                                                >{{
                                                    driver.commit | slice: 0 : 9
                                                }}</code
                                            >
                                        </td>
                                        <td>
                                            <code
                                                [appTooltip]="
                                                    driver.update_info.commit
                                                "
                                                >{{
                                                    driver.update_info.commit
                                                        | slice: 0 : 9
                                                }}</code
                                            >
                                            <div class="text-xs opacity-60">
                                                {{
                                                    updateTime(
                                                        driver.update_info.date
                                                    ) | dateFrom
                                                }}
                                            </div>
                                        </td>
                                    </tr>
                                }
                            } @else {
                                <tr>
                                    <td colspan="4" class="opacity-30">
                                        {{ 'DRIVERS.NO_UPDATES' | translate }}
                                    </td>
                                </tr>
                            }
                        }
                    </tbody>
                </table>
            </main>
        } @else {
            <div
                class="flex h-48 w-[20rem] flex-col items-center justify-center space-y-2"
            >
                <app-spinner [diameter]="32" />
                <p>{{ loading() }}</p>
            </div>
        }
        @if (!loading()) {
            <footer
                class="border-base-100 bg-base-200 z-10 mx-auto my-2 flex w-[calc(100%-1rem)] justify-end space-x-2 rounded-sm border p-2"
            >
                <button
                    btn
                    ripple
                    [disabled]="selected_drivers().length <= 0"
                    (click)="updateDrivers()"
                >
                    {{ 'DRIVERS.UPDATE_SELECTED' | translate }} ({{
                        selected_drivers().length
                    }})
                </button>
            </footer>
        }
    `,
    styles: [
        `
            th {
                padding: 0.25rem 0.5rem;
            }
        `,
    ],
    imports: [
        DialogCloseDirective,
        SpinnerComponent,
        TooltipDirective,
        DialogTitleDirective,
        TranslatePipe,
        IconComponent,
        FormsModule,
        DateFromPipe,
        SlicePipe,
    ],
})
export class DriverUpdateListModalComponent {
    private _dialog_ref =
        inject<DialogRef<unknown, DriverUpdateListModalComponent>>(DialogRef);

    public readonly loading = signal(i18n('DRIVERS.LOADING'));
    private readonly _change = signal(0);
    private readonly _drivers_with_updates = resource({
        params: () => this._change(),
        loader: async ({ abortSignal }) => {
            this.loading.set(i18n('DRIVERS.LOADING'));
            const empty = { data: [] as Driver[], total: 0 };
            const response = await drivers_v7
                .query(
                    { update_available: true, limit: 1000 },
                    { signal: abortSignal },
                )
                .then(orThrowPage)
                .catch(reportLoadError(empty));
            // The newer load owns the selection and `loading`
            if (abortSignal.aborted) return empty;
            const data = response.data
                .filter((_) => _.commit !== _.update_info?.commit)
                .sort((a, b) => a.name.localeCompare(b.name));
            // Updates reload live modules, so the user picks them on purpose
            this.selected_drivers.set([]);
            this.loading.set('');
            // Keep total in sync with the filtered list for select all
            return { ...response, data, total: data.length };
        },
    });
    public readonly drivers_with_updates = computed(
        () => this._drivers_with_updates.value() || { data: [], total: 0 },
    );
    public readonly selected_drivers = signal<string[]>([]);
    /** The API gives the commit date as text */
    public readonly updateTime = (date: string | null) =>
        date ? Date.parse(date) : 0;

    public readonly all_selected = computed(
        () =>
            this.selected_drivers().length ===
            this.drivers_with_updates().total,
    );

    public readonly some_selected = computed(
        () => this.selected_drivers().length > 0 && !this.all_selected(),
    );

    public toggleDriver(id: string, state: boolean) {
        const selected = this.selected_drivers().filter((_) => _ !== id);
        if (state) selected.push(id);
        this.selected_drivers.set(selected);
    }

    public toggleAll(state: boolean) {
        if (!state) {
            this.selected_drivers.set([]);
            return;
        }
        this.selected_drivers.set(
            this.drivers_with_updates().data.map((_) => _.id),
        );
    }

    public async updateDrivers() {
        this.loading.set(i18n('DRIVERS.UPDATING'));
        this._dialog_ref.disableClose = true;
        const drivers = this.drivers_with_updates();
        const selected = drivers.data.filter((_) =>
            this.selected_drivers().includes(_.id),
        );
        const results = await Promise.allSettled(
            selected.map((driver) =>
                driver.commit !== driver.update_info.commit
                    ? drivers_v7
                          .update({
                              id: driver.id,
                              body: {
                                  ...driver,
                                  commit: driver.update_info.commit,
                              },
                          })
                          .then(orThrow)
                    : Promise.resolve(),
            ),
        );
        this.loading.set('');
        this._dialog_ref.disableClose = false;
        const failed = results.filter(
            (result): result is PromiseRejectedResult =>
                result.status === 'rejected',
        );
        if (failed.length) {
            notifyError(
                `Failed to update ${failed.length} of ${selected.length} drivers. Error: ${describeError(
                    failed[0].reason,
                )}`,
            );
            this._change.set(Date.now());
            return;
        }
        notifySuccess(`Successfully updated ${selected.length} drivers`);
        if (this.all_selected()) this._dialog_ref.close();
        else this._change.set(Date.now());
    }
}
