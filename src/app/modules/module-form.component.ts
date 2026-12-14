import {
    Component,
    computed,
    effect,
    EventEmitter,
    inject,
    OnInit,
    Output,
    signal,
    untracked,
} from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { drivers, edges, type Module, systems } from '@placeos/ts-client';
import {
    orThrow,
    orThrowPage,
    PlaceDriverRole,
} from '@placeos/ts-client/compat';
import {
    isSubsystemUser,
    querySupportSystems as querySystems,
} from '../common/support-access';

import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { ACTIONS } from '../common/actions';
import {
    mergeFormItem,
    onSaveHotkey,
    submitFormDialog,
} from '../common/forms';
import { i18n } from '../common/locale.service';
import { DialogEvent } from '../common/types';
import { FormFieldComponent } from '../ui/controls/form-field.component';
import { OptionComponent } from '../ui/controls/option.component';
import { SelectComponent } from '../ui/controls/select.component';
import { ItemSearchFieldComponent } from '../ui/custom-fields/item-search-field.component';
import { FullscreenModalShellComponent } from '../ui/fullscreen-modal-shell.component';
import { SettingsToggleComponent } from '../ui/settings-toggle.component';
import { TranslatePipe } from '../ui/translate.pipe';
import {
    applyModuleFormSchema,
    generateModuleFormModel,
    type ModuleFormModel,
} from './modules.utilities';

@Component({
    selector: 'module-form',
    template: `
        <fullscreen-modal-shell
            [(validation)]="validation"
            [heading]="heading"
            [loading]="loading()"
            (save)="submit()"
        >
            @if (form) {
                <form
                    module
                    class="flex flex-col"
                    (submit)="$event.preventDefault()"
                >
                    @if (form.driver && !formModel().id) {
                        <div class="field">
                            <label
                                for="driver"
                                id="driver-label"
                                [class.error]="
                                    form.driver().invalid() &&
                                    form.driver().touched()
                                "
                            >
                                {{ 'DRIVERS.SINGULAR' | translate
                                }}<span>*</span>
                            </label>
                            <item-search-field
                                [query_fn]="driver_query_fn"
                                id="driver"
                                role="group"
                                aria-labelledby="driver-label"
                                [formField]="form.driver"
                            />
                            @if (
                                form.driver().invalid() &&
                                form.driver().touched()
                            ) {
                                <div class="error">
                                    {{ 'MODULES.DRIVER_REQUIRED' | translate }}
                                </div>
                            }
                        </div>
                    }
                    @if (formModel().id || formModel().driver) {
                        @if (form.system && role() === 'logic') {
                            <div class="field">
                                <label
                                    for="system"
                                    id="system-label"
                                    [class.error]="
                                        form.system().invalid() &&
                                        form.system().touched()
                                    "
                                >
                                    {{ 'MODULES.CONTROL_SYSTEM' | translate }}
                                    @if (role() === 'logic') {
                                        <span>*</span>
                                    }
                                </label>
                                @if (!is_readonly) {
                                    <item-search-field
                                        [query_fn]="system_query_fn"
                                        id="system"
                                        role="group"
                                        aria-labelledby="system-label"
                                        [formField]="form.system"
                                    />
                                    @if (
                                        form.system().invalid() &&
                                        form.system().touched()
                                    ) {
                                        <div class="error">
                                            {{
                                                'MODULES.SYSTEM_REQUIRED'
                                                    | translate
                                            }}
                                        </div>
                                    }
                                } @else {
                                    <div class="value">
                                        {{ formModel().system?.name }}
                                        <span>{{
                                            formModel().system?.id
                                        }}</span>
                                    </div>
                                }
                            </div>
                        }
                        @if (
                            form.uri &&
                            (role() === 'service' || role() === 'websocket')
                        ) {
                            <div class="field">
                                <label
                                    for="uri"
                                    [class.error]="
                                        form.uri().invalid() &&
                                        form.uri().touched()
                                    "
                                >
                                    {{ 'MODULES.URI' | translate
                                    }}<span aria-hidden="true">*</span>
                                </label>
                                <app-form-field>
                                    <input
                                        [placeholder]="
                                            'MODULES.URI' | translate
                                        "
                                        id="uri"
                                        spellcheck="false"
                                        autocapitalize="none"
                                        [formField]="form.uri"
                                    />
                                    <div error>
                                        {{ 'MODULES.URI_REQUIRED' | translate }}
                                    </div>
                                </app-form-field>
                            </div>
                        }
                        <div class="fieldset">
                            @if (
                                form.ip &&
                                (role() === 'ssh' || role() === 'device')
                            ) {
                                <div class="field">
                                    <label
                                        for="ip"
                                        [class.error]="
                                            form.ip().invalid() &&
                                            form.ip().touched()
                                        "
                                    >
                                        {{ 'MODULES.FIELD_IP' | translate }}
                                        <span aria-hidden="true"> * </span>
                                    </label>
                                    <app-form-field>
                                        <input
                                            placeholder="IP Address"
                                            id="ip"
                                            [formField]="form.ip"
                                        />
                                        @if (form.ip().invalid()) {
                                            <div error>
                                                {{
                                                    'MODULES.IP_REQUIRED'
                                                        | translate
                                                }}
                                            </div>
                                        }
                                    </app-form-field>
                                </div>
                            }
                            @if (
                                form.port &&
                                (role() === 'ssh' || role() === 'device')
                            ) {
                                <div class="field">
                                    <label
                                        for="port-number"
                                        [class.error]="
                                            form.port().invalid() &&
                                            form.port().touched()
                                        "
                                    >
                                        {{ 'MODULES.PORT_NUMBER' | translate }}
                                        <span aria-hidden="true"> * </span>
                                    </label>
                                    <app-form-field>
                                        <input
                                            type="number"
                                            [placeholder]="
                                                'MODULES.PORT_NUMBER'
                                                    | translate
                                            "
                                            id="port-number"
                                            [formField]="form.port"
                                        />
                                        @if (form.port().invalid()) {
                                            <div error>
                                                {{
                                                    'MODULES.PORT_REQUIRED'
                                                        | translate
                                                }}
                                            </div>
                                        }
                                    </app-form-field>
                                </div>
                            }
                        </div>
                        <div class="-mx-2 mb-4 flex flex-wrap items-center">
                            @if (
                                form.tls &&
                                (role() === 'ssh' || role() === 'device')
                            ) {
                                <settings-toggle
                                    class="m-2 max-w-1/2 min-w-[40%] flex-1"
                                    [label]="'COMMON.TLS' | translate"
                                    [formField]="form.tls"
                                />
                            }
                            @if (
                                form.udp &&
                                (role() === 'ssh' || role() === 'device')
                            ) {
                                <settings-toggle
                                    class="m-2 max-w-1/2 min-w-[40%] flex-1"
                                    [label]="'COMMON.UDP' | translate"
                                    [formField]="form.udp"
                                />
                            }
                            @if (form.makebreak && role() !== 'logic') {
                                <settings-toggle
                                    class="m-2 max-w-1/2 min-w-[40%] flex-1"
                                    [label]="'MODULES.MAKEBREAK' | translate"
                                    [formField]="form.makebreak"
                                />
                            }
                            @if (form.ignore_connected && role() !== 'logic') {
                                <settings-toggle
                                    class="m-2 max-w-1/2 min-w-[40%] flex-1"
                                    [label]="
                                        'MODULES.IGNORE_CONNECTED' | translate
                                    "
                                    [formField]="form.ignore_connected"
                                />
                            }
                        </div>
                        @if (form.alert_level) {
                            <div class="field">
                                <label for="alert-level" id="alert-level-label">
                                    {{ 'COMMON.ALERT_LEVEL' | translate }}
                                </label>
                                <app-form-field>
                                    <app-select
                                        id="alert-level"
                                        aria-labelledby="alert-level-label"
                                        [formField]="form.alert_level"
                                    >
                                        @for (
                                            level of alert_levels;
                                            track level.id
                                        ) {
                                            <app-option [value]="level.id">
                                                {{ level.name | translate }}
                                            </app-option>
                                        }
                                    </app-select>
                                </app-form-field>
                            </div>
                        }
                        @if (form.notes) {
                            <div class="field">
                                <label for="notes">{{
                                    'COMMON.NOTES' | translate
                                }}</label>
                                <app-form-field>
                                    <textarea
                                        [placeholder]="
                                            'COMMON.NOTES' | translate
                                        "
                                        id="notes"
                                        [formField]="form.notes"
                                    ></textarea>
                                </app-form-field>
                            </div>
                        }
                        @if (form.custom_name) {
                            <div class="field">
                                <label for="custom-name">
                                    {{ 'MODULES.CUSTOM_NAME' | translate }}
                                </label>
                                <app-form-field>
                                    <input
                                        [placeholder]="
                                            'MODULES.CUSTOM_NAME' | translate
                                        "
                                        id="custom-name"
                                        [formField]="form.custom_name"
                                    />
                                </app-form-field>
                            </div>
                        }
                        @if (form.edge && !formModel().id) {
                            <div class="field">
                                <label for="edge" id="edge-label">
                                    {{ 'COMMON.EDGE' | translate }}
                                </label>
                                <item-search-field
                                    [placeholder]="
                                        'COMMON.EDGE_SEARCH' | translate
                                    "
                                    [query_fn]="edge_query_fn"
                                    inputId="edge"
                                    role="group"
                                    aria-labelledby="edge-label"
                                    [formField]="form.edge"
                                />
                            </div>
                        }
                    }
                </form>
            }
        </fullscreen-modal-shell>
    `,
    styles: [``],
    imports: [
        OptionComponent,
        SelectComponent,
        FormFieldComponent,
        ItemSearchFieldComponent,
        TranslatePipe,
        FormField,
        SettingsToggleComponent,
        FullscreenModalShellComponent,
    ],
})
export class ModuleFormComponent implements OnInit {
    private _dialog_ref =
        inject<DialogRef<unknown, ModuleFormComponent>>(DialogRef);
    private _data = inject<{ item: Module; readonly?: string }>(DIALOG_DATA);
    private readonly _name = 'MODULES';

    @Output() public event = new EventEmitter<DialogEvent>();

    public readonly formModel = signal(
        generateModuleFormModel(this._data.item),
    );
    public readonly form = form(this.formModel, applyModuleFormSchema);
    public readonly validation = signal('');
    public readonly loading = signal<string | null>(null);
    /** Selected driver. Only changes when a new driver is picked. */
    private readonly _selected_driver = computed(() => this.formModel().driver);
    /** ID of the driver whose defaults have been applied to the form */
    private _defaults_driver_id = '';
    public heading = i18n(
        `${this._name}.${this._data.item.id ? 'EDIT' : 'NEW'}`,
    );
    public is_readonly = !!this._data.readonly;
    public readonly alert_levels = [
        { id: 'low', name: 'COMMON.ALERT_LOW' },
        { id: 'medium', name: 'COMMON.ALERT_MEDIUM' },
        { id: 'high', name: 'COMMON.ALERT_HIGH' },
        { id: 'critical', name: 'COMMON.ALERT_CRITICAL' },
    ];

    public readonly driver_query_fn = (_: string, signal?: AbortSignal) =>
        drivers
            .query(
                {
                    q: _,
                    ...(isSubsystemUser() && !this.formModel().id
                        ? { role: 'logic' as const }
                        : {}),
                },
                { signal },
            )
            .then(orThrowPage)
            .then((resp) => resp.data);

    public readonly system_query_fn = (_: string, signal?: AbortSignal) =>
        querySystems({ q: _ }, { signal }).then((resp) => resp.data);

    public readonly edge_query_fn = (_: string, signal?: AbortSignal) =>
        edges
            .query({ q: _ }, { signal })
            .then(orThrowPage)
            .then((resp) => resp.data);

    /** Role of the selected driver */
    public role = computed(() => {
        const role = this.formModel().driver?.role ?? this.formModel().role;
        switch (role) {
            case PlaceDriverRole.SSH:
                return 'ssh';
            case PlaceDriverRole.Device:
                return 'device';
            case PlaceDriverRole.Service:
                return 'service';
            case PlaceDriverRole.Websocket:
                return 'websocket';
        }
        return 'logic';
    });

    public ngOnInit(): void {
        const { system, control_system_id } = this.formModel();
        if (control_system_id && !system) {
            systems
                .show({ sys_id: control_system_id })
                .then(orThrow)
                .then(
                    (sys) =>
                        this.formModel.update((v) => ({ ...v, system: sys })),
                    () => null,
                );
        }
    }

    constructor() {
        onSaveHotkey(() => this.submit());
        effect(() => {
            const custom_name = this.formModel().custom_name;
            const clean_name = custom_name?.replace(/ /g, '_') || '';
            if (custom_name !== clean_name) {
                this.formModel.update((value) => ({
                    ...value,
                    custom_name: clean_name,
                }));
            }
        });
        effect(() => {
            const model = this.formModel();
            // `system` is a UI-only object; `null` means "not loaded yet",
            // not "cleared" — so only sync the id from a real selection.
            if (model.system && model.system.id !== model.control_system_id) {
                this.formModel.update((value) => ({
                    ...value,
                    control_system_id: model.system.id,
                }));
            }
        });
        effect(() => {
            const edge = this.formModel().edge;
            if (edge && edge.id !== this.formModel().edge_id) {
                this.formModel.update((value) => ({
                    ...value,
                    edge_id: edge.id,
                }));
            }
        });
        // Apply driver defaults once per selected driver so later edits stick
        effect(() => {
            const driver = this._selected_driver();
            if (!driver?.id || driver.id === this._defaults_driver_id) return;
            this._defaults_driver_id = driver.id;
            untracked(() =>
                this.formModel.update((value) => ({
                    ...value,
                    driver_id: driver.id,
                    name: driver.name || driver.module_name,
                    uri: driver.default_uri || '',
                    port: driver.default_port || 1,
                    alert_level: driver.alert_level || 'medium',
                    role: driver.role ?? PlaceDriverRole.Logic,
                    udp:
                        driver.role === PlaceDriverRole.Service ||
                        driver.role === PlaceDriverRole.Websocket
                            ? false
                            : value.udp,
                    system:
                        driver.role === PlaceDriverRole.Logic
                            ? value.system
                            : undefined,
                })),
            );
        });
    }

    public async submit(): Promise<void> {
        if (this.loading()) return;
        await submitFormDialog(
            this.form,
            {
                loading: this.loading,
                validation: this.validation,
                event: this.event,
                close: () => this._dialog_ref.close(),
            },
            `${this._name}.`,
            async () => {
                const form_value: Partial<ModuleFormModel> = {
                    ...this.formModel(),
                };
                // UI-only fields; the backend uses the `*_id` values which are kept
                // in sync by effects. Strip them so we never POST `driver: null`.
                delete form_value.system;
                delete form_value.driver;
                delete form_value.edge;
                const form_item = mergeFormItem(this._data.item, form_value);
                // Strip the system after merging so the original item cannot restore it.
                if (form_item.role !== PlaceDriverRole.Logic) {
                    delete form_item.control_system_id;
                }
                // The save gives a new module port 1 when it has none, and clears the module cache
                return ACTIONS.modules.save(form_item);
            },
        );
    }
}
