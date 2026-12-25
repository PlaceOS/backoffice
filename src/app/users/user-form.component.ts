import {
    Component,
    EventEmitter,
    Output,
    computed,
    effect,
    inject,
    resource,
    signal,
} from '@angular/core';
import { FormField, form } from '@angular/forms/signals';
import { User, domains as domains_v7 } from '@placeos/ts-client';
import { orThrowPage } from '@placeos/ts-client/compat';
import { isSubsystemUser } from '../common/support-access';

import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { ACTIONS } from '../common/actions';
import {
    invalidFormMessage,
    mergeFormItem,
    onSaveHotkey,
    submitFormDialog,
} from '../common/forms';
import { i18n } from '../common/locale.service';
import { authority } from '../common/placeos';
import { DialogEvent } from '../common/types';
import { ChipListComponent } from '../ui/controls/chip-list.component';
import { FormFieldComponent } from '../ui/controls/form-field.component';
import { OptionComponent } from '../ui/controls/option.component';
import { SelectComponent } from '../ui/controls/select.component';
import { FullscreenModalShellComponent } from '../ui/fullscreen-modal-shell.component';
import { IconComponent } from '../ui/icon.component';
import { SettingsToggleComponent } from '../ui/settings-toggle.component';
import { TranslatePipe } from '../ui/translate.pipe';
import { generateUserFormModel, userFormSchema } from './users.utilities';

@Component({
    selector: 'user-form',
    template: `
        <fullscreen-modal-shell
            [(validation)]="validation"
            [heading]="heading"
            [loading]="loading()"
            (save)="submit()"
        >
            @if (form) {
                <form
                    user
                    class="flex flex-col"
                    (submit)="$event.preventDefault()"
                >
                    <div class="field">
                        <label for="user-domain" id="user-domain-label"
                            >{{ 'DOMAINS.SINGULAR' | translate }}
                            @if (
                                form.authority_id().required() &&
                                !form.authority_id().disabled()
                            ) {
                                <span aria-hidden="true">*</span>
                            }
                        </label>
                        <app-form-field class="no-subscript">
                            <app-select
                                id="user-domain"
                                aria-labelledby="user-domain-label"
                                [attr.aria-required]="
                                    form.authority_id().required()
                                "
                                [formField]="form.authority_id"
                                [placeholder]="
                                    (domain_error()
                                        ? 'ADMIN.DOMAINS_LOAD_ERROR'
                                        : 'ADMIN.SELECT_DOMAIN'
                                    ) | translate
                                "
                            >
                                @for (domain of domain_list(); track domain) {
                                    <app-option [value]="domain.id">
                                        {{ domain.name }}
                                    </app-option>
                                }
                            </app-select>
                        </app-form-field>
                    </div>
                    <div class="fieldset">
                        @if (form.first_name) {
                            <div class="field">
                                <label
                                    for="first-name"
                                    [class.error]="
                                        form.first_name().invalid() &&
                                        form.first_name().touched()
                                    "
                                >
                                    {{ 'USERS.FIRST_NAME' | translate
                                    }}<span aria-hidden="true">*</span>
                                </label>
                                <app-form-field>
                                    <input
                                        id="first-name"
                                        [placeholder]="
                                            'USERS.FIRST_NAME' | translate
                                        "
                                        [formField]="form.first_name"
                                    />
                                    <div error>
                                        {{
                                            'USERS.FIRST_NAME_REQUIRED'
                                                | translate
                                        }}
                                    </div>
                                </app-form-field>
                            </div>
                        }
                        @if (form.last_name) {
                            <div class="field">
                                <label for="last-name"
                                    >{{ 'USERS.LAST_NAME' | translate
                                    }}<span aria-hidden="true">*</span>
                                </label>
                                <app-form-field>
                                    <input
                                        id="last-name"
                                        [placeholder]="
                                            'USERS.LAST_NAME' | translate
                                        "
                                        [formField]="form.last_name"
                                    />
                                    <div error>
                                        {{
                                            'USERS.LAST_NAME_REQUIRED'
                                                | translate
                                        }}
                                    </div>
                                </app-form-field>
                            </div>
                        }
                    </div>
                    @if (form.email) {
                        <div class="field">
                            <label
                                for="useremail"
                                [class.error]="
                                    form.email().invalid() &&
                                    form.email().touched()
                                "
                            >
                                {{ 'COMMON.FIELD_EMAIL' | translate
                                }}<span aria-hidden="true">*</span>
                            </label>
                            <app-form-field>
                                <input
                                    id="useremail"
                                    [placeholder]="
                                        'COMMON.FIELD_EMAIL' | translate
                                    "
                                    type="email"
                                    spellcheck="false"
                                    autocomplete="off"
                                    [formField]="form.email"
                                />
                                <div error>
                                    {{ 'USERS.EMAIL_REQUIRED' | translate }}
                                </div>
                            </app-form-field>
                        </div>
                    }
                    <div class="fieldset">
                        @if (form.staff_id) {
                            <div class="field">
                                <label for="staff-id"
                                    >{{ 'USERS.STAFF_ID' | translate }}
                                </label>
                                <app-form-field>
                                    <input
                                        id="staff-id"
                                        [placeholder]="
                                            'USERS.STAFF_ID' | translate
                                        "
                                        [formField]="form.staff_id"
                                    />
                                </app-form-field>
                            </div>
                        }
                        @if (form.card_number) {
                            <div class="field">
                                <label for="card-number"
                                    >{{ 'USERS.STAFF_CARD' | translate }}
                                </label>
                                <app-form-field>
                                    <input
                                        id="card-number"
                                        [placeholder]="
                                            'USERS.STAFF_CARD' | translate
                                        "
                                        [formField]="form.card_number"
                                    />
                                </app-form-field>
                            </div>
                        }
                    </div>
                    <div class="mb-4 flex items-center space-x-4">
                        @if (form.support && !isSubsystemUser()) {
                            <settings-toggle
                                class="max-w-1/2 flex-1"
                                [label]="'USERS.ROLE_SUPPORT' | translate"
                                [formField]="form.support"
                            />
                        }
                        @if (form.sys_admin && !isSubsystemUser()) {
                            <settings-toggle
                                class="max-w-1/2 flex-1"
                                [label]="'USERS.ROLE_ADMIN' | translate"
                                [formField]="form.sys_admin"
                            />
                        }
                    </div>
                    <div class="grid gap-x-4 sm:grid-cols-2">
                        @if (form.password) {
                            <div class="field">
                                <label
                                    for="new-password"
                                    [class.error]="
                                        form.password().invalid() &&
                                        form.password().touched()
                                    "
                                >
                                    {{ 'COMMON.PASSWORD' | translate }}
                                    @if (form.password().required()) {
                                        <span aria-hidden="true">*</span>
                                    }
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
                                            'COMMON.PASSWORD' | translate
                                        "
                                        [formField]="form.password"
                                    />
                                    <button
                                        icon
                                        suffix
                                        type="button"
                                        [attr.aria-label]="
                                            'COMMON.PASSWORD_TOGGLE' | translate
                                        "
                                        [attr.aria-pressed]="show_password()"
                                        (click)="
                                            show_password.set(!show_password());
                                            $event.stopPropagation()
                                        "
                                    >
                                        <icon>visibility</icon>
                                    </button>
                                    <div error>
                                        {{
                                            'USERS.PASSWORD_REQUIRED'
                                                | translate
                                        }}
                                    </div>
                                </app-form-field>
                            </div>
                        }
                        @if (form.confirm_password) {
                            <div class="field">
                                <label
                                    for="confirm-password"
                                    [class.error]="
                                        form.confirm_password().invalid() &&
                                        form.confirm_password().touched()
                                    "
                                >
                                    {{ 'USERS.PASSWORD_CONFIRM' | translate }}
                                    @if (
                                        form.password().required() ||
                                        form.password().value()
                                    ) {
                                        <span aria-hidden="true">*</span>
                                    }
                                </label>
                                <app-form-field>
                                    <input
                                        id="confirm-password"
                                        autocomplete="new-password"
                                        [attr.aria-required]="
                                            form.password().required() ||
                                            !!form.password().value()
                                        "
                                        [type]="
                                            show_confirm() ? 'text' : 'password'
                                        "
                                        [placeholder]="
                                            'USERS.PASSWORD_CONFIRM' | translate
                                        "
                                        [formField]="form.confirm_password"
                                    />
                                    <button
                                        icon
                                        suffix
                                        type="button"
                                        [attr.aria-label]="
                                            'COMMON.PASSWORD_TOGGLE' | translate
                                        "
                                        [attr.aria-pressed]="show_confirm()"
                                        (click)="
                                            show_confirm.set(!show_confirm());
                                            $event.stopPropagation()
                                        "
                                    >
                                        <icon>visibility</icon>
                                    </button>
                                    <div error>
                                        {{
                                            'USERS.PASSWORDS_MATCH' | translate
                                        }}
                                    </div>
                                </app-form-field>
                            </div>
                        }
                    </div>
                    @if (form.groups && !isSubsystemUser()) {
                        <div class="field">
                            <label
                                for="groups"
                                [class.error]="
                                    form.groups().invalid() &&
                                    form.groups().touched()
                                "
                            >
                                {{ 'USERS.FIELD_GROUPS' | translate }}
                            </label>
                            <app-form-field class="w-full">
                                <app-chip-list
                                    inputId="groups"
                                    [attr.aria-label]="
                                        'USERS.FIELD_GROUPS' | translate
                                    "
                                    [placeholder]="
                                        'USERS.FIELD_GROUPS' | translate
                                    "
                                    [formField]="form.groups"
                                />
                            </app-form-field>
                        </div>
                    }
                    @if (form.image) {
                        <div class="field">
                            <label
                                for="image"
                                [class.error]="
                                    form.image().invalid() &&
                                    form.image().touched()
                                "
                            >
                                {{ 'USERS.IMAGE' | translate }}
                            </label>
                            <app-form-field>
                                <input
                                    id="image"
                                    [placeholder]="'USERS.IMAGE' | translate"
                                    spellcheck="false"
                                    autocapitalize="none"
                                    [formField]="form.image"
                                />
                                <div error>
                                    {{ 'USERS.IMAGE_INVALID' | translate }}
                                </div>
                            </app-form-field>
                        </div>
                    }
                    @if (form.locatable) {
                        <settings-toggle
                            [formField]="form.locatable"
                            [label]="'USERS.LOCATABLE' | translate"
                            class="mb-4"
                        />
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
        SettingsToggleComponent,
        FormField,
        TranslatePipe,
        ChipListComponent,
        IconComponent,
        FullscreenModalShellComponent,
    ],
})
export class UserFormComponent {
    public readonly isSubsystemUser = isSubsystemUser;
    private _dialog_ref =
        inject<DialogRef<unknown, UserFormComponent>>(DialogRef);
    private _data = inject<{ item: User; readonly?: string }>(DIALOG_DATA);
    private readonly _name = 'USERS';

    @Output() public event = new EventEmitter<DialogEvent>();

    public readonly formModel = signal(generateUserFormModel(this._data.item));
    public readonly form = form(
        this.formModel,
        userFormSchema(this._data.item, isSubsystemUser()),
    );
    public readonly validation = signal('');
    public readonly loading = signal<string | null>(null);
    public heading = i18n(
        `${this._name}.${this._data.item.id ? 'EDIT' : 'NEW'}`,
    );
    /** Whether password should be visible in plaintext */
    public readonly show_password = signal(false);
    /** Whether password confirm should be visible in plaintext */
    public readonly show_confirm = signal(false);
    /** List of available domains */
    private readonly _domain_list = resource({
        loader: async ({ abortSignal }) =>
            isSubsystemUser()
                ? [authority()].filter(Boolean)
                : (
                      await domains_v7
                          .query({}, { signal: abortSignal })
                          .then(orThrowPage)
                  ).data,
    });
    protected readonly domain_error = this._domain_list.error;
    public readonly domain_list = computed(() => {
        if (this._domain_list.hasValue()) return this._domain_list.value();
        // A saved user's domain is read-only. Show its ID if the name cannot load.
        const { id, authority_id } = this._data.item;
        return this.domain_error() && id && authority_id
            ? [{ id: authority_id, name: authority_id }]
            : [];
    });
    constructor() {
        onSaveHotkey(() => this.submit());
        // A copy can only use the source domain once the list confirms it.
        const copied_domain =
            !this._data.item.id &&
            !isSubsystemUser() &&
            this._data.item.authority_id;
        if (copied_domain) this.form.authority_id().value.set('');
        effect(() => {
            const domains = this.domain_list();
            const domain = copied_domain
                ? domains.find(({ id }) => id === copied_domain)
                : domains[0];
            if (!this.formModel().authority_id && domain) {
                this.formModel.update((value) => ({
                    ...value,
                    authority_id: domain.id,
                }));
                // A submit can precede the default domain. Keep other errors visible.
                if (this.validation()) {
                    this.validation.set(
                        this.form().invalid()
                            ? invalidFormMessage(this.form)
                            : '',
                    );
                }
            }
        });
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
            `${this._name}.`,
            () => {
                const form_item = mergeFormItem(
                    this._data.item,
                    this.formModel(),
                    [undefined, null, ''],
                );
                if (isSubsystemUser()) {
                    for (const key of [
                        'sys_admin',
                        'support',
                        'groups',
                        'login_name',
                    ])
                        delete form_item[key];
                    form_item.authority_id = authority()?.id;
                }
                // The user body is any JSON, so the save keeps the password fields
                return ACTIONS.users.save(form_item);
            },
        );
    }
}
