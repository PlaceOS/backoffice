import {
    Component,
    computed,
    effect,
    inject,
    OnInit,
    signal,
    viewChild,
} from '@angular/core';
import { form, FormField, submit } from '@angular/forms/signals';
import {
    SignagePlugin,
    type SignagePlugin as SignagePluginV7,
} from '@placeos/ts-client';

import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { AsyncHandler } from '../../common/async-handler.class';
import { readError } from '../../common/errors';
import { reportInvalidForm } from '../../common/forms';
import { HotkeysService } from '../../common/hotkeys.service';
import { i18n } from '../../common/locale.service';
import { notifyError, notifySuccess } from '../../common/notifications';
import { newItem } from '../../common/placeos';
import { FormFieldComponent } from '../../ui/controls/form-field.component';
import { OptionComponent } from '../../ui/controls/option.component';
import { ProgressBarComponent } from '../../ui/controls/progress-bar.component';
import { SelectComponent } from '../../ui/controls/select.component';
import { FullscreenModalShellComponent } from '../../ui/fullscreen-modal-shell.component';
import { SettingsToggleComponent } from '../../ui/settings-toggle.component';
import { TranslatePipe } from '../../ui/translate.pipe';
import { SchemaFormComponent } from './schema-form.component';
import {
    PluginErrorPayload,
    PluginLoadedPayload,
    SignagePluginEmbedComponent,
} from './signage-plugin-embed.component';
import {
    applySignagePluginFormSchema,
    generateSignagePluginFormModel,
} from './signage-plugins.utilities';

export interface SignagePluginModalData {
    item: SignagePluginV7;
    /** Saves the plugin. `toBody` keeps the fields of the plugin schema */
    save: (item: Record<string, unknown>) => Promise<SignagePluginV7>;
}

@Component({
    selector: 'signage-plugin-modal',
    template: `
        <fullscreen-modal-shell
            [(validation)]="validation"
            [heading]="
                (edit
                    ? 'ADMIN.SIGNAGE_PLUGINS_EDIT'
                    : 'ADMIN.SIGNAGE_PLUGINS_NEW'
                ) | translate
            "
            [loading]="loading()"
            (save)="submit()"
        >
            @if (form) {
                <form class="flex flex-col" (submit)="$event.preventDefault()">
                    <div class="field">
                        <label
                            for="plugin-name"
                            [class.error]="
                                form.name().invalid() && form.name().touched()
                            "
                        >
                            {{ 'COMMON.FIELD_NAME' | translate
                            }}<span aria-hidden="true">*</span>
                        </label>
                        <app-form-field>
                            <input
                                [placeholder]="'COMMON.FIELD_NAME' | translate"
                                id="plugin-name"
                                [formField]="form.name"
                            />
                            <div error>
                                {{
                                    'ADMIN.SIGNAGE_PLUGINS_NAME_REQUIRED'
                                        | translate
                                }}
                            </div>
                        </app-form-field>
                    </div>
                    <div class="field">
                        <label for="plugin-description">
                            {{ 'COMMON.FIELD_DESCRIPTION' | translate }}
                        </label>
                        <app-form-field>
                            <textarea
                                [placeholder]="
                                    'COMMON.FIELD_DESCRIPTION' | translate
                                "
                                id="plugin-description"
                                [formField]="form.description"
                            ></textarea>
                        </app-form-field>
                    </div>
                    <div class="field">
                        <label for="plugin-type" id="plugin-type-label">
                            {{ 'ADMIN.SIGNAGE_PLUGINS_FIELD_TYPE' | translate }}
                        </label>
                        <app-form-field>
                            <app-select
                                id="plugin-type"
                                aria-labelledby="plugin-type-label"
                                [formField]="form.plugin_type"
                            >
                                <app-option value="plugin">
                                    {{
                                        'ADMIN.SIGNAGE_PLUGINS_TYPE_PLUGIN'
                                            | translate
                                    }}
                                </app-option>
                                <app-option value="widget">
                                    {{
                                        'ADMIN.SIGNAGE_PLUGINS_TYPE_WIDGET'
                                            | translate
                                    }}
                                </app-option>
                            </app-select>
                        </app-form-field>
                    </div>
                    <div class="field">
                        <label
                            for="plugin-uri"
                            [class.error]="
                                form.uri().invalid() && form.uri().touched()
                            "
                        >
                            {{ 'ADMIN.SIGNAGE_PLUGINS_FIELD_URI' | translate
                            }}<span aria-hidden="true">*</span>
                        </label>
                        <app-form-field>
                            <input
                                [placeholder]="
                                    'ADMIN.SIGNAGE_PLUGINS_FIELD_URI'
                                        | translate
                                "
                                id="plugin-uri"
                                [formField]="form.uri"
                            />
                            <div error>
                                {{
                                    'ADMIN.SIGNAGE_PLUGINS_URI_REQUIRED'
                                        | translate
                                }}
                            </div>
                        </app-form-field>
                    </div>
                    <div class="field">
                        <label for="playback-type">
                            {{
                                'ADMIN.SIGNAGE_PLUGINS_FIELD_PLAYBACK_TYPE'
                                    | translate
                            }}
                        </label>
                        <app-form-field>
                            <input
                                id="playback-type"
                                name="playback-type"
                                [value]="playback_type_name()"
                                readonly
                            />
                        </app-form-field>
                    </div>
                    <div class="field mb-4">
                        <settings-toggle
                            class="w-full"
                            [label]="
                                'ADMIN.SIGNAGE_PLUGINS_FIELD_ENABLED'
                                    | translate
                            "
                            [formField]="form.enabled"
                        />
                    </div>
                    <!-- Schema / Defaults section -->
                    <div class="field">
                        <div class="mb-2">
                            {{
                                'ADMIN.SIGNAGE_PLUGINS_FIELD_DEFAULTS'
                                    | translate
                            }}
                        </div>
                        @if (schema_loading()) {
                            <div
                                class="flex items-center space-x-2 py-2 text-sm opacity-60"
                            >
                                <app-progress-bar
                                    mode="indeterminate"
                                    class="w-48"
                                />
                                <span>{{
                                    'ADMIN.SIGNAGE_PLUGINS_SCHEMA_LOADING'
                                        | translate
                                }}</span>
                            </div>
                        }
                        @if (schema_error()) {
                            <div
                                class="text-error bg-error/10 rounded-sm px-4 py-2 text-sm"
                            >
                                {{
                                    'ADMIN.SIGNAGE_PLUGINS_SCHEMA_ERROR'
                                        | translate
                                }}
                            </div>
                        }
                        @if (has_schema()) {
                            <div class="bg-base-200/50 mb-2 rounded-sm p-2">
                                <schema-form
                                    #schema_form_el
                                    [schema]="schema()"
                                    [enforce_required]="false"
                                    [formField]="form.defaults"
                                />
                            </div>
                        }
                        @if (
                            !schema_loading() &&
                            !has_schema() &&
                            !schema_error()
                        ) {
                            <div
                                class="bg-base-200 rounded-sm p-8 text-center text-sm opacity-60"
                            >
                                {{
                                    'ADMIN.SIGNAGE_PLUGINS_SCHEMA_EMPTY'
                                        | translate
                                }}
                            </div>
                        }
                    </div>
                </form>
            }
            <!-- Hidden embed to load plugin schema -->
            @if (embed_plugin()) {
                <div class="hidden">
                    <signage-plugin-embed
                        [plugin]="embed_plugin()"
                        (detailsChange)="onPluginLoaded($event)"
                        (schemaChange)="onSchemaLoaded($event)"
                        (plugin_error)="onPluginError($event)"
                    />
                </div>
            }
        </fullscreen-modal-shell>
    `,
    styles: [``],
    imports: [
        ProgressBarComponent,
        OptionComponent,
        SelectComponent,
        FormFieldComponent,
        FullscreenModalShellComponent,
        FormField,
        SchemaFormComponent,
        SettingsToggleComponent,
        SignagePluginEmbedComponent,
        TranslatePipe,
    ],
})
export class SignagePluginModalComponent
    extends AsyncHandler
    implements OnInit
{
    private _dialog_ref =
        inject<DialogRef<unknown, SignagePluginModalComponent>>(DialogRef);
    private _data = inject<SignagePluginModalData>(DIALOG_DATA);
    private _hotkey = inject(HotkeysService);

    private readonly _schema_form_el =
        viewChild<SchemaFormComponent>('schema_form_el');

    public edit: boolean;
    public readonly formModel = signal(
        generateSignagePluginFormModel(this._data.item),
    );
    public readonly form = form(this.formModel, applySignagePluginFormSchema);
    public readonly validation = signal('');
    public readonly loading = signal<string | null>(null);
    public readonly plugin_uri = computed(() => this.formModel().uri);

    public readonly embed_plugin = signal<SignagePluginV7>(null);
    public readonly schema = signal<Record<string, unknown>>(null);
    public readonly has_schema = computed(
        () => Object.keys(this.schema() || {}).length > 0,
    );
    public readonly schema_loading = signal(false);
    public readonly schema_error = signal(false);
    public readonly playback_type = signal('static');
    public readonly playback_type_name = computed(() => {
        const playback_type = this.playback_type();
        switch (playback_type) {
            case 'interactive':
                return i18n('ADMIN.SIGNAGE_PLUGINS_PLAYBACK_INTERACTIVE');
            case 'playsthrough':
                return i18n('ADMIN.SIGNAGE_PLUGINS_PLAYBACK_PLAYSTHROUGH');
            default:
                return i18n('ADMIN.SIGNAGE_PLUGINS_PLAYBACK_STATIC');
        }
    });

    constructor() {
        super();
        effect(() => {
            const uri = this.plugin_uri();
            this.timeout(
                'uri_debounce',
                () => {
                    if (uri) {
                        this._loadPlugin(uri);
                    } else {
                        this.embed_plugin.set(null);
                        this.schema.set(null);
                        this.schema_loading.set(false);
                        this.schema_error.set(false);
                        this.playback_type.set('static');
                        this.formModel.update((value) => ({
                            ...value,
                            playback_type: 'static',
                        }));
                    }
                },
                800,
            );
        });
    }

    public ngOnInit(): void {
        this.edit = !!this._data.item?.id;
        this.playback_type.set(this.formModel().playback_type || 'static');

        this.subscription(
            'save_key',
            this._hotkey.listen(['Alt', 'Shift', 'KeyS'], () => this.submit()),
        );
    }

    public onSchemaLoaded(config_schema: Record<string, unknown>): void {
        this.schema_loading.set(false);
        this.schema_error.set(false);
        this.schema.set(config_schema ?? {});
    }

    public onPluginLoaded(details: PluginLoadedPayload): void {
        const playback_type = this._resolvePlaybackType(details);
        if (!playback_type) return;
        this.playback_type.set(playback_type);
        this.formModel.update((value) => ({ ...value, playback_type }));
    }

    public onPluginError(_error: PluginErrorPayload): void {
        this.schema_loading.set(false);
        this.schema_error.set(true);
    }

    public async submit(): Promise<void> {
        // Validate the schema-generated defaults form if present
        const schema_form = this._schema_form_el();
        if (schema_form && !schema_form.isValid()) {
            return this.validation.set(
                i18n('ADMIN.SIGNAGE_PLUGINS_DEFAULTS_INVALID'),
            );
        }
        await submit(this.form, async () => {
            this.loading.set(i18n('ADMIN.SIGNAGE_PLUGINS_SAVING'));
            const schema = this.schema();
            const values = this.formModel();
            const payload: Record<string, unknown> = {
                ...this._data.item,
                ...values,
                params: schema ?? this._data.item?.params ?? {},
                // Only keep defaults for parameters in the loaded source schema.
                defaults: schema
                    ? Object.fromEntries(
                          Object.entries(values.defaults).filter(([key]) =>
                              Object.prototype.hasOwnProperty.call(
                                  schema.properties || {},
                                  key,
                              ),
                          ),
                      )
                    : values.defaults,
            };
            try {
                const result = await this._data.save(payload);
                notifySuccess(i18n('ADMIN.SIGNAGE_PLUGINS_SAVE_SUCCESS'));
                this._dialog_ref.close({
                    reason: 'done',
                    metadata: { item: result },
                });
            } catch (err) {
                this.loading.set(null);
                notifyError(
                    i18n('ADMIN.SIGNAGE_PLUGINS_SAVE_ERROR', {
                        error: await readError(err),
                    }),
                );
            }
        });
        if (this.form().invalid()) {
            return this.validation.set(reportInvalidForm(this.form));
        }
    }

    private _loadPlugin(uri: string): void {
        this.schema.set(null);
        this.schema_loading.set(true);
        this.schema_error.set(false);
        this.embed_plugin.set(newItem(SignagePlugin, { uri }));
        // Timeout if plugin doesn't respond
        this.timeout(
            'schema_timeout',
            () => {
                if (this.schema_loading()) {
                    this.schema_loading.set(false);
                    this.schema_error.set(true);
                }
            },
            10000,
        );
    }

    private _resolvePlaybackType(details: PluginLoadedPayload) {
        const capabilities = details?.capabilities;
        if (!capabilities) return null;
        if (capabilities.static_media) return 'static';
        if (capabilities.can_finish) return 'playsthrough';
        return 'interactive';
    }
}
