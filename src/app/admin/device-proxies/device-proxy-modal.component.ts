import { DIALOG_DATA } from '@angular/cdk/dialog';
import {
    Component,
    computed,
    effect,
    EventEmitter,
    inject,
    Output,
    signal,
    untracked,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
    form,
    FormField,
    maxLength,
    pattern,
    required,
    submit,
} from '@angular/forms/signals';
import { type Domain } from '@placeos/ts-client';
import { onSaveHotkey, reportInvalidForm } from '../../common/forms';
import { i18n } from '../../common/locale.service';
import { DialogEvent } from '../../common/types';
import { FormFieldComponent } from '../../ui/controls/form-field.component';
import { OptionComponent } from '../../ui/controls/option.component';
import { SelectComponent } from '../../ui/controls/select.component';
import { TooltipDirective } from '../../ui/controls/tooltip.directive';
import { SettingsFieldComponent } from '../../ui/custom-fields/settings-field.component';
import { FullscreenModalShellComponent } from '../../ui/fullscreen-modal-shell.component';
import { IconComponent } from '../../ui/icon.component';
import { TranslatePipe } from '../../ui/translate.pipe';
import type { DeviceProxyBody } from './device-proxies.service';
import {
    AUTH_TYPES,
    checkProxyScript,
    type DeviceProxy,
    isHiddenSecret,
    proxyPathTemplate,
    requiredSecrets,
    SCRIPT_TEMPLATE,
    type SecretRow,
    secretRows,
    secretsObject,
    secretsProblems,
    SLUG_MAX_LENGTH,
    SLUG_PATTERN,
    slugFromName,
} from './device-proxy.utilities';

export interface DeviceProxyModalData {
    /** The domain that owns the proxy */
    domain: Domain;
    /** The proxy to edit. A new proxy without it */
    proxy?: DeviceProxy;
}

/** Icons of the levels of script issues */
const ISSUE_ICONS = { error: 'error', warning: 'warning', info: 'info' };

@Component({
    selector: 'device-proxy-modal',
    template: `
        <fullscreen-modal-shell
            [(validation)]="validation"
            [heading]="
                (editing
                    ? 'ADMIN.DEVICE_PROXIES_EDIT'
                    : 'ADMIN.DEVICE_PROXIES_NEW'
                ) | translate
            "
            [loading]="loading()"
            (save)="save()"
        >
            <form class="w-full" (submit)="$event.preventDefault()">
                <p class="mb-4 px-1 text-sm opacity-70">
                    {{
                        'ADMIN.DEVICE_PROXIES_DOMAIN_NOTE'
                            | translate: { domain: domain.name }
                    }}
                </p>
                <div class="flex flex-col">
                    <label for="proxy-name"
                        >{{ 'COMMON.FIELD_NAME' | translate
                        }}<span aria-hidden="true">*</span></label
                    >
                    <app-form-field>
                        <input
                            id="proxy-name"
                            autocomplete="off"
                            [placeholder]="'COMMON.FIELD_NAME' | translate"
                            [formField]="form.name"
                        />
                        <div error>
                            {{ 'COMMON.FIELD_REQUIRED' | translate }}
                        </div>
                    </app-form-field>
                </div>
                <div class="flex flex-col">
                    <label for="proxy-slug"
                        >{{ 'ADMIN.DEVICE_PROXIES_FIELD_SLUG' | translate
                        }}<span aria-hidden="true">*</span></label
                    >
                    <app-form-field>
                        <input
                            id="proxy-slug"
                            class="mono"
                            autocomplete="off"
                            spellcheck="false"
                            placeholder="rhombus-cam"
                            aria-describedby="proxy-slug-hint"
                            [formField]="form.slug"
                            (input)="slug_edited.set(true)"
                        />
                        <div error>
                            {{
                                'ADMIN.DEVICE_PROXIES_SLUG_INVALID' | translate
                            }}
                        </div>
                    </app-form-field>
                    <p
                        id="proxy-slug-hint"
                        class="-mt-2 mb-4 px-1 text-xs break-all opacity-70"
                    >
                        {{ example_path() }}
                    </p>
                </div>
                <div class="flex flex-col">
                    <label for="proxy-description">{{
                        'COMMON.FIELD_DESCRIPTION' | translate
                    }}</label>
                    <app-form-field>
                        <textarea
                            id="proxy-description"
                            [placeholder]="
                                'COMMON.FIELD_DESCRIPTION' | translate
                            "
                            [formField]="form.description"
                        ></textarea>
                    </app-form-field>
                </div>
                <div class="flex flex-col">
                    <label for="proxy-auth" id="proxy-auth-label">{{
                        'ADMIN.DEVICE_PROXIES_FIELD_AUTH' | translate
                    }}</label>
                    <app-form-field>
                        <app-select
                            id="proxy-auth"
                            aria-labelledby="proxy-auth-label"
                            [formField]="form.auth_type"
                        >
                            @for (type of auth_types; track type.id) {
                                <app-option [value]="type.id">
                                    {{ type.name | translate }}
                                </app-option>
                            }
                        </app-select>
                    </app-form-field>
                </div>
                <label class="mb-4 flex items-center gap-2 px-1">
                    <input
                        type="checkbox"
                        role="switch"
                        [formField]="form.verify_tls"
                    />
                    <span>{{
                        'ADMIN.DEVICE_PROXIES_FIELD_VERIFY_TLS' | translate
                    }}</span>
                </label>

                <section
                    class="border-base-300 mb-4 rounded-sm border p-3"
                    aria-labelledby="proxy-secrets-heading"
                >
                    <div
                        class="mb-2 flex flex-wrap items-center justify-between gap-2"
                    >
                        <h3 id="proxy-secrets-heading" class="font-medium">
                            {{ 'ADMIN.DEVICE_PROXIES_SECRETS' | translate }}
                        </h3>
                        <div class="flex items-center gap-2">
                            @if (editing) {
                                <button
                                    btn
                                    ripple
                                    type="button"
                                    class="inverse shrink-0 whitespace-nowrap"
                                    (click)="
                                        replace_secrets()
                                            ? keepSecrets()
                                            : startReplacingSecrets()
                                    "
                                >
                                    {{
                                        (replace_secrets()
                                            ? 'ADMIN.DEVICE_PROXIES_SECRETS_KEEP'
                                            : 'ADMIN.DEVICE_PROXIES_SECRETS_REPLACE'
                                        ) | translate
                                    }}
                                </button>
                            }
                            @if (replace_secrets()) {
                                <label class="flex items-center gap-2 text-sm">
                                    <input
                                        type="checkbox"
                                        [checked]="show_values()"
                                        (change)="
                                            show_values.set(!show_values())
                                        "
                                    />
                                    {{
                                        'ADMIN.DEVICE_PROXIES_SHOW_VALUES'
                                            | translate
                                    }}
                                </label>
                            }
                        </div>
                    </div>
                    @if (!replace_secrets()) {
                        <p class="mb-2 text-sm opacity-70">
                            {{
                                'ADMIN.DEVICE_PROXIES_SECRETS_KEPT' | translate
                            }}
                        </p>
                        <div class="mb-2 flex flex-wrap gap-1">
                            @for (key of existing_keys; track key) {
                                <span tag class="mono">{{ key }}</span>
                            } @empty {
                                <span class="text-sm opacity-60">{{
                                    'ADMIN.DEVICE_PROXIES_SECRETS_NONE'
                                        | translate
                                }}</span>
                            }
                        </div>
                    } @else {
                        <p class="mb-2 text-sm opacity-70">
                            {{
                                (editing
                                    ? 'ADMIN.DEVICE_PROXIES_SECRETS_REPLACING'
                                    : 'ADMIN.DEVICE_PROXIES_SECRETS_HINT'
                                ) | translate
                            }}
                        </p>
                        @for (row of secret_rows(); track $index) {
                            <div class="flex items-start gap-2">
                                <app-form-field class="w-2/5 min-w-0 flex-none">
                                    <input
                                        class="mono"
                                        autocomplete="off"
                                        spellcheck="false"
                                        [attr.aria-label]="
                                            ('ADMIN.DEVICE_PROXIES_SECRET_KEY'
                                                | translate) +
                                            ' ' +
                                            ($index + 1)
                                        "
                                        [placeholder]="
                                            'ADMIN.DEVICE_PROXIES_SECRET_KEY'
                                                | translate
                                        "
                                        [ngModel]="row.key"
                                        (ngModelChange)="
                                            setSecret($index, 'key', $event)
                                        "
                                        [ngModelOptions]="{ standalone: true }"
                                    />
                                </app-form-field>
                                <app-form-field class="min-w-0 flex-1">
                                    <input
                                        autocomplete="new-password"
                                        spellcheck="false"
                                        [type]="
                                            show_values() ||
                                            !isHiddenSecret(row.key)
                                                ? 'text'
                                                : 'password'
                                        "
                                        [attr.aria-label]="
                                            ('ADMIN.DEVICE_PROXIES_SECRET_VALUE'
                                                | translate) +
                                            ': ' +
                                            (row.key || $index + 1)
                                        "
                                        [placeholder]="
                                            'ADMIN.DEVICE_PROXIES_SECRET_VALUE'
                                                | translate
                                        "
                                        [ngModel]="row.value"
                                        (ngModelChange)="
                                            setSecret($index, 'value', $event)
                                        "
                                        [ngModelOptions]="{ standalone: true }"
                                    />
                                </app-form-field>
                                <button
                                    icon
                                    ripple
                                    type="button"
                                    class="mt-1 shrink-0"
                                    [attr.aria-label]="
                                        ('ADMIN.DEVICE_PROXIES_SECRET_REMOVE'
                                            | translate) +
                                        ': ' +
                                        (row.key || $index + 1)
                                    "
                                    (click)="removeSecret($index)"
                                >
                                    <icon>delete</icon>
                                </button>
                            </div>
                        }
                        <button
                            btn
                            ripple
                            type="button"
                            class="inverse mb-2"
                            (click)="addSecret()"
                        >
                            {{ 'ADMIN.DEVICE_PROXIES_SECRET_ADD' | translate }}
                        </button>
                    }
                    @for (
                        problem of attempted() ? secret_problems() : [];
                        track problem.key
                    ) {
                        <p
                            role="alert"
                            class="mb-2 text-sm text-(--error-text)"
                        >
                            {{ problem.key | translate: problem.params }}
                        </p>
                    }
                </section>

                <section
                    class="border-base-300 rounded-sm border p-3"
                    aria-labelledby="proxy-script-heading"
                >
                    <div
                        class="mb-2 flex flex-wrap items-center justify-between gap-2"
                    >
                        <h3 id="proxy-script-heading" class="font-medium">
                            {{ 'ADMIN.DEVICE_PROXIES_SCRIPT' | translate }}
                        </h3>
                        <button
                            btn
                            ripple
                            type="button"
                            class="inverse shrink-0 whitespace-nowrap"
                            (click)="
                                has_script() ? clearScript() : useTemplate()
                            "
                        >
                            {{
                                (has_script()
                                    ? 'ADMIN.DEVICE_PROXIES_SCRIPT_REMOVE'
                                    : 'ADMIN.DEVICE_PROXIES_SCRIPT_TEMPLATE'
                                ) | translate
                            }}
                        </button>
                    </div>
                    <p class="mb-2 text-sm opacity-70">
                        {{ 'ADMIN.DEVICE_PROXIES_SCRIPT_HINT' | translate }}
                    </p>
                    <settings-form-field
                        lang="javascript"
                        aria-labelledby="proxy-script-heading"
                        [readonly]="false"
                        [formField]="form.script"
                    />
                    @if (script_issues().length) {
                        <ul
                            class="mt-2 space-y-1 text-sm"
                            aria-live="polite"
                            data-testid="script-issues"
                        >
                            @for (issue of script_issues(); track $index) {
                                <li
                                    class="flex items-start gap-2"
                                    [class.text-(--error-text)]="
                                        issue.level === 'error'
                                    "
                                >
                                    <icon
                                        class="text-lg"
                                        [class.text-warning]="
                                            issue.level === 'warning'
                                        "
                                        >{{ issue_icons[issue.level] }}</icon
                                    >
                                    <span>{{
                                        issue.key | translate: issue.params
                                    }}</span>
                                </li>
                            }
                        </ul>
                    } @else if (has_script()) {
                        <p class="mt-2 flex items-center gap-2 text-sm">
                            <icon class="text-success text-lg"
                                >check_circle</icon
                            >
                            {{ 'ADMIN.DEVICE_PROXIES_SCRIPT_OK' | translate }}
                        </p>
                    }
                </section>
            </form>
        </fullscreen-modal-shell>
    `,
    imports: [
        FormsModule,
        FormField,
        FormFieldComponent,
        FullscreenModalShellComponent,
        IconComponent,
        OptionComponent,
        SelectComponent,
        SettingsFieldComponent,
        TooltipDirective,
        TranslatePipe,
    ],
})
export class DeviceProxyModalComponent {
    private _data: DeviceProxyModalData = inject(DIALOG_DATA);

    @Output() public event = new EventEmitter<DialogEvent<DeviceProxyBody>>();

    public readonly domain = this._data.domain;
    public readonly editing = !!this._data.proxy?.id;
    public readonly existing_keys = this._data.proxy?.secret_keys ?? [];
    public readonly auth_types = AUTH_TYPES;
    public readonly issue_icons = ISSUE_ICONS;
    public readonly isHiddenSecret = isHiddenSecret;

    public readonly loading = signal('');
    /** Whether the user typed a slug, so the name no longer sets it */
    public readonly slug_edited = signal(this.editing);
    public readonly show_values = signal(false);
    /** Whether a save was tried, so the problems with the secrets show */
    public readonly attempted = signal(false);
    /** A new proxy sends its secrets. An edit keeps them until replaced */
    public readonly replace_secrets = signal(!this.editing);
    public readonly secret_rows = signal<SecretRow[]>(
        secretRows(this._data.proxy?.auth_type ?? 'none'),
    );

    public readonly formModel = signal({
        name: this._data.proxy?.name ?? '',
        slug: this._data.proxy?.slug ?? '',
        description: this._data.proxy?.description ?? '',
        auth_type: this._data.proxy?.auth_type ?? 'none',
        verify_tls: this._data.proxy?.verify_tls ?? true,
        script: this._data.proxy?.script ?? '',
    });
    public readonly form = form(this.formModel, (path) => {
        required(path.name);
        required(path.slug);
        maxLength(path.slug, SLUG_MAX_LENGTH);
        pattern(path.slug, SLUG_PATTERN);
    });
    public readonly validation = signal('');

    /** The device route of this proxy, as an example for the slug */
    public readonly example_path = computed(() =>
        proxyPathTemplate('device', this.formModel().slug || 'slug'),
    );

    /** The secret keys the proxy has after a save */
    public readonly secret_keys = computed(() =>
        this.replace_secrets()
            ? this.secret_rows()
                  .map(({ key }) => key.trim())
                  .filter(Boolean)
            : this.existing_keys,
    );

    public readonly has_script = computed(
        () => !!this.formModel().script.trim(),
    );

    public readonly script_issues = computed(() =>
        checkProxyScript(this.formModel().script, this.secret_keys()),
    );

    public readonly secret_problems = computed(() => {
        const has_script = this.has_script();
        const { auth_type } = this.formModel();
        if (this.replace_secrets()) {
            return secretsProblems(this.secret_rows(), auth_type, has_script);
        }
        // The kept secrets must have the keys of the auth type
        const missing = has_script
            ? []
            : requiredSecrets(auth_type).filter(
                  (key) => !this.existing_keys.includes(key),
              );
        return missing.length
            ? [
                  {
                      key: 'ADMIN.DEVICE_PROXIES_SECRET_REQUIRED',
                      params: { keys: missing.join(', ') },
                  },
              ]
            : [];
    });

    private readonly _name = computed(() => this.formModel().name);
    private readonly _auth_type = computed(() => this.formModel().auth_type);

    constructor() {
        onSaveHotkey(() => {
            if (!this.loading()) this.save();
        });
        // A new proxy takes its slug from the name until the slug is typed
        effect(() => {
            const slug = slugFromName(this._name());
            if (untracked(this.slug_edited)) return;
            if (untracked(this.formModel).slug === slug) return;
            this.formModel.update((model) => ({ ...model, slug }));
        });
        // A new auth type adds rows for the secrets it needs
        effect(() => {
            const auth_type = this._auth_type();
            if (!untracked(this.replace_secrets)) return;
            const rows = untracked(this.secret_rows);
            const missing = requiredSecrets(auth_type).filter(
                (key) => !rows.some((row) => row.key.trim() === key),
            );
            if (!missing.length) return;
            this.secret_rows.set([
                ...missing.map((key) => ({ key, value: '' })),
                ...rows,
            ]);
        });
    }

    public setSecret(index: number, field: keyof SecretRow, value: string) {
        this.secret_rows.update((rows) =>
            rows.map((row, i) =>
                i === index ? { ...row, [field]: value } : row,
            ),
        );
    }

    public addSecret() {
        this.secret_rows.update((rows) => [...rows, { key: '', value: '' }]);
    }

    public removeSecret(index: number) {
        this.secret_rows.update((rows) => rows.filter((_, i) => i !== index));
    }

    /** Start a new set of secrets, with the stored keys and empty values */
    public startReplacingSecrets() {
        this.secret_rows.set(
            secretRows(this.formModel().auth_type, this.existing_keys),
        );
        this.replace_secrets.set(true);
    }

    /** Keep the stored secrets, and drop the values typed */
    public keepSecrets() {
        this.replace_secrets.set(false);
        this.secret_rows.set([]);
    }

    public useTemplate() {
        this.formModel.update((model) => ({
            ...model,
            script: SCRIPT_TEMPLATE,
        }));
    }

    public clearScript() {
        this.formModel.update((model) => ({ ...model, script: '' }));
    }

    public async save() {
        this.attempted.set(true);
        // The checks do not run the script, so they can be wrong. A stored
        // script that did not change does not stop a save
        const script_changed =
            this.formModel().script !== (this._data.proxy?.script ?? '');
        const blocked =
            this.secret_problems().length > 0 ||
            (script_changed &&
                this.script_issues().some(({ level }) => level === 'error'));
        await submit(this.form, async () => {
            if (blocked) return;
            this.event.emit({ reason: 'done', metadata: this.body() });
        });
        if (this.form().invalid())
            return this.validation.set(reportInvalidForm(this.form));
        if (blocked)
            this.validation.set(i18n('ADMIN.DEVICE_PROXIES_FIX_ERRORS'));
    }

    /** The request body of the save */
    public body(): DeviceProxyBody {
        const model = this.formModel();
        const script = model.script.trim() ? model.script : '';
        return {
            name: model.name.trim(),
            slug: model.slug.trim(),
            description: model.description,
            auth_type: model.auth_type,
            verify_tls: model.verify_tls,
            // An empty script removes it. A new proxy has none to remove
            ...(script || this.editing ? { script } : {}),
            ...(this.replace_secrets()
                ? { secrets: secretsObject(this.secret_rows()) }
                : {}),
        };
    }
}
