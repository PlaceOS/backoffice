import {
    Component,
    ElementRef,
    OnInit,
    effect,
    inject,
    viewChild,
} from '@angular/core';
import { copyText } from '../../common/clipboard';
import { i18n } from '../../common/locale.service';
import { IconComponent } from '../../ui/icon.component';
import { SimpleTableComponent } from '../../ui/simple-table.component';
import { TranslatePipe } from '../../ui/translate.pipe';
import { APIKeyService } from './api-keys.service';

import { ProgressBarComponent } from '../../ui/controls/progress-bar.component';
import { TooltipDirective } from '../../ui/controls/tooltip.directive';
import { RelativeTimeComponent } from '../../ui/relative-time.component';
import { AdminDomainSelectComponent } from '../admin-domain-select.component';
@Component({
    selector: 'admin-api-keys',
    template: `
        <div class="flex h-full w-full flex-col">
            <div class="my-4 flex items-center justify-between space-x-2 px-4">
                <h2
                    #heading
                    tabindex="-1"
                    class="text-2xl outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid"
                >
                    {{ 'ADMIN.APP_KEYS_HEADER' | translate }}
                </h2>
                <div class="flex items-center space-x-2">
                    <admin-domain-select key="api-keys" field_class="h-12" />
                    <button
                        icon
                        default
                        ripple
                        class="text-xl"
                        [disabled]="domain() === null"
                        (click)="newKey()"
                        [appTooltip]="'ADMIN.APP_KEYS_ADD' | translate"
                    >
                        <icon>add</icon>
                    </button>
                    <button
                        icon
                        default
                        ripple
                        class="text-xl"
                        [disabled]="domain() === null || loading() === true"
                        (click)="quickCreateKey()"
                        [appTooltip]="'ADMIN.APP_KEYS_QUICK_CREATE' | translate"
                    >
                        <icon>more_time</icon>
                    </button>
                </div>
            </div>
            @if (last_key()) {
                <div
                    class="mx-4 mb-4 flex w-[calc(100%-2rem)] items-start space-x-2"
                >
                    <div
                        class="border-base-300 flex w-full flex-col rounded-sm border shadow-sm"
                    >
                        <div
                            class="border-base-300 bg-base-200 flex w-full items-center space-x-2 rounded-sm border-b"
                        >
                            <h3 class="px-4 py-2 text-lg font-medium">
                                {{ 'ADMIN.APP_KEYS_LAST_DETAILS' | translate }}
                            </h3>
                            <div
                                class="mono bg-base-100 rounded-sm px-2 py-1 text-xs opacity-60"
                            >
                                {{ last_key()?.name || 'Unnamed API Key' }}
                            </div>
                        </div>
                        <button
                            ripple
                            class="mono rounded px-4 py-3 wrap-break-word opacity-60 select-all"
                            (click)="copyKey()"
                        >
                            {{ last_key()?.x_api_key }}
                        </button>
                    </div>
                </div>
            }
            <div class="h-1/2 w-full flex-1 overflow-auto px-4">
                <app-progress-bar
                    mode="indeterminate"
                    class="w-full"
                    [class.invisible]="loading() !== true"
                />
                @if (load_error()) {
                    <div
                        role="alert"
                        class="flex flex-col items-center space-y-4 p-8 text-center"
                    >
                        <icon class="text-error text-4xl">error</icon>
                        <p>
                            {{
                                'ADMIN.APP_KEYS_LOAD_ERROR'
                                    | translate: { error: load_error() }
                            }}
                        </p>
                        <button
                            #retry
                            btn
                            ripple
                            [attr.aria-disabled]="loading() || null"
                            [attr.aria-busy]="loading() || null"
                            (click)="reload()"
                        >
                            {{ 'COMMON.RETRY' | translate }}
                        </button>
                    </div>
                } @else {
                    <simple-table
                        class="block text-sm"
                        [data]="key_list"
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
                                key: 'scopes',
                                priority: 2,
                                name: 'ADMIN.APP_KEYS_FIELD_SCOPES' | translate,
                                content: scopes_template,
                            },
                            {
                                key: 'permissions',
                                priority: 4,
                                name:
                                    'ADMIN.APP_KEYS_FIELD_PERMISSIONS'
                                    | translate,
                                content: access_template,
                                size: '6rem',
                            },
                            {
                                key: 'created_at',
                                priority: 5,
                                name: 'COMMON.CREATED_AT' | translate,
                                content: data_from_template,
                                size: '8rem',
                            },
                            {
                                key: 'expires_at',
                                priority: 1,
                                name:
                                    'ADMIN.APP_KEYS_FIELD_EXPIRES_AT'
                                    | translate,
                                content: expires_template,
                                size: '9rem',
                            },
                            {
                                key: 'actions',
                                sticky: 'end',
                                name: 'COMMON.ACTIONS' | translate,
                                hide_name: true,
                                content: actions_template,
                                size: '6rem',
                                sortable: false,
                            },
                        ]"
                        [sortable]="true"
                        [empty_message]="
                            'ADMIN.APP_KEYS_LIST_EMPTY' | translate
                        "
                    />
                }
                <div class="h-12 w-full"></div>
            </div>
        </div>
        <ng-template #scopes_template let-data="data">
            <div class="flex flex-wrap gap-1 px-4 py-2">
                @for (scope of data; track scope) {
                    <span tag>{{ scope }}</span>
                }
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
        <ng-template #access_template let-data="data">
            <div class="px-4 py-3">
                @if (data) {
                    <span tag>{{ data }}</span>
                } @else {
                    <span class="text-xs opacity-60">{{
                        'ADMIN.APP_KEYS_PERMISSIONS_EMPTY' | translate
                    }}</span>
                }
            </div>
        </ng-template>
        <ng-template #data_from_template let-data="data">
            <div class="px-4 py-3">
                <app-relative-time [time]="+data * 1000" />
            </div>
        </ng-template>
        <ng-template #expires_template let-data="data">
            @if (data && isExpired(data)) {
                <span class="ml-4" status-pill="error">
                    {{ 'ADMIN.APP_KEYS_EXPIRED' | translate }}
                </span>
            } @else {
                <div class="px-4 py-3">
                    @if (data) {
                        <app-relative-time [time]="+data * 1000" />
                    } @else {
                        <span class="opacity-60">{{
                            'ADMIN.APP_KEYS_TTL_NONE' | translate
                        }}</span>
                    }
                </div>
            }
        </ng-template>
        <ng-template #actions_template let-row="row">
            <div class="mx-auto flex items-center gap-1 px-2 py-1">
                <button
                    icon
                    default
                    ripple
                    [appTooltip]="'COMMON.EDIT' | translate"
                    [attr.aria-label]="
                        ('COMMON.EDIT' | translate) + ': ' + row.name
                    "
                    (click)="editKey(row)"
                >
                    <icon>edit</icon>
                </button>
                <button
                    icon
                    default
                    error
                    ripple
                    [appTooltip]="'ADMIN.APP_KEYS_REMOVE' | translate"
                    [attr.aria-label]="
                        ('ADMIN.APP_KEYS_REMOVE' | translate) + ': ' + row.name
                    "
                    (click)="deleteKey(row)"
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
        TranslatePipe,
        IconComponent,
        SimpleTableComponent,
    ],
})
export class AdminAPIKeysComponent implements OnInit {
    private _service = inject(APIKeyService);

    public readonly domain = this._service.active_domain;
    public readonly key_list = this._service.available_keys;
    public readonly last_key = this._service.last_key;

    public readonly loading = this._service.loading;
    public readonly load_error = this._service.load_error;

    public readonly newKey = () => this._service.newKey();
    public readonly quickCreateKey = () => this._service.quickCreateKey();
    public readonly editKey = (k) => this._service.editKey(k);
    public readonly deleteKey = (k) => this._service.removeKey(k);
    private readonly _heading =
        viewChild.required<ElementRef<HTMLElement>>('heading');
    private readonly _retry = viewChild<ElementRef<HTMLElement>>('retry');

    /** Load the list again. Retry stays while it loads, so it keeps focus */
    public reload() {
        if (!this.loading()) this._service.reloadKeys();
    }

    constructor() {
        // A retry that loads the list removes Retry, so move its focus to
        // the heading. This runs before the view removes Retry.
        effect(() => {
            const retry = this._retry()?.nativeElement;
            if (this.loading() || this.load_error() || !retry) return;
            if (document.activeElement === retry) {
                this._heading().nativeElement.focus();
            }
        });
    }

    public async ngOnInit() {
        await this._service.selectDefaultDomain();
    }

    /** Whether the given `expires_at` epoch (seconds) is in the past */
    public isExpired(expires_at: number): boolean {
        return !!expires_at && +expires_at * 1000 < Date.now();
    }

    public async copyKey() {
        const key = this.last_key();
        if (!key?.x_api_key) return;
        await copyText(key.x_api_key, i18n('ADMIN.APP_KEYS_COPIED'));
    }
}
