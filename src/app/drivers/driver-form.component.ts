import { DatePipe } from '@angular/common';
import {
    Component,
    computed,
    effect,
    EventEmitter,
    inject,
    OnInit,
    Output,
    resource,
    signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';
import {
    Driver,
    type GitRepositoryCommit,
    repositories,
    type Repository,
    settings as settings_v7,
} from '@placeos/ts-client';
import {
    EncryptionLevel,
    orThrow,
    orThrowPage,
    PlaceDriverRole,
    PlaceRepositoryType,
} from '@placeos/ts-client/compat';

import * as yaml from 'js-yaml';
import { ACTIONS } from '../common/actions';
import {
    mergeFormItem,
    onSaveHotkey,
    submitFormDialog,
} from '../common/forms';
import { ActiveItemService } from '../common/item.service';
import { i18n } from '../common/locale.service';
import { notifyError } from '../common/notifications';
import { DialogEvent, Identity } from '../common/types';

import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { readError } from '../common/errors';
import { FormFieldComponent } from '../ui/controls/form-field.component';
import { OptionComponent } from '../ui/controls/option.component';
import { SelectComponent } from '../ui/controls/select.component';
import { SpinnerComponent } from '../ui/controls/spinner.component';
import { ItemSearchFieldComponent } from '../ui/custom-fields/item-search-field.component';
import { FullscreenModalShellComponent } from '../ui/fullscreen-modal-shell.component';
import { SettingsToggleComponent } from '../ui/settings-toggle.component';
import { TranslatePipe } from '../ui/translate.pipe';
import {
    applyDriverFormSchema,
    DriverDetails,
    generateDriverFormModel,
    parseDriverDetails,
} from './drivers.utilities';

/** A commit option of the commit field */
type CommitOption = { id: string; name: string; extra: string | null };

@Component({
    selector: 'driver-form',
    template: `
        <fullscreen-modal-shell
            [(validation)]="validation"
            [heading]="heading()"
            [loading]="saving()"
            (save)="submit()"
        >
            @if (settings_retry(); as retry) {
                <!-- The driver is saved. Only its settings can be saved now. -->
                <p role="alert" class="bg-base-200 rounded-sm p-4">
                    {{
                        'DRIVERS.SETTINGS_RETRY'
                            | translate
                                : { name: retry.driver.name || retry.driver.id }
                    }}
                </p>
            } @else {
                @if (!is_editing()) {
                    <label for="repos" id="repos-label">{{
                        'REPOS.SINGULAR' | translate
                    }}</label>
                    <item-search-field
                        inputId="repos"
                        role="group"
                        aria-labelledby="repos-label"
                        [placeholder]="'REPOS.SEARCH' | translate"
                        [options]="repo_list()"
                        [loading]="loading_type().includes('repository')"
                        [(ngModel)]="repo"
                        (ngModelChange)="driver.set(null); clearCommit()"
                    />
                    @if (repo()) {
                        <label for="driver" id="driver-label">{{
                            'DRIVERS.BASE' | translate
                        }}</label>
                        <item-search-field
                            inputId="driver"
                            role="group"
                            aria-labelledby="driver-label"
                            [placeholder]="'DRIVERS.SEARCH' | translate"
                            [options]="driver_list()"
                            [loading]="loading_type().includes('drivers')"
                            [(ngModel)]="driver"
                            (ngModelChange)="clearCommit()"
                        />
                    }
                }
                @if (driver()) {
                    <label
                        for="commit"
                        id="commit-label"
                        [class.error]="commit_error()"
                    >
                        {{ 'DRIVERS.COMMIT' | translate }}
                    </label>
                    <item-search-field
                        id="commit"
                        role="group"
                        aria-labelledby="commit-label"
                        [placeholder]="'DRIVERS.COMMIT_SEARCH' | translate"
                        [options]="commit_list()"
                        [loading]="loading_type().includes('commits')"
                        [ngModel]="commit()"
                        (ngModelChange)="applyDriverCommit($event)"
                    />
                    @if (commit_error()) {
                        <div class="text-error text-xs">
                            {{ 'DRIVERS.DETAILS_ERROR_1' | translate }}
                            {{ 'DRIVERS.DETAILS_ERROR_2' | translate }}
                        </div>
                    }
                }
                @if (commit() && !loading() && form.id) {
                    <div class="flex flex-col">
                        <label
                            for="driver-name"
                            [class.error]="fieldInvalid('name')"
                        >
                            {{ 'COMMON.FIELD_NAME' | translate }}
                            <span required aria-hidden="true">*</span>
                        </label>
                        <app-form-field>
                            <input
                                [placeholder]="'COMMON.FIELD_NAME' | translate"
                                id="driver-name"
                                [formField]="form.name"
                            />
                            <div error>
                                {{ 'DRIVERS.NAME_REQUIRED' | translate }}
                            </div>
                        </app-form-field>
                        <div class="flex space-x-4">
                            @if (!is_editing()) {
                                <div class="flex flex-1 flex-col">
                                    <label for="role" id="role-label">
                                        {{ 'DRIVERS.ROLE' | translate }}
                                    </label>
                                    <app-form-field>
                                        <app-select
                                            id="role"
                                            aria-labelledby="role-label"
                                            [formField]="form.role"
                                        >
                                            @for (
                                                type of role_types;
                                                track type
                                            ) {
                                                <app-option [value]="type.id">
                                                    {{ type.name | translate }}
                                                </app-option>
                                            }
                                        </app-select>
                                    </app-form-field>
                                </div>
                            }
                            <div class="flex flex-1 flex-col">
                                <label
                                    for="module-name"
                                    [class.error]="fieldInvalid('module_name')"
                                >
                                    {{ 'DRIVERS.MODULE_NAME' | translate }}
                                    <span required aria-hidden="true">*</span>
                                </label>
                                <app-form-field>
                                    <input
                                        [placeholder]="
                                            'DRIVERS.MODULE_NAME' | translate
                                        "
                                        id="module-name"
                                        spellcheck="false"
                                        autocapitalize="none"
                                        [formField]="form.module_name"
                                    />
                                    <div error>
                                        {{
                                            'DRIVERS.MODULE_NAME_REQUIRED'
                                                | translate
                                        }}
                                    </div>
                                </app-form-field>
                            </div>
                        </div>
                        <label for="description">
                            {{ 'COMMON.FIELD_DESCRIPTION' | translate }}
                        </label>
                        <app-form-field>
                            <textarea
                                [placeholder]="
                                    'COMMON.FIELD_DESCRIPTION' | translate
                                "
                                id="description"
                                [formField]="form.description"
                            ></textarea>
                        </app-form-field>
                        <label
                            for="default-uri"
                            [class.error]="fieldInvalid('default_uri')"
                        >
                            {{ 'DRIVERS.DEFAULT_URI' | translate }}
                        </label>
                        <app-form-field>
                            <input
                                [placeholder]="
                                    'DRIVERS.DEFAULT_URI' | translate
                                "
                                id="default-uri"
                                spellcheck="false"
                                autocapitalize="none"
                                [formField]="form.default_uri"
                            />
                            <div error>
                                {{ 'MODULES.URI_REQUIRED' | translate }}
                            </div>
                        </app-form-field>
                        <div class="flex items-center space-x-4">
                            <div class="flex flex-1 flex-col">
                                <label
                                    for="default-port"
                                    [class.error]="fieldInvalid('default_port')"
                                >
                                    {{ 'DRIVERS.DEFAULT_PORT' | translate }}
                                </label>
                                <app-form-field>
                                    <input
                                        type="number"
                                        [placeholder]="
                                            'DRIVERS.DEFAULT_PORT' | translate
                                        "
                                        id="default-port"
                                        [formField]="form.default_port"
                                    />
                                    <div error>
                                        {{
                                            'MODULES.PORT_REQUIRED' | translate
                                        }}
                                    </div>
                                </app-form-field>
                            </div>
                            <div class="flex flex-1 flex-col">
                                <div class="h-1 w-full"></div>
                                <settings-toggle
                                    class="w-full"
                                    [label]="
                                        'MODULES.IGNORE_CONNECTED' | translate
                                    "
                                    [formField]="form.ignore_connected"
                                />
                            </div>
                        </div>
                        <label for="alert-level" id="alert-level-label">
                            {{ 'COMMON.ALERT_LEVEL' | translate }}
                        </label>
                        <app-form-field>
                            <app-select
                                id="alert-level"
                                aria-labelledby="alert-level-label"
                                [formField]="form.alert_level"
                            >
                                @for (level of alert_levels; track level.id) {
                                    <app-option [value]="level.id">
                                        {{ level.name | translate }}
                                    </app-option>
                                }
                            </app-select>
                        </app-form-field>
                    </div>
                }
                <!-- Form fields go here -->
                @if (loading()) {
                    <div
                        class="bg-base-200 flex w-full flex-col items-center justify-center space-y-4 rounded-xl px-8 py-16"
                    >
                        <app-spinner [diameter]="32" />
                        <p>{{ loading() | translate }}</p>
                    </div>
                }
            }
        </fullscreen-modal-shell>
    `,
    styles: [``],
    imports: [
        SpinnerComponent,
        OptionComponent,
        SelectComponent,
        FormFieldComponent,
        TranslatePipe,
        SettingsToggleComponent,
        FormField,
        ItemSearchFieldComponent,
        FormsModule,
        FullscreenModalShellComponent,
    ],
})
export class DriverFormComponent implements OnInit {
    private _dialog_ref =
        inject<DialogRef<unknown, DriverFormComponent>>(DialogRef);
    private _items = inject(ActiveItemService);
    private _data = inject<{ item: Driver; readonly?: string }>(DIALOG_DATA);
    private readonly _name = 'DRIVERS';
    private _date_pipe = new DatePipe('en');

    @Output() public event = new EventEmitter<DialogEvent>();

    public readonly formModel = signal(
        generateDriverFormModel(this._data.item),
    );
    public readonly form = form(this.formModel, applyDriverFormSchema);
    public readonly validation = signal('');
    public readonly saving = signal<string | null>(null);
    public readonly heading = signal('');

    public readonly is_editing = computed(() => !!this.formModel().id);
    public readonly loading = signal('');
    public readonly loading_type = signal<string[]>([]);
    public readonly commit_error = signal(false);
    private readonly _details_request = signal(0);
    /**
     * The new driver that saved when its initial settings did not, with the
     * settings that failed. Then the dialog shows only a notice, and a save
     * writes these settings only.
     */
    public readonly settings_retry = signal<{
        driver: Identity;
        settings_string: string;
    } | null>(null);
    public readonly role_types = [
        { id: PlaceDriverRole.SSH, name: 'DRIVERS.SSH' },
        { id: PlaceDriverRole.Device, name: 'DRIVERS.DEVICE' },
        { id: PlaceDriverRole.Service, name: 'DRIVERS.SERVICE' },
        { id: PlaceDriverRole.Websocket, name: 'DRIVERS.WEBSOCKET' },
        { id: PlaceDriverRole.Logic, name: 'DRIVERS.LOGIC' },
    ];
    public readonly alert_levels = [
        { id: 'low', name: 'COMMON.ALERT_LOW' },
        { id: 'medium', name: 'COMMON.ALERT_MEDIUM' },
        { id: 'high', name: 'COMMON.ALERT_HIGH' },
        { id: 'critical', name: 'COMMON.ALERT_CRITICAL' },
    ];

    public readonly repo = signal<Repository | null>(null);
    public readonly driver = signal<{
        id: string;
        name: string;
        default_settings?: unknown;
    } | null>(null);
    public readonly commit = signal<CommitOption | null>(null);
    /**
     * The commit whose details fill the form. When the details of another
     * commit fail to load, the commit field goes back to it. If it is null,
     * the form stays hidden.
     */
    private _applied_commit: CommitOption | null = null;

    private readonly _repo_list = resource({
        loader: async ({ abortSignal }) => {
            this._setLoadingType('repository', true);
            try {
                const { data } = await repositories
                    .query({ limit: 1000 }, { signal: abortSignal })
                    .then(orThrowPage);
                return data.filter(
                    (repo) => repo.repo_type === PlaceRepositoryType.Driver,
                );
            } finally {
                this._setLoadingType('repository', false);
            }
        },
    });
    public readonly repo_list = computed(() => this._repo_list.value() || []);

    private readonly _driver_list = resource({
        params: () => this.repo()?.id,
        loader: async ({ params: repo_id, abortSignal }) => {
            if (!repo_id) return [];
            this._setLoadingType('drivers', true);
            try {
                const list = await repositories
                    .drivers({ id: repo_id }, { signal: abortSignal })
                    .then(orThrow)
                    .catch(() => [] as string[]);
                return list.map((_) => ({
                    id: _,
                    name: _.replace(/\//g, ' > '),
                }));
            } finally {
                // The newer load owns the flag once this one is aborted
                if (!abortSignal.aborted)
                    this._setLoadingType('drivers', false);
            }
        },
    });
    public readonly driver_list = computed(
        () => this._driver_list.value() || [],
    );

    private readonly _commit_list = resource({
        params: () => ({
            repo_id: this.repo()?.id,
            driver_id: this.driver()?.id,
        }),
        loader: async ({ params, abortSignal }) => {
            if (!params.repo_id || !params.driver_id) return [];
            return this._loadCommitList(
                params.repo_id,
                params.driver_id,
                abortSignal,
            );
        },
    });
    public readonly commit_list = computed(
        () => this._commit_list.value() || [],
    );

    public ngOnInit(): void {
        const item = this._data.item;
        const edit = !!item.id;
        this.heading.set(i18n(`${this._name}.${edit ? 'EDIT' : 'NEW'}`));
        this._loadDetailsFromForm();
    }

    constructor() {
        onSaveHotkey(() => this.submit());
        effect(() => {
            const module_name = this.formModel().module_name;
            const clean_name = module_name?.replace(/ /g, '_') || '';
            if (module_name !== clean_name) {
                this.formModel.update((value) => ({
                    ...value,
                    module_name: clean_name,
                }));
            }
        });
    }

    public fieldInvalid(field: string) {
        const form_field = this.form[
            field as keyof typeof this.form
        ] as unknown as () => {
            invalid: () => boolean;
            touched: () => boolean;
        };
        return typeof form_field === 'function'
            ? form_field().invalid() && form_field().touched()
            : false;
    }

    /** Clears the commit when the repository or driver changes */
    public clearCommit() {
        // A details load that is in progress is for the old driver
        this._details_request.update((id) => id + 1);
        this._applied_commit = null;
        this.commit.set(null);
        this.loading.set('');
    }

    /**
     * Loads the details of a commit. The form model takes the repository,
     * driver and commit only when the details load, so they match the details
     * in the form.
     */
    public async applyDriverCommit(commit: CommitOption) {
        const request_id = this._details_request() + 1;
        this._details_request.set(request_id);
        this.commit.set(commit);
        this.commit_error.set(false);
        const repo = this.repo();
        const driver = this.driver();
        if (!repo?.id || !driver?.id) return;
        this.loading.set('DRIVERS.DETAILS_LOADING');
        const details = await repositories
            .details({
                id: repo.id,
                driver: `${driver.id}`,
                commit: `${commit.id}`,
            })
            .then(orThrow)
            .then(parseDriverDetails)
            .catch(() => null);
        if (request_id !== this._details_request()) return;
        if (!details) {
            this.commit.set(this._applied_commit);
            this.loading.set('');
            this.commit_error.set(true);
            notifyError(
                `Failed to get driver details for commit "${commit.id}"`,
            );
            return;
        }
        this._applied_commit = commit;
        this.formModel.update((value) => ({
            ...value,
            commit: commit.id,
            repository_id: repo.id,
            file_name: driver.id,
        }));
        if (this.formModel().id) {
            this.loading.set('');
            return;
        }
        this._applyDriverDetails(details);
    }

    public async submit(): Promise<void> {
        // The details of a new commit fill the form. Do not save it half done.
        // A save in flight, also a settings retry, runs once.
        if (this.loading() || this.saving()) return;
        if (this.settings_retry()) return this._retrySettings();
        await submitFormDialog(
            this.form,
            {
                loading: this.saving,
                validation: this.validation,
                event: this.event,
                close: () => {
                    if (!this.settings_retry()) this._dialog_ref.close();
                },
            },
            `${this._name}.`,
            () => {
                const item = this._data.item;
                const form_value = { ...this.formModel() };
                if (item.id) {
                    delete form_value.role;
                    delete form_value.class_name;
                }
                const form_item = mergeFormItem(item, form_value);
                // The save drops the form fields that a driver does not have, such as `settings`
                return ACTIONS.drivers.save(form_item);
            },
            async (item) => {
                const settings = this.formModel().settings;
                if (this.formModel().id || !settings) return;
                const saved = item as unknown as Identity;
                if (!(await this.newSettings(saved, settings))) {
                    this.settings_retry.set({
                        driver: saved,
                        settings_string: settings,
                    });
                }
            },
        );
    }

    /** Writes the initial settings of the saved driver again, then closes */
    private async _retrySettings() {
        const { driver, settings_string } = this.settings_retry();
        this.saving.set(i18n('DRIVERS.SAVING'));
        if (!(await this.newSettings(driver, settings_string))) return;
        this.settings_retry.set(null);
        this.saving.set(null);
        this._dialog_ref.close();
    }

    private _applyDriverDetails(details: DriverDetails) {
        if (details == null) {
            this.loading.set('');
            return;
        }
        const driver = this.driver();
        const details_any = details;
        let settings = details_any.default_settings || '';
        try {
            JSON.parse(details_any.default_settings);
            const doc = yaml.load(details_any.default_settings);
            settings = yaml.dump(doc);
        } catch (error) {
            console.error(
                'Error parsing settings:',
                error,
                driver.default_settings,
            );
        }
        const port_number =
            details_any.tcp_port || details_any.udp_port || null;
        this.formModel.update((value) => ({
            ...value,
            name: details_any.descriptive_name || '',
            module_name: details_any.generic_name || '',
            class_name: driver.id || '',
            settings,
            default_port: port_number,
            default_uri: details_any.uri_base || '',
            role: port_number
                ? port_number === 22
                    ? PlaceDriverRole.SSH
                    : PlaceDriverRole.Device
                : details_any.uri_base
                  ? details_any.uri_base.startsWith('ws')
                      ? PlaceDriverRole.Websocket
                      : PlaceDriverRole.Service
                  : PlaceDriverRole.Logic,
            description: details_any.description || '',
        }));
        this.loading.set('');
    }

    /**
     * Load the repository, driver and commit for an existing driver.
     * For a new driver, pre-select the repository and driver if given.
     */
    private async _loadDetailsFromForm() {
        const { id, commit, file_name, repository_id } = this.formModel();
        if (!repository_id) return;
        this.loading.set('DRIVERS.DETAILS_LOADING');
        try {
            const repo = await repositories
                .show({ id: repository_id })
                .then(orThrow);
            this.repo.set(repo);
            if (!file_name) return;
            this.driver.set({
                id: file_name,
                name: file_name.replace(/\//g, ' > '),
            });
            if (!id) return;
            const commit_list = await this._loadCommitList(
                repository_id,
                file_name,
            );
            // Commit may be older than the fetched list
            const active_commit = commit_list.find((c) => c.id === commit) || {
                id: commit,
                name: commit,
                extra: null,
            };
            this.commit.set(active_commit);
            this._applied_commit = active_commit;
        } finally {
            this.loading.set('');
        }
    }

    /** Writes the initial settings of a new driver. Gives false if it fails */
    private async newSettings(item: Identity, settings_string: string) {
        return settings_v7
            .create({
                body: {
                    parent_id: item.id as string,
                    settings_string,
                    encryption_level: EncryptionLevel.Support,
                },
            })
            .then(orThrow)
            .then(
                (saved) => {
                    // The driver page can have loaded before the settings
                    // saved. Show them there.
                    this._items.updateSettings(EncryptionLevel.Support, saved);
                    return true;
                },
                async (err) => {
                    this.saving.set(null);
                    notifyError(
                        i18n('DRIVERS.SETTINGS_SAVE_ERROR', {
                            name: item.name || item.id,
                            error: await readError(err),
                        }),
                    );
                    return false;
                },
            );
    }

    private async _loadCommitList(
        repo_id: string,
        driver_id: string,
        signal?: AbortSignal,
    ) {
        this._setLoadingType('commits', true);
        try {
            const list = await repositories
                .commits(
                    { id: repo_id, driver: driver_id, limit: 1000 },
                    { signal },
                )
                .then(orThrow)
                .catch(() => [] as GitRepositoryCommit[]);
            return list.map((item) => ({
                id: item.commit,
                name: `${item.subject}`,
                extra: this._date_pipe.transform(item.date),
            }));
        } finally {
            // The newer load owns the flag once this one is aborted
            if (!signal?.aborted) this._setLoadingType('commits', false);
        }
    }

    private _setLoadingType(type: string, loading: boolean) {
        this.loading_type.update((types) => {
            const list = types.filter((_) => _ !== type);
            return loading ? [...list, type] : list;
        });
    }
}
