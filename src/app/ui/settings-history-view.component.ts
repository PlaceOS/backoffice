import { Component, computed, inject, resource, signal } from '@angular/core';
import { settings, type Settings } from '@placeos/ts-client';
import { orThrow, orThrowPage } from '@placeos/ts-client/compat';

import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActiveItemService } from '../common/item.service';
import { FormFieldComponent } from './controls/form-field.component';
import { OptionComponent } from './controls/option.component';
import {
    SelectComponent,
    SelectTriggerDirective,
} from './controls/select.component';
import { DiffViewerComponent } from './diff-viewer.component';
import { TranslatePipe } from './translate.pipe';

@Component({
    selector: 'settings-history-view',
    template: `
        <div class="p-4">
            <div class="flex items-center justify-between space-x-4">
                <app-form-field class="h-13 w-1/2 max-w-lg flex-1">
                    <app-select
                        [ngModel]="old_setting()"
                        (ngModelChange)="old_setting.set($event)"
                        [disabled]="!active_setting() || !history()?.length"
                        [placeholder]="'COMMON.SELECT_OLD_SETTING' | translate"
                    >
                        <app-select-trigger>
                            @let value = old_setting();
                            <div
                                class="flex items-center justify-between gap-4"
                            >
                                <div>{{ types[value?.encryption_level] }}</div>
                                <div
                                    class="pr-2 text-right font-mono text-[0.625rem] leading-tight"
                                >
                                    {{
                                        value?.updated_at * 1000
                                            | date: 'MMM d, y'
                                    }}<br />{{
                                        value?.updated_at * 1000
                                            | date: 'h:mm a'
                                    }}
                                </div>
                            </div>
                        </app-select-trigger>
                        @for (option of history(); track option) {
                            <app-option [value]="option">
                                <div
                                    class="flex w-full items-center justify-between gap-4"
                                >
                                    <div>
                                        {{ types[option.encryption_level] }}
                                    </div>
                                    <div class="text-right font-mono text-xs">
                                        {{
                                            option.updated_at * 1000
                                                | date: 'MMM d, y'
                                        }}<br />{{
                                            option.updated_at * 1000
                                                | date: 'h:mm a'
                                        }}
                                    </div>
                                </div>
                            </app-option>
                        }
                    </app-select>
                </app-form-field>
                <app-form-field class="h-13 w-1/2 max-w-lg flex-1">
                    <app-select
                        [ngModel]="active_setting()"
                        (ngModelChange)="active_setting.set($event)"
                        [placeholder]="'COMMON.SELECT_NEW_SETTING' | translate"
                    >
                        <app-select-trigger>
                            @let a_value = active_setting();
                            <div
                                class="flex items-center justify-between space-x-4"
                            >
                                <div>
                                    {{ types[a_value?.encryption_level] }}
                                </div>
                                <div
                                    class="pr-2 text-right font-mono text-[0.625rem] leading-tight"
                                >
                                    {{
                                        a_value?.updated_at * 1000
                                            | date: 'MMM d, y'
                                    }}<br />{{
                                        a_value?.updated_at * 1000
                                            | date: 'h:mm a'
                                    }}
                                </div>
                            </div>
                        </app-select-trigger>
                        @for (option of settings(); track option) {
                            <app-option [value]="option">
                                <div
                                    class="flex w-full items-center justify-between gap-4"
                                >
                                    <div>
                                        {{ types[option.encryption_level] }}
                                    </div>
                                    <div class="text-right font-mono text-xs">
                                        {{
                                            option.updated_at * 1000
                                                | date: 'MMM d, y'
                                        }}<br />{{
                                            option.updated_at * 1000
                                                | date: 'h:mm a'
                                        }}
                                    </div>
                                </div>
                            </app-option>
                        }
                    </app-select>
                </app-form-field>
            </div>
            @if (active_setting() && old_setting()) {
                <div class="w-full p-4">
                    <diff-viewer
                        [modified]="active_setting()?.settings_string"
                        [original]="old_setting()?.settings_string"
                    />
                </div>
            } @else {
                @if (history()?.length) {
                    <div class="w-full p-16 text-center opacity-30">
                        {{ 'COMMON.SETTINGS_COMPARE_SELECT_MSG' | translate }}
                    </div>
                } @else {
                    <div class="w-full p-16 text-center opacity-30">
                        {{ 'COMMON.SELECTED_FIRST_VERSION' | translate }}
                    </div>
                }
            }
        </div>
    `,
    styles: [``],
    imports: [
        SelectTriggerDirective,
        OptionComponent,
        SelectComponent,
        FormFieldComponent,
        DatePipe,
        TranslatePipe,
        DiffViewerComponent,
        FormsModule,
    ],
})
export class SettingsHistoryViewComponent {
    private _service = inject(ActiveItemService);

    public readonly active_setting = signal<Settings | null>(null);
    public readonly old_setting = signal<Settings | null>(null);
    public readonly types = ['UNENCRYPTED', 'SUPPORT', 'ADMIN', 'ENCRYPTED'];

    /** The settings of the item, when the item service could not load them */
    private readonly _settings = resource({
        params: () => {
            const item = this._service.item();
            return item && !item.settings ? item.id : undefined;
        },
        loader: async ({ params: id, abortSignal }) =>
            (
                await settings
                    .query({ parent_id: [id] }, { signal: abortSignal })
                    .then(orThrowPage)
            ).data,
    });
    /**
     * The saved settings of the item. The item service loads them with the
     * item, with a blank entry for each level that has none. Blanks have no id.
     */
    public readonly settings = computed(
        () =>
            this._service.item()?.settings?.filter((level) => !!level.id) ??
            this._settings.value() ??
            [],
    );

    private readonly _history = resource({
        params: () => this.active_setting()?.id,
        loader: async ({ params: id, abortSignal }) =>
            id
                ? settings
                      .history({ id }, { signal: abortSignal })
                      .then(orThrow)
                : [],
    });
    public readonly history = computed(
        () => this._history.value() || ([] as Settings[]),
    );
}
