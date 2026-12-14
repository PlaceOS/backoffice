import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import {
    Component,
    computed,
    EventEmitter,
    inject,
    Output,
    signal,
} from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { Broker, brokers } from '@placeos/ts-client';
import { AuthType, orThrow } from '@placeos/ts-client/compat';
import {
    mergeFormItem,
    onSaveHotkey,
    submitFormDialog,
} from '../common/forms';
import { i18n } from '../common/locale.service';
import { toBody } from '../common/placeos';
import { DialogEvent } from '../common/types';
import { ChipListComponent } from '../ui/controls/chip-list.component';
import { FormFieldComponent } from '../ui/controls/form-field.component';
import { OptionComponent } from '../ui/controls/option.component';
import { SelectComponent } from '../ui/controls/select.component';
import { FullscreenModalShellComponent } from '../ui/fullscreen-modal-shell.component';
import { IconComponent } from '../ui/icon.component';
import { SettingsToggleComponent } from '../ui/settings-toggle.component';
import { TranslatePipe } from '../ui/translate.pipe';
import {
    applyBrokerFormSchema,
    generateBrokerFormModel,
} from './brokers.utilities';

@Component({
    selector: 'broker-form',
    template: `
        <fullscreen-modal-shell
            [(validation)]="validation"
            [heading]="heading"
            [loading]="loading()"
            (save)="submit()"
        >
            @if (form) {
                <form
                    broker
                    class="flex flex-col"
                    (submit)="$event.preventDefault()"
                >
                    @if (form.name) {
                        <div class="field">
                            <label
                                for="broker-name"
                                [class.error]="
                                    form.name().invalid() &&
                                    form.name().touched()
                                "
                            >
                                {{ 'COMMON.FIELD_NAME' | translate
                                }}<span aria-hidden="true">*</span>
                            </label>
                            <app-form-field>
                                <input
                                    id="broker-name"
                                    [placeholder]="
                                        'COMMON.FIELD_NAME' | translate
                                    "
                                    [formField]="form.name"
                                />
                                <div error>
                                    {{
                                        'ADMIN.BROKERS_NAME_REQUIRED'
                                            | translate
                                    }}
                                </div>
                            </app-form-field>
                        </div>
                    }
                    @if (form.description) {
                        <div class="field">
                            <label for="description">
                                {{ 'COMMON.FIELD_DESCRIPTION' | translate }}
                            </label>
                            <app-form-field>
                                <textarea
                                    id="description"
                                    [placeholder]="
                                        'COMMON.FIELD_DESCRIPTION' | translate
                                    "
                                    [formField]="form.description"
                                ></textarea>
                            </app-form-field>
                        </div>
                    }
                    @if (form.host) {
                        <div class="field">
                            <label
                                for="host"
                                [class.error]="
                                    form.host().invalid() &&
                                    form.host().touched()
                                "
                            >
                                {{ 'ADMIN.BROKERS_FIELD_HOST' | translate
                                }}<span aria-hidden="true">*</span>
                            </label>
                            <app-form-field>
                                <input
                                    id="host"
                                    [placeholder]="
                                        'ADMIN.BROKERS_FIELD_HOST' | translate
                                    "
                                    [formField]="form.host"
                                />
                                <div error>
                                    {{
                                        'ADMIN.BROKERS_HOST_REQUIRED'
                                            | translate
                                    }}
                                </div>
                            </app-form-field>
                        </div>
                    }
                    <div class="fieldset">
                        @if (form.port) {
                            <div class="field">
                                <label
                                    for="port-number"
                                    [class.error]="
                                        form.port().invalid() &&
                                        form.port().touched()
                                    "
                                >
                                    {{ 'ADMIN.BROKERS_FIELD_PORT' | translate }}
                                    <span aria-hidden="true">*</span>
                                </label>
                                <app-form-field>
                                    <input
                                        id="port-number"
                                        type="number"
                                        [placeholder]="
                                            'ADMIN.BROKERS_FIELD_PORT'
                                                | translate
                                        "
                                        [formField]="form.port"
                                    />
                                    <div error>
                                        {{
                                            'ADMIN.BROKERS_PORT_REQUIRED'
                                                | translate
                                        }}
                                    </div>
                                </app-form-field>
                            </div>
                        }
                        @if (form.tls) {
                            <div class="field">
                                <settings-toggle
                                    class="mt-6 w-full"
                                    [label]="'COMMON.TLS' | translate"
                                    [formField]="form.tls"
                                />
                            </div>
                        }
                    </div>
                    @if (form.auth_type) {
                        <div class="field">
                            <label
                                for="broker-auth-type"
                                id="broker-auth-type-label"
                                >{{
                                    'ADMIN.BROKERS_FIELD_AUTH_TYPE' | translate
                                }}
                            </label>
                            <app-form-field>
                                <app-select
                                    id="broker-auth-type"
                                    aria-labelledby="broker-auth-type-label"
                                    [formField]="form.auth_type"
                                >
                                    @for (type of auth_types; track type) {
                                        <app-option [value]="type.id">
                                            {{ type.name }}
                                        </app-option>
                                    }
                                </app-select>
                            </app-form-field>
                        </div>
                    }
                    @if (auth_type() === 2) {
                        <div class="fieldset">
                            @if (form.username) {
                                <div class="field">
                                    <label
                                        for="username"
                                        [class.error]="
                                            form.username().invalid() &&
                                            form.username().touched()
                                        "
                                    >
                                        {{
                                            'ADMIN.BROKERS_USERNAME' | translate
                                        }}
                                        <span aria-hidden="true">*</span>
                                    </label>
                                    <app-form-field>
                                        <input
                                            id="username"
                                            [placeholder]="
                                                'ADMIN.BROKERS_USERNAME'
                                                    | translate
                                            "
                                            [formField]="form.username"
                                        />
                                        <div error>
                                            {{
                                                'ADMIN.BROKERS_USERNAME_REQUIRED'
                                                    | translate
                                            }}
                                        </div>
                                    </app-form-field>
                                </div>
                            }
                            @if (form.password) {
                                <div class="field">
                                    <label
                                        for="new-password"
                                        [class.error]="
                                            form.password().invalid() &&
                                            form.password().touched()
                                        "
                                    >
                                        {{
                                            'ADMIN.BROKERS_PASSWORD' | translate
                                        }}
                                    </label>
                                    <app-form-field>
                                        <input
                                            id="new-password"
                                            autocomplete="new-password"
                                            [type]="
                                                show_password()
                                                    ? 'text'
                                                    : 'password'
                                            "
                                            [placeholder]="
                                                'ADMIN.BROKERS_PASSWORD'
                                                    | translate
                                            "
                                            [formField]="form.password"
                                        />
                                        <button
                                            icon
                                            suffix
                                            type="button"
                                            [attr.aria-label]="
                                                'COMMON.PASSWORD_TOGGLE'
                                                    | translate
                                            "
                                            [attr.aria-pressed]="
                                                show_password()
                                            "
                                            (click)="
                                                show_password.set(
                                                    !show_password()
                                                );
                                                $event.stopPropagation()
                                            "
                                        >
                                            <icon>visibility</icon>
                                        </button>
                                        <div error>
                                            {{
                                                'ADMIN.BROKERS_PASSWORD_REQUIRED'
                                                    | translate
                                            }}
                                        </div>
                                    </app-form-field>
                                </div>
                            }
                        </div>
                    }
                    @if (auth_type() === 0) {
                        @if (form.certificate) {
                            <div class="field">
                                <label for="cert">
                                    {{ 'ADMIN.BROKERS_CERT' | translate }}
                                </label>
                                <app-form-field>
                                    <textarea
                                        id="cert"
                                        [placeholder]="
                                            'ADMIN.BROKERS_CERT' | translate
                                        "
                                        [formField]="form.certificate"
                                    ></textarea>
                                    <div error>
                                        {{
                                            'ADMIN.BROKERS_CERT_REQUIRED'
                                                | translate
                                        }}
                                    </div>
                                </app-form-field>
                            </div>
                        }
                    }
                    @if (form.filters) {
                        <div class="field">
                            <label for="filters">
                                {{ 'ADMIN.BROKERS_FIELD_FILTERS' | translate }}
                            </label>
                            <app-form-field class="w-full">
                                <app-chip-list
                                    inputId="filters"
                                    [attr.aria-label]="
                                        'ADMIN.BROKERS_FIELD_FILTERS'
                                            | translate
                                    "
                                    [placeholder]="
                                        'ADMIN.BROKERS_FIELD_FILTERS'
                                            | translate
                                    "
                                    [formField]="form.filters"
                                />
                            </app-form-field>
                        </div>
                    }
                </form>
            }
        </fullscreen-modal-shell>
    `,
    styles: [
        `
            settings-form-field {
                margin-bottom: 1.5em;
            }
        `,
    ],
    imports: [
        OptionComponent,
        SelectComponent,
        FormFieldComponent,
        ChipListComponent,
        IconComponent,
        TranslatePipe,
        FormField,
        SettingsToggleComponent,
        FullscreenModalShellComponent,
    ],
})
export class BrokerFormComponent {
    private _dialog_ref =
        inject<DialogRef<unknown, BrokerFormComponent>>(DialogRef);
    private _data = inject<{ item: Broker; readonly?: string }>(DIALOG_DATA);
    private readonly _name = 'ADMIN.BROKERS';

    @Output() public event = new EventEmitter<DialogEvent>();

    public readonly formModel = signal(
        generateBrokerFormModel(this._data.item),
    );
    public readonly form = form(this.formModel, applyBrokerFormSchema);
    public readonly validation = signal('');
    public readonly loading = signal<string | null>(null);
    public heading = i18n(
        `${this._name}_${this._data.item.id ? 'EDIT' : 'NEW'}`,
    );
    /** List of available authentication types */
    public auth_types = [
        {
            id: AuthType.Certificate,
            name: i18n('ADMIN.BROKERS_AUTH_TYPE_CERT'),
        },
        {
            id: AuthType.NoAuth,
            name: i18n('ADMIN.BROKERS_AUTH_TYPE_NONE'),
        },
        {
            id: AuthType.UserPassword,
            name: i18n('ADMIN.BROKERS_AUTH_TYPE_PASS'),
        },
    ];
    /** Whether to show password field value */
    public readonly show_password = signal(false);
    public readonly auth_type = computed(() => this.formModel().auth_type);

    constructor() {
        onSaveHotkey(() => this.submit());
    }

    public async submit(): Promise<void> {
        await submitFormDialog(
            this.form,
            {
                loading: this.loading,
                validation: this.validation,
                event: this.event,
                close: () => this._dialog_ref.close(),
            },
            `${this._name}_`,
            () => {
                const form_item = mergeFormItem(
                    this._data.item,
                    this.formModel(),
                ) as unknown as Broker;
                const body = toBody(Broker, form_item);
                return form_item.id
                    ? brokers.update({ id: form_item.id, body }).then(orThrow)
                    : brokers.create({ body }).then(orThrow);
            },
        );
    }
}
