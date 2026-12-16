import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { escapeHtml } from '../../common/general';
import { reportLoadError } from '../../common/load-error';
import { i18n } from '../../common/locale.service';
import { confirmAndRun } from '../../overlays/confirm-modal.component';
import { IconComponent } from '../../ui/icon.component';
import { SimpleTableComponent } from '../../ui/simple-table.component';
import { TranslatePipe } from '../../ui/translate.pipe';
import { AdminDataService } from '../admin-data.service';
import { StorageProviderModalComponent } from './storage-provider-modal.component';
import { PlaceStorage, queryStorage, removeStorage } from './storage.fn';

import { Dialog } from '@angular/cdk/dialog';
import { ProgressBarComponent } from '../../ui/controls/progress-bar.component';
import { TooltipDirective } from '../../ui/controls/tooltip.directive';
import { RelativeTimeComponent } from '../../ui/relative-time.component';
import { AdminDomainSelectComponent } from '../admin-domain-select.component';
@Component({
    selector: 'app-storage',
    template: `
        <div class="flex h-full w-full flex-col">
            <div class="my-4 flex flex-wrap items-center justify-between gap-2 px-4">
                <h2 class="page-heading">
                    {{ 'ADMIN.STORAGE_HEADER' | translate }}
                </h2>
                <div class="flex items-center space-x-2">
                    <admin-domain-select
                        key="storage"
                        all
                        field_class="h-12"
                        (changed)="loadStorage()"
                    />
                    <button
                        icon
                        default
                        ripple
                        class="text-xl"
                        (click)="edit()"
                        [appTooltip]="'ADMIN.STORAGE_ADD' | translate"
                        [attr.aria-label]="'ADMIN.STORAGE_ADD' | translate"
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
                    [data]="storage_list()"
                    [columns]="[
                        {
                            key: 'name',
                            sticky: 'start',
                            name: 'DOMAINS.SINGULAR' | translate,
                            content: name_template,
                        },
                        {
                            key: 'storage_type',
                            name: 'ADMIN.STORAGE_FIELD_TYPE' | translate,
                            content: type_template,
                            size: '6rem',
                        },
                        {
                            key: 'region',
                            priority: 2,
                            name: 'ADMIN.STORAGE_FIELD_REGION' | translate,
                            content: code_template,
                        },
                        {
                            key: 'updated_at',
                            priority: 3,
                            name: 'COMMON.UPDATED_AT' | translate,
                            content: date_from_template,
                            size: '10rem',
                        },
                        {
                            key: 'is_default',
                            priority: 1,
                            name: 'ADMIN.STORAGE_FIELD_DEFAULT' | translate,
                            content: bool_template,
                            size: '5.5rem',
                        },
                        {
                            key: 'actions',
                            sticky: 'end',
                            name: 'COMMON.ACTIONS' | translate,
                            hide_name: true,
                            content: actions_template,
                            size: '6.5rem',
                            sortable: false,
                        },
                    ]"
                    [sortable]="true"
                    [empty_message]="
                        'ADMIN.STORAGE_LIST_EMPTY'
                            | translate
                                : {
                                      item: domain() ? 'selected' : 'any',
                                  }
                    "
                />
            </div>
        </div>
        <ng-template #name_template let-row="row">
            <div class="flex flex-col px-4 py-2">
                <div class="font-medium">
                    {{ row.domain?.name || row.authority_id }}
                </div>
                @if (!row.domain?.name && !row.authority_id) {
                    <span class="opacity-60">Any Domain</span>
                }
                <div class="font-mono text-xs opacity-60">
                    {{ row.authority_id }}
                </div>
            </div>
        </ng-template>
        <ng-template #type_template let-data="data">
            <div class="px-4">
                <span tag>{{ data }}</span>
            </div>
        </ng-template>
        <ng-template #code_template let-data="data">
            <div class="px-4 py-3 font-mono text-xs">{{ data }}</div>
        </ng-template>
        <ng-template #date_from_template let-data="data">
            <div class="px-4 py-3">
                <app-relative-time [time]="+data * 1000" />
            </div>
        </ng-template>
        <ng-template #bool_template let-data="data">
            <span class="ml-4" [attr.status-pill]="data ? 'success' : ''">
                {{ (data ? 'COMMON.TRUE' : 'COMMON.FALSE') | translate }}
            </span>
        </ng-template>
        <ng-template #actions_template let-row="row">
            <div class="mx-auto flex items-center gap-1 px-2 py-1">
                <button
                    icon
                    default
                    ripple
                    [appTooltip]="'ADMIN.STORAGE_EDIT' | translate"
                    [attr.aria-label]="
                        ('ADMIN.STORAGE_EDIT' | translate) +
                        ': ' +
                        (row.domain?.name || row.authority_id)
                    "
                    (click)="edit(row)"
                >
                    <icon>edit</icon>
                </button>
                <button
                    icon
                    default
                    error
                    ripple
                    [appTooltip]="'ADMIN.STORAGE_REMOVE' | translate"
                    [attr.aria-label]="
                        ('ADMIN.STORAGE_REMOVE' | translate) +
                        ': ' +
                        (row.domain?.name || row.authority_id)
                    "
                    (click)="remove(row)"
                >
                    <icon>delete</icon>
                </button>
            </div>
        </ng-template>
    `,
    styles: [``],
    imports: [
        RelativeTimeComponent,
        ProgressBarComponent,
        TooltipDirective,
        AdminDomainSelectComponent,
        IconComponent,
        TranslatePipe,
        SimpleTableComponent,
    ],
})
export class StorageComponent implements OnInit {
    private _dialog = inject(Dialog);
    private _admin_data = inject(AdminDataService);

    public readonly loading = signal('');
    public readonly store_list = signal<readonly PlaceStorage[]>([]);
    public readonly domain_list = this._admin_data.domain_list;
    public readonly domain = this._admin_data.selectedDomain('storage');

    public readonly storage_list = computed(() => {
        const stores = this.store_list();
        return stores.map((store) => ({
            ...store,
            domain: this.domain_list().find((d) => d.id === store.authority_id),
        }));
    });

    public async ngOnInit() {
        this.loading.set('Loading domains...');
        await this._admin_data.loadDomains();
        this.loadStorage();
        this.loading.set('');
    }

    public edit(item?: PlaceStorage) {
        const ref = this._dialog.open(StorageProviderModalComponent, {
            data: { item, domain: this.domain()?.id },
        });
        ref.closed.subscribe(() => this.loadStorage());
    }

    public async remove(item: PlaceStorage) {
        const removed = await confirmAndRun(
            this._dialog,
            {
                title: i18n('ADMIN.STORAGE_REMOVE_TITLE'),
                content: i18n('ADMIN.STORAGE_REMOVE_MSG', {
                    type: escapeHtml(item.storage_type),
                    name: escapeHtml(item.bucket_name),
                }),
                icon: { content: 'delete_forever' },
            },
            {
                loading: i18n('ADMIN.STORAGE_REMOVE_LOADING'),
                action: () => removeStorage(item.id),
                error: (reason) =>
                    `Failed to remove storage provider. Error: ${reason}`,
            },
        );
        if (removed) this.loadStorage();
    }

    public async loadStorage() {
        this.loading.set('Loading storage...');
        const { data } = await queryStorage({
            auth_id: this.domain()?.id,
        }).catch(reportLoadError({ data: [] as readonly PlaceStorage[] }));
        this.store_list.set(data);
        this.loading.set('');
    }
}
