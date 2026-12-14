import {
    Component,
    computed,
    effect,
    inject,
    input,
    linkedSignal,
    model,
    OnInit,
    signal,
    untracked,
    WritableSignal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Settings, settings as settings_v7 } from '@placeos/ts-client';
import { EncryptionLevel, orThrow } from '@placeos/ts-client/compat';
import { ItemDrafts } from '../../common/item-drafts';

import { AsyncHandler } from '../../common/async-handler.class';
import { HotkeysService } from '../../common/hotkeys.service';
import { ActiveItemService } from '../../common/item.service';
import { notifyError, notifySuccess } from '../../common/notifications';
import { newItem, settingsLevels, toBody } from '../../common/placeos';
import { HashMap, Identity } from '../../common/types';
import { validateYAML } from '../../systems/systems.utilities';
import { BackofficeUsersService } from '../../users/users.service';

import { AsyncPipe, DatePipe } from '@angular/common';
import * as yaml from 'js-yaml';
import { readError } from '../../common/errors';
import { i18n } from '../../common/locale.service';
import { SpinnerComponent } from '../controls/spinner.component';
import { TabsComponent } from '../controls/tabs.component';
import { TooltipDirective } from '../controls/tooltip.directive';
import { SettingsFieldComponent } from '../custom-fields/settings-field.component';
import { IconComponent } from '../icon.component';
import { DateFromPipe } from '../pipes/date-from.pipe';
import { UserPipe } from '../pipes/user.pipe';
import { TranslatePipe } from '../translate.pipe';

/** Settings of each encryption level, by level */
type SettingsArray = Settings[];

/**
 * Request body to save a settings level. `toBody` leaves out the empty fields
 * of a new level, as the 6.x `PlaceSettings.toJSON` did.
 */
function settingsBody(item: Settings, settings_string: string) {
    return toBody(Settings, { ...item, settings_string });
}

@Component({
    selector: 'a-settings-form',
    template: `
        <header
            class="bg-base-200 mb-2 flex h-14 w-full items-center justify-between rounded-sm p-2 text-lg font-medium"
        >
            <h3 class="px-2">{{ 'COMMON.SETTINGS' | translate }}</h3>
            @if (active_edited()) {
                <div class="flex items-center space-x-2 text-base">
                    <button
                        icon
                        default
                        error
                        ripple
                        [disabled]="edited_count() <= 0"
                        [appTooltip]="'COMMON.CLEAR' | translate"
                        (click)="clearChanges()"
                    >
                        @if (!saving()[shown_option().id]) {
                            <icon>delete_sweep</icon>
                        } @else {
                            <app-spinner diameter="32" />
                        }
                    </button>
                    <button
                        icon
                        default
                        ripple
                        [disabled]="
                            !active_edited() ||
                            (has_errors() && !saving()[shown_option().id])
                        "
                        [appTooltip]="'COMMON.SAVE' | translate"
                        (click)="save(+shown_option().id)"
                    >
                        @if (!saving()[shown_option().id]) {
                            <icon>save</icon>
                        } @else {
                            <app-spinner diameter="32" />
                        }
                    </button>
                </div>
            }
        </header>
        @if (used_settings() && used_settings().length) {
            <form>
                <app-tabs
                    #tabs
                    class="border-base-300 border-x border-t"
                    [labels]="level_labels()"
                    [label]="'COMMON.SETTINGS' | translate"
                    [selectedIndex]="level_index()"
                    (selectedIndexChange)="
                        encryption_level.set(+levels()[$event].id)
                    "
                />
                <div
                    role="tabpanel"
                    [id]="tabs.panelId(level_index())"
                    [attr.aria-labelledby]="tabs.tabId(level_index())"
                >
                    @for (option of levels(); track $index; let i = $index) {
                        @if (
                            encryption_level() === option.id &&
                            hasSetting(+option.id)
                        ) {
                            <div
                                [class.error-border]="settingError(+option.id)"
                            >
                                <settings-form-field
                                    [decorations]="
                                        +option.id === 4
                                            ? merge_decorations()
                                            : []
                                    "
                                    [ngModel]="settingValue(+option.id)"
                                    (ngModelChange)="
                                        updateSetting(+option.id, $event)
                                    "
                                    [ngModelOptions]="{ standalone: true }"
                                    [readonly]="
                                        !option.active ||
                                        this.saving()[option.id]
                                    "
                                />
                            </div>
                            @if (settingError(+option.id)) {
                                <div class="error-display">
                                    {{ settingError(+option.id)?.yaml }}
                                </div>
                            }
                            @if (
                                option.name !== 'Merged' &&
                                settings()[i - 1]?.modified_by_id
                            ) {
                                <div
                                    class="border-base-300 mb-4 flex items-center justify-between space-x-2 border-x border-b border-gray-300 p-1"
                                >
                                    <div class="pl-2 text-xs">
                                        {{
                                            (
                                                settings()[i - 1]
                                                    ?.modified_by_id
                                                | user
                                                | async
                                            )?.name
                                        }}
                                    </div>
                                    <code
                                        class="text-xs"
                                        [appTooltip]="
                                            settings()[i - 1]?.updated_at *
                                                1000 || 0 | date: 'medium'
                                        "
                                    >
                                        {{ 'COMMON.LAST_EDIT' | translate }}:
                                        {{
                                            settings()[i - 1]?.updated_at * 1000
                                                | dateFrom
                                        }}
                                    </code>
                                </div>
                            }
                        }
                    }
                </div>
            </form>
        }
        <ng-template #spinner>
            <app-spinner diameter="32" />
        </ng-template>
    `,
    styles: [
        `
            .settings {
                position: relative;
                width: calc(100vw - 29em);
                height: calc(100dvh - 32em);

                @media screen and (max-width: 640px) {
                    width: calc(100vw - 3em);
                }
            }

            .error-border {
                border: 2px solid var(--error);
            }

            .error-display {
                color: #fff;
                background-color: var(--error);
                white-space: pre-wrap;
                margin: 0 0.5em 0.5em;
                padding: 0.5em;
                border-radius: 0 0 4px 4px;
                font-family: var(--mono-font);
                box-shadow:
                    0 1px 3px 0 rgb(0 0 0 / 0.1),
                    0 1px 2px -1px rgb(0 0 0 / 0.1);
            }

            .off-screen {
                position: absolute;
                left: 110vw;
            }
        `,
    ],
    imports: [
        SpinnerComponent,
        TooltipDirective,
        TranslatePipe,
        DateFromPipe,
        SettingsFieldComponent,
        TabsComponent,
        FormsModule,
        IconComponent,
        UserPipe,
        AsyncPipe,
        DatePipe,
    ],
})
export class SettingsFormComponent extends AsyncHandler implements OnInit {
    private _hotkey = inject(HotkeysService);
    private _users = inject(BackofficeUsersService);
    private _items = inject(ActiveItemService);

    public readonly changed = signal(0);

    /** ID of the parent object */
    public readonly id = input<string>(undefined);
    /** List of settings for the  */
    public readonly settings = model<SettingsArray>(undefined);
    /** Whether to display merged settings */
    public readonly merge = input<boolean>(undefined);
    /** List of settings to merge into the main settings */
    public readonly merge_settings = input<readonly Settings[]>(undefined);
    private readonly _drafts = inject(ItemDrafts);
    public get form() {
        return this._drafts.current.form;
    }
    public get dirty() {
        return this._drafts.current.dirty;
    }
    public get saving() {
        return this._drafts.current.saving;
    }
    private _form_id?: string;
    /** Currently displayed encryption level. `NeverDisplay + 1` shows the merged settings */
    public readonly encryption_level = signal<number>(undefined);
    /** Settings available to display on the UI */
    public readonly used_settings = signal<Settings[]>([]);
    /** Index of the active settings tab */
    public readonly level_index = computed(() => {
        const current_level = this.encryption_level();
        const index = this.levels().findIndex(
            (item) => item.id === current_level,
        );
        return index >= 0 ? index : 0;
    });
    /** List of decorations to apply to the merge settings */
    public readonly merge_decorations: WritableSignal<HashMap[]> = signal([]);

    public readonly user = this._users.currentSignal();
    /** Whether user is admin */
    public readonly is_admin = computed(() => this.user().sys_admin);
    /** Whether user is support */
    public readonly is_support = computed(
        () => this.user().sys_admin || this.user().support,
    );

    /** Currently shown settings */
    public readonly shown_option = computed(() => {
        return this.levels().find(
            (i) => i.id === this.encryption_level(),
        ) as Identity;
    });

    /** Whether the currently active settings have been edited */
    public readonly active_edited = computed(() => {
        this.changed();
        return (
            this.used_settings() &&
            this.used_settings()[this.encryption_level()] &&
            this.settingDirty(this.encryption_level())
        );
    });

    /** Number of settings blocks edited */
    public readonly edited_count = computed(() => {
        this.changed();
        let count = 0;
        for (const field in this.dirty()) {
            if (this.dirty()[field]) {
                count++;
            }
        }

        return count;
    });

    /**
     * YAML error for each form key, e.g. `settings0`.
     * Only levels whose text changed are parsed again.
     */
    private readonly _setting_errors = linkedSignal<
        HashMap,
        HashMap<{ yaml: string } | null>
    >({
        source: () => this.form(),
        computation: (form, previous) => {
            const errors: HashMap<{ yaml: string } | null> = {};
            for (const key in form) {
                errors[key] =
                    previous && previous.source[key] === form[key]
                        ? previous.value[key]
                        : validateYAML({ value: form[key] } as never);
            }
            return errors;
        },
    });

    /** Whether a settings group has errors */
    public readonly has_errors = computed(() =>
        Object.values(this._setting_errors()).some(Boolean),
    );

    public readonly levels = computed(() => {
        const levels: Identity[] = [
            {
                id: EncryptionLevel.None,
                name: i18n('COMMON.SETTINGS_PLAINTEXT'),
                active: true,
            },
            {
                id: EncryptionLevel.Support,
                name: i18n('COMMON.SETTINGS_SUPPORT'),
                active: this.is_support(),
            },
            {
                id: EncryptionLevel.Admin,
                name: i18n('COMMON.SETTINGS_ADMIN'),
                active: this.is_admin(),
            },
            {
                id: EncryptionLevel.NeverDisplay,
                name: i18n('COMMON.SETTINGS_ENCRYPTED'),
                active: this.is_admin(),
            },
        ];
        if (this.merge()) {
            levels.unshift({
                id: EncryptionLevel.NeverDisplay + 1,
                name: i18n('COMMON.SETTINGS_MERGED'),
            });
        }
        return levels;
    });
    /** Tab label of each level. A `*` marks a level with unsaved changes */
    public readonly level_labels = computed(() =>
        this.levels().map(({ id, name }) =>
            id !== EncryptionLevel.NeverDisplay + 1 && this.settingDirty(+id)
                ? `${name} *`
                : name,
        ),
    );

    constructor() {
        super();
        effect(() => {
            this.encryption_level.set(
                this.merge()
                    ? EncryptionLevel.NeverDisplay + 1
                    : EncryptionLevel.None,
            );
        });
        effect(() => {
            if (this.merge_settings() !== undefined) {
                this.timeout('update_merge', () => this._reloadForm(), 50);
            }
        });
        effect(() => {
            if (this.settings()) {
                // Only new settings should re-run this, not the form it writes
                untracked(() => this._reloadForm());
            }
        });
    }

    public type(level: number) {
        switch (level) {
            case EncryptionLevel.None:
                return i18n('COMMON.SETTINGS_PLAINTEXT');
            case EncryptionLevel.Support:
                return i18n('COMMON.SETTINGS_SUPPORT');
            case EncryptionLevel.Admin:
                return i18n('COMMON.SETTINGS_ADMIN');
        }
        return i18n('COMMON.SETTINGS_ENCRYPTED');
    }

    public hasSetting(level: number) {
        return `settings${level}` in this.form();
    }

    public settingValue(level: number) {
        return this.form()[`settings${level}`] || '';
    }

    public settingDirty(level: number) {
        return !!this.dirty()[`settings${level}`];
    }

    public settingError(level: number) {
        return this._setting_errors()[`settings${level}`] ?? null;
    }

    public updateSetting(level: number, value: string) {
        const key = `settings${level}`;
        this.form.update((form) => ({ ...form, [key]: value }));
        this.dirty.update((dirty) => ({ ...dirty, [key]: true }));
        this.changed.set(Date.now());
    }

    public ngOnInit(): void {
        this.subscription(
            'save_all',
            this._hotkey.listen(['Alt', 'Shift', 'KeyA'], () => this.saveAll()),
        );
        this.subscription(
            'clear_all',
            this._hotkey.listen(['Alt', 'Shift', 'KeyC'], () =>
                this.clearChanges(),
            ),
        );
    }

    /** Save changes to the given setting level */
    public save(level: number) {
        const item = this.used_settings()[level];
        if (!item || this.saving()[level]) return;
        if (this._hasMaskedValues(level)) {
            return notifyError(i18n('COMMON.SETTINGS_MASKED_ERROR'));
        }
        if (!this._canSave(level)) return;
        const draft = this._drafts.current;
        this._setSaving(level, true);
        const details = settingsBody(item, this.settingValue(level));
        (item.id
            ? settings_v7.update({ id: item.id, body: details }).then(orThrow)
            : settings_v7.create({ body: details }).then(orThrow)
        ).then(
            (new_settings: Settings) => {
                if (draft !== this._drafts.current) return;
                this._setSaving(level, false);
                if (this.settingValue(level) === details.settings_string)
                    this._clearDirty([level]);
                this._setSettings(level, new_settings);
                notifySuccess(
                    i18n('COMMON.SETTINGS_SAVE_SUCCESS', {
                        type: this.type(level),
                    }),
                );
            },
            async (err) => {
                if (draft !== this._drafts.current) return;
                this._setSaving(level, false);
                notifyError(
                    i18n('COMMON.SETTINGS_SAVE_ERROR', {
                        error: await readError(err),
                    }),
                );
            },
        );
    }

    /** Save all changed settings levels that the user can edit */
    public saveAll() {
        if (this.has_errors())
            return notifyError('Some of the settings are invalid');
        const promises = [];
        const saved_levels: number[] = [];
        const draft = this._drafts.current;
        const submitted = this.form();
        for (let i = 0; i < EncryptionLevel.NeverDisplay + 1; i++) {
            if (this.settingDirty(i) && this._hasMaskedValues(i)) {
                notifyError(i18n('COMMON.SETTINGS_MASKED_ERROR'));
            }
            const item = this.used_settings()[i];
            if (!item || this.saving()[i] || !this._canSave(i)) continue;
            this._setSaving(i, true);
            saved_levels.push(i);
            const details = settingsBody(item, this.settingValue(i));
            promises.push(
                item.id
                    ? settings_v7
                          .update({ id: item.id, body: details })
                          .then(orThrow)
                    : settings_v7.create({ body: details }).then(orThrow),
            );
        }
        if (promises.length) {
            // When all requests settle, apply each level that saved. It keeps
            // its new id, so a retry of a failed level does not create it again.
            Promise.allSettled(promises).then(async (results) => {
                if (draft !== this._drafts.current) return;
                const saved = saved_levels.filter(
                    (level, index) =>
                        results[index].status === 'fulfilled' &&
                        this.settingValue(level) ===
                            submitted[`settings${level}`],
                );
                this._clearDirty(saved);
                results.forEach((result, index) => {
                    this._setSaving(saved_levels[index], false);
                    if (result.status === 'fulfilled')
                        this._setSettings(saved_levels[index], result.value);
                });
                const failed = results.find(
                    (result): result is PromiseRejectedResult =>
                        result.status === 'rejected',
                );
                if (!failed) {
                    notifySuccess(i18n('COMMON.SETTINGS_SAVE_SUCCESS_ALL'));
                    return;
                }
                notifyError(
                    i18n('COMMON.SETTINGS_SAVE_ERROR', {
                        error: await readError(failed.reason),
                    }),
                );
            });
        }
    }

    /** Whether the level has changes the user is allowed to save */
    private _canSave(level: number) {
        const option = this.levels().find((i) => i.id === level);
        return (
            !!option?.active &&
            this.settingDirty(level) &&
            !this._hasMaskedValues(level)
        );
    }

    /** Whether encrypted settings still hold masked placeholder values */
    private _hasMaskedValues(level: number) {
        return (
            level === EncryptionLevel.NeverDisplay &&
            this.settingValue(level).includes(
                `<${i18n('COMMON.SETTINGS_MASKED')}>`,
            )
        );
    }

    private _setSaving(level: number, state: boolean) {
        this.saving.update((values) =>
            values.map((value, index) => (index === level ? state : value)),
        );
    }

    private _setSettings(level: number, new_settings: Settings) {
        this.settings.update((s) => {
            const next = [...(s || [])] as SettingsArray;
            next[level] = new_settings;
            return next;
        });
        // The parent passes the item's settings, so keep them up to date
        this._items.updateSettings(level, new_settings);
    }

    /** Discard all unsaved changes */
    public clearChanges() {
        this.dirty.set({});
        this._reloadForm();
    }

    /**
     * Reload the form from the saved settings. Unsaved edits are kept, unless
     * the settings now belong to a different item.
     */
    private _reloadForm() {
        if (this._form_id !== undefined && this._form_id !== this.id())
            this.dirty.set({});
        this._form_id = this.id();
        this.used_settings.set(this._processSettings(this.settings() || []));
        const used = this.used_settings();
        const form = this.form();
        const dirty = this.dirty();
        const next: HashMap = {};
        for (let i = 0; i <= EncryptionLevel.NeverDisplay + 1; i++) {
            const key = `settings${i}`;
            next[key] = dirty[key] ? form[key] : used[i]?.settings_string;
        }
        this.form.set(next);
        this.changed.set(Date.now());
    }

    private _clearDirty(levels: number[]) {
        this.dirty.update((dirty) => {
            const next = { ...dirty };
            for (const level of levels) delete next[`settings${level}`];
            return next;
        });
    }

    private _processSettings(settings: Settings[]): Settings[] {
        if (!settings.length) return [];
        const processed_settings = settingsLevels(settings).map((setting) =>
            this._processSetting(setting),
        );
        processed_settings.push(
            this.merge()
                ? this._generateMergedSettings(processed_settings)
                : settings[3],
        );
        return processed_settings;
    }

    /** Mask a level that the user cannot see. `setting` comes from `settingsLevels`, so it has `keys` */
    private _processSetting(setting: Settings): Settings {
        if (
            (setting.encryption_level === EncryptionLevel.Admin &&
                !this.is_admin()) ||
            (setting.encryption_level === EncryptionLevel.Support &&
                !this.is_support()) ||
            setting.encryption_level === EncryptionLevel.NeverDisplay
        ) {
            const obj = {};
            for (const key of setting.keys) {
                obj[key] = `<${i18n('COMMON.SETTINGS_MASKED')}>`;
            }
            const settings_string = setting.keys.length ? yaml.dump(obj) : '';
            return newItem(Settings, {
                ...setting,
                parent_id: this.id(),
                settings_string,
            });
        }
        return newItem(Settings, { ...setting, parent_id: this.id() });
    }

    /** Genereate merged settings from all available settings */
    private _generateMergedSettings(settings: Settings[] = []): Settings {
        const merge_settings =
            this.merge_settings()?.filter(
                (item) => item.parent_id !== this.id(),
            ) || [];
        const local_settings = (settings || []).map((item) => {
            let obj = {};
            try {
                obj = yaml.load(item.settings_string) || {};
            } catch {
                for (const key of item.keys) {
                    obj[key] = `<${i18n('COMMON.SETTINGS_MASKED')}>`;
                }
            }
            return obj;
        });
        const remote_settings = merge_settings.map((item) => {
            let obj = {};
            try {
                obj = yaml.load(item.settings_string) || {};
            } catch {
                // Merge settings come from a list load, so `keys` can be `null`
                for (const key of item.keys ?? []) {
                    obj[key] = `<${i18n('COMMON.SETTINGS_MASKED')}>`;
                }
            }
            return obj;
        });
        const merged_settings = remote_settings
            .concat(local_settings)
            .reduce((m, i) => ({ ...m, ...i }), {});
        const settings_string = Object.keys(merged_settings).length
            ? yaml.dump(merged_settings)
            : '';
        this.merge_decorations.set(
            this._decorationForSettings(
                settings_string,
                merge_settings.concat(settings),
                remote_settings.concat(local_settings),
            ),
        );
        return newItem(Settings, {
            id: 'merged',
            settings_string,
            parent_id: this.id(),
            keys: Object.keys(merged_settings),
        });
    }

    private _decorationForSettings(
        display: string,
        settings: Settings[],
        setting_maps: HashMap[],
    ) {
        const decorations: HashMap = {};
        for (let i = 0; i < settings.length; i++) {
            const type = Math.max(-1, i - (settings.length - 4));
            this._decorationsForObject(
                decorations,
                setting_maps[i],
                display,
                settings[i],
                type,
            );
        }
        return Object.keys(decorations).map(
            (i) => decorations[i] as unknown as HashMap,
        );
    }

    private _decorationsForObject(
        decorations: HashMap<unknown>,
        obj: HashMap<unknown>,
        display: string,
        settings: Settings,
        type: number,
        prefix = '',
        level = 0,
    ) {
        for (const key in obj) {
            if (key in obj) {
                const field = `${prefix}${key}`;
                decorations[field] = {
                    options: {
                        linesDecorationsClassName: `${
                            MAPPING_CLASS[type + 1]
                        }-margin`,
                        inlineClassName: MAPPING_CLASS[type + 1],
                        hoverMessage: {
                            value: this._generateHoverMessage(type, settings),
                            isTrusted: true,
                        },
                    },
                    range: calcRangeOfStringInText(
                        `${whiteSpace(level * 2)}${key}:`,
                        display,
                        level * 2,
                    ),
                };
                const value = obj[key];
                if (typeof value === 'object' && value !== null) {
                    this._decorationsForObject(
                        decorations,
                        value as HashMap<unknown>,
                        display,
                        settings,
                        type,
                        `${field}.`,
                        level + 1,
                    );
                }
            }
        }
    }

    private _generateHoverMessage(type: number, settings: Settings) {
        if (type === -1) {
            return i18n('COMMON.SETTINGS_INHERITED', {
                parent: settings.parent_id,
                path: itemUrl(settings.parent_id),
                type: this.type(settings.encryption_level),
            });
        } else {
            return i18n('COMMON.SETTINGS_LOCAL', {
                type: this.type(settings.encryption_level),
            });
        }
    }
}

const MAPPING_CLASS = [
    'external-setting',
    'encryption-none',
    'encryption-support',
    'encryption-admin',
    'encryption-hide',
];

function whiteSpace(char_len: number) {
    return new Array(char_len).fill(' ').join('');
}

function itemUrl(id: string) {
    const path = `${location.origin}${location.pathname}`.replace(/\/$/g, '');
    if (id.indexOf('sys-') === 0) {
        return `${path}/#/systems/${id}/about`;
    } else if (id.indexOf('mod-') === 0) {
        return `${path}/#/modules/${id}/about`;
    } else if (id.indexOf('zone-') === 0) {
        return `${path}/#/zones/${id}/about`;
    } else if (id.indexOf('driver-') === 0) {
        return `${path}/#/drivers/${id}/about`;
    }
    return '';
}

/**
 * Calculates the editor compatible position of the string in the text
 * @param find String to find in text
 * @param in_text Text to search for string
 */
function calcRangeOfStringInText(find: string, in_text: string, index = 0) {
    const lines = in_text.split('\n');
    let line = '';
    let line_number = 0;
    for (line of lines) {
        line_number++;
        if (line.indexOf(find) === 0) {
            break;
        }
    }
    return {
        startColumn: index + 1,
        startLineNumber: line_number,
        endColumn: find.length,
        endLineNumber: line_number,
    };
}
