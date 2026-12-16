import { Component, inject, OnInit, signal } from '@angular/core';
import {
    signage_plugins,
    SignagePlugin,
    type SignagePlugin as SignagePluginV7,
} from '@placeos/ts-client';
import { orThrow, orThrowPage } from '@placeos/ts-client/compat';

import { Dialog } from '@angular/cdk/dialog';
import { AsyncHandler } from '../../common/async-handler.class';
import { describeError } from '../../common/errors';
import { i18n } from '../../common/locale.service';
import { notifyError } from '../../common/notifications';
import { newItem, toBody } from '../../common/placeos';
import { DialogEvent } from '../../common/types';
import { confirmAndRun } from '../../overlays/confirm-modal.component';
import { ProgressBarComponent } from '../../ui/controls/progress-bar.component';
import { TooltipDirective } from '../../ui/controls/tooltip.directive';
import { IconComponent } from '../../ui/icon.component';
import { SimpleTableComponent } from '../../ui/simple-table.component';
import { TranslatePipe } from '../../ui/translate.pipe';
import { SignagePluginImportModalComponent } from './signage-plugin-import-modal.component';
import { SignagePluginModalComponent } from './signage-plugin-modal.component';
import { SignagePluginTestModalComponent } from './signage-plugin-test-modal.component';

@Component({
    selector: 'admin-signage-plugins',
    template: `
        <div class="flex h-full w-full flex-col">
            <div class="my-4 flex flex-wrap items-center justify-between gap-2 px-4">
                <h2 class="page-heading">
                    {{ 'ADMIN.SIGNAGE_PLUGINS_HEADER' | translate }}
                </h2>
                <div class="flex items-center space-x-2">
                    <button
                        icon
                        default
                        ripple
                        class="text-xl"
                        (click)="importPlugin()"
                        [appTooltip]="
                            'ADMIN.SIGNAGE_PLUGINS_IMPORT' | translate
                        "
                        [attr.aria-label]="
                            'ADMIN.SIGNAGE_PLUGINS_IMPORT' | translate
                        "
                    >
                        <icon>travel_explore</icon>
                    </button>
                    <button
                        icon
                        default
                        ripple
                        class="text-xl"
                        (click)="newPlugin()"
                        [appTooltip]="'ADMIN.SIGNAGE_PLUGINS_ADD' | translate"
                        [attr.aria-label]="
                            'ADMIN.SIGNAGE_PLUGINS_ADD' | translate
                        "
                    >
                        <icon>add</icon>
                    </button>
                </div>
            </div>
            <div class="h-1/2 w-full flex-1 overflow-auto px-4">
                <app-progress-bar
                    mode="indeterminate"
                    class="w-full"
                    [class.invisible]="!loading()"
                />
                <simple-table
                    class="block text-sm"
                    [data]="plugins()"
                    [columns]="[
                        {
                            key: 'name',
                            sticky: 'start',
                            name: 'COMMON.FIELD_NAME' | translate,
                        },
                        {
                            key: 'description',
                            priority: 3,
                            name: 'COMMON.FIELD_DESCRIPTION' | translate,
                            content: description_template,
                        },
                        {
                            key: 'plugin_type',
                            priority: 2,
                            name:
                                'ADMIN.SIGNAGE_PLUGINS_FIELD_TYPE' | translate,
                            content: type_template,
                            size: '7rem',
                        },
                        {
                            key: 'uri',
                            priority: 4,
                            name: 'ADMIN.SIGNAGE_PLUGINS_FIELD_URI' | translate,
                            content: mono_template,
                        },
                        {
                            key: 'playback_type',
                            priority: 5,
                            name:
                                'ADMIN.SIGNAGE_PLUGINS_FIELD_PLAYBACK_TYPE'
                                | translate,
                            content: type_template,
                            size: '8rem',
                        },
                        {
                            key: 'enabled',
                            name:
                                'ADMIN.SIGNAGE_PLUGINS_FIELD_ENABLED'
                                | translate,
                            content: enabled_template,
                            size: '5rem',
                        },
                        {
                            key: 'actions',
                            sticky: 'end',
                            name: 'COMMON.ACTIONS' | translate,
                            hide_name: true,
                            size: '8.5rem',
                            content: actions_template,
                            sortable: false,
                        },
                    ]"
                    [sortable]="true"
                    [empty_message]="
                        'ADMIN.SIGNAGE_PLUGINS_LIST_EMPTY' | translate
                    "
                />
            </div>
        </div>
        <ng-template #mono_template let-data="data">
            <div class="max-w-[50vw] truncate px-4 py-3 font-mono text-xs">
                {{ data }}
            </div>
        </ng-template>
        <ng-template #description_template let-data="data">
            <div class="px-4 py-3 text-xs">
                {{ data }}
                @if (!data) {
                    <span class="opacity-60">{{
                        'COMMON.DESCRIPTION_EMPTY' | translate
                    }}</span>
                }
            </div>
        </ng-template>
        <ng-template #type_template let-data="data">
            <div class="px-4">
                <span tag>{{ data }}</span>
            </div>
        </ng-template>
        <ng-template #enabled_template let-data="data">
            <span class="ml-4" [attr.status-pill]="data ? 'success' : ''">
                {{ (data ? 'COMMON.TRUE' : 'COMMON.FALSE') | translate }}
            </span>
        </ng-template>
        <ng-template #actions_template let-row="row">
            <div class="flex items-center gap-1 px-2 py-1">
                <button
                    icon
                    default
                    ripple
                    [appTooltip]="'ADMIN.SIGNAGE_PLUGINS_TEST' | translate"
                    [attr.aria-label]="
                        ('ADMIN.SIGNAGE_PLUGINS_TEST' | translate) +
                        ': ' +
                        row.name
                    "
                    (click)="testPlugin(row)"
                >
                    <icon>play_circle</icon>
                </button>
                <button
                    icon
                    default
                    ripple
                    [appTooltip]="'ADMIN.SIGNAGE_PLUGINS_EDIT' | translate"
                    [attr.aria-label]="
                        ('ADMIN.SIGNAGE_PLUGINS_EDIT' | translate) +
                        ': ' +
                        row.name
                    "
                    (click)="editPlugin(row)"
                >
                    <icon>edit</icon>
                </button>
                <button
                    icon
                    default
                    error
                    ripple
                    [appTooltip]="'ADMIN.SIGNAGE_PLUGINS_REMOVE' | translate"
                    [attr.aria-label]="
                        ('ADMIN.SIGNAGE_PLUGINS_REMOVE' | translate) +
                        ': ' +
                        row.name
                    "
                    (click)="deletePlugin(row)"
                >
                    <icon>delete</icon>
                </button>
            </div>
        </ng-template>
    `,
    styles: [
        `
            :host {
            }
        `,
    ],
    imports: [
        ProgressBarComponent,
        TooltipDirective,
        IconComponent,
        TranslatePipe,
        SimpleTableComponent,
    ],
})
export class AdminSignagePluginsComponent
    extends AsyncHandler
    implements OnInit
{
    private _dialog = inject(Dialog);

    public readonly loading = signal(false);
    public readonly plugins = signal<SignagePluginV7[]>([]);

    public ngOnInit(): void {
        this.loadPlugins();
    }

    /** Open the import wizard, then the new plugin form with the selected plugin details */
    public importPlugin(): void {
        const ref = this._dialog.open<
            SignagePluginV7,
            void,
            SignagePluginImportModalComponent
        >(SignagePluginImportModalComponent);
        this.subscription(
            'import_events',
            ref.closed.subscribe((item) => {
                if (item) this.newPlugin(item);
            }),
        );
    }

    public newPlugin(item = newItem(SignagePlugin)): void {
        const ref = this._dialog.open<DialogEvent>(
            SignagePluginModalComponent,
            {
                data: {
                    item,
                    save: (data: Record<string, unknown>) =>
                        signage_plugins
                            .create({ body: toBody(SignagePlugin, data) })
                            .then(orThrow),
                },
            },
        );
        this.subscription(
            'modal_events',
            ref.closed.subscribe((event) => {
                if (event?.reason !== 'done') return;
                this.loadPlugins();
            }),
        );
    }

    public testPlugin(item: SignagePluginV7): void {
        this._dialog.open(SignagePluginTestModalComponent, {
            data: { item },
        });
    }

    public editPlugin(item: SignagePluginV7): void {
        const ref = this._dialog.open<DialogEvent>(
            SignagePluginModalComponent,
            {
                data: {
                    item,
                    save: (updated: Record<string, unknown>) =>
                        signage_plugins
                            .update({
                                id: item.id,
                                body: toBody(SignagePlugin, updated),
                            })
                            .then(orThrow),
                },
            },
        );
        this.subscription(
            'modal_events',
            ref.closed.subscribe((event) => {
                if (event?.reason !== 'done') return;
                this.loadPlugins();
            }),
        );
    }

    public async deletePlugin(item: SignagePluginV7): Promise<void> {
        if (!item) return;
        const removed = await confirmAndRun(
            this._dialog,
            {
                title: i18n('ADMIN.SIGNAGE_PLUGINS_REMOVE'),
                content: i18n('ADMIN.SIGNAGE_PLUGINS_REMOVE_MSG'),
                icon: { type: 'icon', content: 'delete' },
            },
            {
                loading: i18n('ADMIN.SIGNAGE_PLUGINS_REMOVE_LOADING'),
                action: () =>
                    signage_plugins.destroy({ id: item.id }).then(orThrow),
                error: (error) =>
                    i18n('ADMIN.SIGNAGE_PLUGINS_REMOVE_ERROR', { error }),
                success: i18n('ADMIN.SIGNAGE_PLUGINS_REMOVE_SUCCESS'),
            },
        );
        if (removed) this.loadPlugins();
    }

    public async loadPlugins(): Promise<void> {
        this.loading.set(true);
        try {
            const plugins = await signage_plugins
                .query({})
                .then(orThrowPage)
                .then((r) => [...r.data]);
            this.plugins.set(plugins);
        } catch (err) {
            notifyError(
                i18n('ADMIN.SIGNAGE_PLUGINS_LOAD_ERROR', {
                    error: describeError(err),
                }),
            );
        } finally {
            this.loading.set(false);
        }
    }
}
