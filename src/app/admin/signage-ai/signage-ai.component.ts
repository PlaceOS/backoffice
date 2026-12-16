import { Dialog } from '@angular/cdk/dialog';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { escapeHtml } from '../../common/general';
import { i18n } from '../../common/locale.service';
import { notifyError, notifySuccess } from '../../common/notifications';
import {
    confirmAndRun,
    openConfirmModal,
} from '../../overlays/confirm-modal.component';
import { ProgressBarComponent } from '../../ui/controls/progress-bar.component';
import { TooltipDirective } from '../../ui/controls/tooltip.directive';
import { IconComponent } from '../../ui/icon.component';
import { RelativeTimeComponent } from '../../ui/relative-time.component';
import { SimpleTableComponent } from '../../ui/simple-table.component';
import { TranslatePipe } from '../../ui/translate.pipe';
import { AdminDataService } from '../admin-data.service';
import { SignageAIProviderModalComponent } from './signage-ai-provider-modal.component';
import {
    querySignageAIProviders,
    removeSignageAIProvider,
    SignageAIProvider,
    signageAIUsage,
    SignageAIUsageRow,
    testSignageAIProvider,
} from './signage-ai.fn';

@Component({
    selector: 'app-signage-ai',
    template: `
        <div class="flex h-full w-full flex-col">
            <div class="my-4 flex flex-wrap items-center justify-between gap-2 px-4">
                <div>
                    <h2 class="page-heading">
                        {{ 'ADMIN.AI_PROVIDERS_HEADER' | translate }}
                    </h2>
                    <p class="text-sm opacity-60">
                        {{ 'ADMIN.AI_PROVIDERS_SCOPE' | translate }}
                    </p>
                </div>
                <div class="flex items-center space-x-2">
                    <button
                        icon
                        default
                        ripple
                        class="text-xl"
                        (click)="edit()"
                        [appTooltip]="'ADMIN.AI_PROVIDER_ADD' | translate"
                        [attr.aria-label]="'ADMIN.AI_PROVIDER_ADD' | translate"
                    >
                        <icon>add</icon>
                    </button>
                </div>
            </div>
            <div class="w-full flex-1 overflow-auto px-4">
                <app-progress-bar
                    mode="indeterminate"
                    class="w-full"
                    [class.invisible]="!loading()"
                />
                @if (provider_error()) {
                    <div
                        class="text-error/60 bg-base-200 w-full rounded-lg p-8 text-center"
                    >
                        {{ provider_error() }}
                    </div>
                }
                <div class="-mx-4 overflow-x-auto px-4">
                    <simple-table
                        class="block text-sm"
                        [class.hidden]="provider_error()"
                        [data]="provider_list()"
                        [columns]="[
                            {
                                key: 'name',
                                sticky: 'start',
                                name: 'ADMIN.AI_PROVIDER_NAME' | translate,
                                content: name_template,
                            },
                            {
                                key: 'provider',
                                priority: 3,
                                name: 'ADMIN.AI_PROVIDER_VENDOR' | translate,
                                content: vendor_template,
                                size: '10rem',
                            },
                            {
                                key: 'default_model',
                                priority: 2,
                                name: 'ADMIN.AI_PROVIDER_MODEL' | translate,
                                content: code_template,
                            },
                            {
                                key: 'updated_at',
                                priority: 1,
                                name: 'COMMON.UPDATED_AT' | translate,
                                content: date_from_template,
                                size: '10rem',
                            },
                            {
                                key: 'enabled',
                                name: 'ADMIN.AI_PROVIDER_ENABLED' | translate,
                                content: bool_template,
                                size: '5.5rem',
                            },
                            {
                                key: 'is_default',
                                priority: 4,
                                name:
                                    'ADMIN.AI_PROVIDER_IS_DEFAULT' | translate,
                                content: bool_template,
                                size: '5.5rem',
                            },
                            {
                                key: 'actions',
                                sticky: 'end',
                                name: 'COMMON.ACTIONS' | translate,
                                hide_name: true,
                                content: actions_template,
                                size: '9rem',
                                sortable: false,
                            },
                        ]"
                        [sortable]="true"
                        [empty_message]="'ADMIN.AI_PROVIDERS_EMPTY' | translate"
                    />
                </div>

                <div class="mt-8 mb-2 text-xl">
                    {{ 'ADMIN.AI_USAGE_HEADER' | translate }}
                </div>
                <p class="mb-2 text-sm opacity-60">
                    {{ 'ADMIN.AI_USAGE_HINT' | translate }}
                </p>
                @if (usage_error()) {
                    <div
                        class="text-error/60 bg-base-200 w-full rounded-lg p-8 text-center"
                    >
                        {{ usage_error() }}
                    </div>
                }
                <div class="-mx-4 mb-8 overflow-x-auto px-4">
                    <simple-table
                        class="block text-sm"
                        [class.hidden]="usage_error()"
                        [data]="usage()"
                        [columns]="[
                            {
                                key: 'provider',
                                name: 'ADMIN.AI_PROVIDER_VENDOR' | translate,
                                content: vendor_template,
                            },
                            {
                                key: 'model',
                                name: 'ADMIN.AI_PROVIDER_MODEL' | translate,
                                content: code_template,
                            },
                            {
                                key: 'jobs',
                                align: 'end',
                                name: 'ADMIN.AI_USAGE_JOBS' | translate,
                                content: plain_template,
                            },
                            {
                                key: 'candidates',
                                priority: 1,
                                align: 'end',
                                name: 'ADMIN.AI_USAGE_ASKED' | translate,
                                content: plain_template,
                            },
                            {
                                key: 'images_produced',
                                align: 'end',
                                name: 'ADMIN.AI_USAGE_MADE' | translate,
                                content: plain_template,
                            },
                        ]"
                        [empty_message]="'ADMIN.AI_USAGE_EMPTY' | translate"
                    />
                </div>
            </div>
        </div>
        <ng-template #name_template let-row="row">
            <div class="flex flex-col px-4 py-2">
                <div class="font-medium">{{ row.name }}</div>
                <div class="text-xs opacity-60">
                    {{ row.domain?.name || row.authority_id || 'Any domain' }}
                </div>
            </div>
        </ng-template>
        <ng-template #vendor_template let-data="data">
            <div class="px-4">
                <span tag>{{ data }}</span>
            </div>
        </ng-template>
        <ng-template #code_template let-data="data">
            <div class="px-4 py-3 font-mono text-xs">{{ data }}</div>
        </ng-template>
        <ng-template #plain_template let-data="data">
            <div class="px-4 py-3">{{ data }}</div>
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
                    [disabled]="!!testing()"
                    [appTooltip]="'ADMIN.AI_PROVIDER_TEST' | translate"
                    [attr.aria-label]="
                        ('ADMIN.AI_PROVIDER_TEST' | translate) + ': ' + row.name
                    "
                    (click)="test(row)"
                >
                    <icon>bolt</icon>
                </button>
                <button
                    icon
                    default
                    ripple
                    [appTooltip]="'ADMIN.AI_PROVIDER_EDIT' | translate"
                    [attr.aria-label]="
                        ('ADMIN.AI_PROVIDER_EDIT' | translate) + ': ' + row.name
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
                    [appTooltip]="'ADMIN.AI_PROVIDER_REMOVE' | translate"
                    [attr.aria-label]="
                        ('ADMIN.AI_PROVIDER_REMOVE' | translate) +
                        ': ' +
                        row.name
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
        IconComponent,
        TranslatePipe,
        SimpleTableComponent,
    ],
})
export class SignageAIComponent implements OnInit {
    private _dialog = inject(Dialog);
    private _admin_data = inject(AdminDataService);

    public readonly loading = signal('');
    public readonly providers = signal<SignageAIProvider[]>([]);
    public readonly usage = signal<SignageAIUsageRow[]>([]);
    public readonly provider_error = signal('');
    public readonly usage_error = signal('');
    public readonly domain_list = this._admin_data.domain_list;

    public readonly provider_list = computed(() =>
        this.providers().map((provider) => ({
            ...provider,
            domain: this.domain_list().find(
                (d) => d.id === provider.authority_id,
            ),
        })),
    );

    public async ngOnInit() {
        this.loading.set(i18n('ADMIN.AI_PROVIDERS_LOADING'));
        await this._admin_data.loadDomains();
        await this.load();
        this.loading.set('');
    }

    public edit(item?: SignageAIProvider) {
        const ref = this._dialog.open(SignageAIProviderModalComponent, {
            data: { item },
        });
        ref.closed.subscribe(() => this.load());
    }

    public readonly testing = signal('');

    public async test(item: SignageAIProvider) {
        if (this.testing()) return;
        const resp = await openConfirmModal(
            {
                title: i18n('ADMIN.AI_PROVIDER_TEST_TITLE'),
                content: i18n('ADMIN.AI_PROVIDER_TEST_MSG', {
                    name: escapeHtml(item.name),
                }),
                icon: { content: 'bolt' },
            },
            this._dialog,
        );
        if (resp.reason !== 'done') return;
        resp.close();

        this.testing.set(item.id);
        this.loading.set(i18n('ADMIN.AI_PROVIDER_TESTING'));
        const result = await testSignageAIProvider(item.id).catch(() => null);
        this.loading.set('');
        this.testing.set('');
        if (result?.ok) {
            notifySuccess(
                i18n('ADMIN.AI_PROVIDER_TEST_OK', {
                    ms: `${result.latency_ms}`,
                }),
            );
        } else {
            notifyError(result?.error || i18n('ADMIN.AI_PROVIDER_TEST_FAILED'));
        }
    }

    public async remove(item: SignageAIProvider) {
        const removed = await confirmAndRun(
            this._dialog,
            {
                title: i18n('ADMIN.AI_PROVIDER_REMOVE_TITLE'),
                content: i18n('ADMIN.AI_PROVIDER_REMOVE_MSG', {
                    name: escapeHtml(item.name),
                }),
                icon: { content: 'delete_forever' },
            },
            {
                loading: i18n('ADMIN.AI_PROVIDER_REMOVING'),
                action: () => removeSignageAIProvider(item.id),
                error: (reason) =>
                    `${i18n('ADMIN.AI_PROVIDER_REMOVE_FAILED')}: ${reason}`,
            },
        );
        if (removed) this.load();
    }

    public async load() {
        this.loading.set(i18n('ADMIN.AI_PROVIDERS_LOADING'));
        this.provider_error.set('');
        this.usage_error.set('');

        const [provider_result, usage_result] = await Promise.allSettled([
            querySignageAIProviders(),
            signageAIUsage(),
        ]);
        if (provider_result.status === 'fulfilled') {
            this.providers.set(provider_result.value);
        } else {
            this.provider_error.set(i18n('ADMIN.AI_PROVIDERS_LOAD_FAILED'));
        }
        if (usage_result.status === 'fulfilled') {
            this.usage.set(usage_result.value);
        } else {
            this.usage_error.set(i18n('ADMIN.AI_USAGE_LOAD_FAILED'));
        }
        this.loading.set('');
    }
}
