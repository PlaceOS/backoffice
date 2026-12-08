import { Dialog } from '@angular/cdk/dialog';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Domain, domains, type JsonValue } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';
import { readError } from '../common/errors';
import { escapeHtml } from '../common/general';
import { notifyError } from '../common/notifications';
import { domainUpdateScope } from '../common/organisation-access';
import { asDomain, toBody } from '../common/placeos';
import { waitForEvent } from '../common/signals';
import {
    AppComponentExtension,
    AppComponentExtensions,
    DialogEvent,
    ExtensionSection,
} from '../common/types';
import { confirmAndRun } from '../overlays/confirm-modal.component';
import { ProgressBarComponent } from '../ui/controls/progress-bar.component';
import { TooltipDirective } from '../ui/controls/tooltip.directive';
import { IconComponent } from '../ui/icon.component';
import { SimpleTableComponent } from '../ui/simple-table.component';
import { TranslatePipe } from '../ui/translate.pipe';
import { AdminDataService } from './admin-data.service';
import { AdminDomainSelectComponent } from './admin-domain-select.component';
import { ExtensionModalComponent } from './extension-modal/extension-modal.component';

/** Extension from the domain config, with the keys it is stored under */
export interface BackofficeExtension extends AppComponentExtension {
    /** Section of backoffice to extend */
    type: ExtensionSection;
    /** Display name of the extension */
    name: string;
}

/** Extensions are keyed by type and name, so the same name can exist in each type */
const isSameExtension = (a: BackofficeExtension, b?: BackofficeExtension) =>
    a.type === b?.type && a.name === b?.name;

/** The `config.backoffice` JSON of a domain */
function backofficeOf(domain: Domain): JsonValue | undefined {
    return domain.config?.['backoffice'];
}

/** The fields of a JSON object, or `{}` for other JSON values */
function jsonObject(
    value: JsonValue | null | undefined,
): Readonly<Record<string, JsonValue>> {
    return value && typeof value === 'object' && !Array.isArray(value)
        ? (value as Readonly<Record<string, JsonValue>>)
        : {};
}

@Component({
    selector: '[app-extensions]',
    template: `
        <div class="flex h-full w-full flex-col">
            <div class="my-4 flex items-center justify-between space-x-2 px-4">
                <div class="text-2xl">
                    {{ 'ADMIN.EXTENSIONS_HEADER' | translate }}
                </div>
                <div class="flex items-center space-x-2">
                    <admin-domain-select key="extensions" field_class="h-12" />
                    <button
                        icon
                        default
                        ripple
                        class="text-xl"
                        (click)="editExtension()"
                        [appTooltip]="'ADMIN.EXTENSIONS_ADD' | translate"
                        [attr.aria-label]="'ADMIN.EXTENSIONS_ADD' | translate"
                    >
                        <icon>add</icon>
                    </button>
                </div>
            </div>
            <div
                class="item-center border-info bg-info/10 mx-4 mb-2 flex gap-2 overflow-hidden rounded-sm border"
            >
                <div
                    class="bg-info text-info-content flex h-full min-h-10 items-center p-1 text-2xl"
                >
                    <icon>info</icon>
                </div>
                <div class="mono px-2 py-3 text-xs">
                    {{ 'ADMIN.EXTENSIONS_NOTICE' | translate }}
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
                    [data]="extensions()"
                    [columns]="[
                        {
                            key: 'type',
                            name: 'ADMIN.EXTENSIONS_FIELD_TYPE' | translate,
                            content: type_template,
                            size: '7.5rem',
                        },
                        {
                            key: 'name',
                            name: 'ADMIN.EXTENSIONS_FIELD_TAB' | translate,
                            size: '10rem',
                        },
                        {
                            key: 'url',
                            priority: 2,
                            name: 'ADMIN.EXTENSIONS_FIELD_URL' | translate,
                            content: url_template,
                        },
                        {
                            key: 'conditions',
                            priority: 1,
                            name: 'ADMIN.EXTENSIONS_FIELD_CHECKS' | translate,
                            content: conditions_template,
                            size: '6rem',
                        },
                        {
                            key: 'actions',
                            sticky: 'end',
                            name: 'COMMON.ACTIONS' | translate,
                            hide_name: true,
                            size: '6rem',
                            content: actions_template,
                            sortable: false,
                        },
                    ]"
                    [sortable]="true"
                    [empty_message]="'ADMIN.EXTENSIONS_LIST_EMPTY' | translate"
                />
                <ng-template #type_template let-row="row">
                    <div class="px-4">
                        <span tag>{{ row.type }}</span>
                    </div>
                </ng-template>
                <ng-template #url_template let-row="row">
                    <div class="flex min-w-0 px-4 py-3">
                        <a
                            class="truncate font-mono text-xs underline"
                            [href]="row.url"
                        >
                            {{ row.url }}
                        </a>
                    </div>
                </ng-template>
                <ng-template #conditions_template let-row="row">
                    <div class="px-4 py-3">
                        {{ row.conditions?.length || 0 }}
                    </div>
                </ng-template>
                <ng-template #actions_template let-row="row">
                    <div class="flex items-center gap-1 px-2 py-1">
                        <button
                            icon
                            default
                            ripple
                            [appTooltip]="'ADMIN.EXTENSIONS_EDIT' | translate"
                            [attr.aria-label]="
                                ('ADMIN.EXTENSIONS_EDIT' | translate) +
                                ': ' +
                                row.name
                            "
                            (click)="editExtension(row)"
                        >
                            <icon>edit</icon>
                        </button>
                        <button
                            icon
                            default
                            error
                            ripple
                            [appTooltip]="'ADMIN.EXTENSIONS_REMOVE' | translate"
                            [attr.aria-label]="
                                ('ADMIN.EXTENSIONS_REMOVE' | translate) +
                                ': ' +
                                row.name
                            "
                            (click)="removeExtension(row)"
                        >
                            <icon>delete</icon>
                        </button>
                    </div>
                </ng-template>
            </div>
        </div>
    `,
    styles: [
        `
            :host {
                width: 100%;
                height: 100%;
            }
        `,
    ],
    imports: [
        ProgressBarComponent,
        TooltipDirective,
        AdminDomainSelectComponent,
        IconComponent,
        TranslatePipe,
        SimpleTableComponent,
    ],
})
export class PlaceExtensionsComponent implements OnInit {
    private _dialog = inject(Dialog);
    private _admin_data = inject(AdminDataService);

    public readonly changed = signal(0);
    /** Loading state */
    public readonly loading = signal('');
    /** List of available domains */
    public readonly domain = this._admin_data.selectedDomain('extensions');

    public readonly extensions = computed(() => {
        if (!this.domain()) return [];
        // The domain admin writes this JSON. Its shape is not in the API schema
        const config = (jsonObject(backofficeOf(this.domain()))['extend'] ||
            {}) as unknown as Partial<
            Record<ExtensionSection, AppComponentExtensions>
        >;
        const extensions: BackofficeExtension[] = [];
        for (const type in config) {
            if (!config[type]) {
                continue;
            }
            for (const name in config[type]) {
                if (!config[type][name]) continue;
                extensions.push({
                    ...config[type][name],
                    name,
                    type,
                });
            }
        }
        extensions.sort(
            (a, b) =>
                a.type.localeCompare(b.type) || a.name.localeCompare(b.name),
        );
        return extensions;
    });

    public async ngOnInit() {
        this.loading.set('Loading domains...');
        await this._admin_data.selectDefaultDomain('extensions');
        this.loading.set('');
    }

    public editExtension(item?: BackofficeExtension) {
        const ref = this._dialog.open(ExtensionModalComponent, {
            data: { item: item ? JSON.parse(JSON.stringify(item)) : undefined },
        });
        waitForEvent(
            ref.componentInstance.event,
            (__: DialogEvent) => __.reason === 'done',
        ).then(async (event) => {
            ref.componentInstance.loading.set('Saving backoffice extension...');
            let ext_list = this.extensions() || [];
            ext_list = ext_list.filter((i) => !isSameExtension(i, item));
            ext_list.push(event.metadata as BackofficeExtension);
            try {
                await this.updateDomain(ext_list);
            } catch (err) {
                ref.componentInstance.loading.set('');
                return notifyError(
                    `Error saving extension: ${await readError(err)}`,
                );
            }
            ref.componentInstance.loading.set('');
            ref.close();
        });
    }

    public async removeExtension(item: BackofficeExtension) {
        await confirmAndRun(
            this._dialog,
            {
                title: 'Remove extension',
                content: `Are you sure you want to remove the extension "${escapeHtml(item.name)}" from ${escapeHtml(item.type)}?`,
                icon: { content: 'delete' },
            },
            {
                loading: 'Removing extension...',
                action: () =>
                    this.updateDomain(
                        this.extensions().filter(
                            (i) => !isSameExtension(i, item),
                        ),
                    ),
                error: (reason) => `Error removing extension: ${reason}`,
            },
        );
    }

    public async updateDomain(extension_list: BackofficeExtension[]) {
        const selected = this.domain();
        if (!selected) return;
        // Change the saved domain, not the copy in the list. The list can be
        // older than a change made on another page.
        const domain = await domains
            .show({ id: selected.id })
            .then(orThrow)
            .then(asDomain);
        const extensions: Partial<
            Record<ExtensionSection, AppComponentExtensions>
        > = {};
        for (const { type, name, ...data } of extension_list) {
            extensions[type] = { ...extensions[type], [name]: data };
        }
        const updated = {
            ...domain,
            config: {
                ...domain.config,
                backoffice: {
                    ...jsonObject(backofficeOf(domain)),
                    extend: extensions,
                },
            },
        };
        const new_domain = await domains
            .update({
                id: domain.id,
                ...domainUpdateScope(),
                body: toBody(Domain, updated),
            })
            .then(orThrow)
            .then(asDomain);
        this._admin_data.replaceDomain(new_domain);
    }
}
