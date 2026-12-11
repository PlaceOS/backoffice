import {
    Component,
    effect,
    ElementRef,
    inject,
    OnInit,
    viewChild,
} from '@angular/core';
import { copyText } from '../../common/clipboard';
import { i18n } from '../../common/locale.service';
import { tenancyEnforced } from '../../common/organisation-access';
import { ProgressBarComponent } from '../../ui/controls/progress-bar.component';
import { TooltipDirective } from '../../ui/controls/tooltip.directive';
import { IconComponent } from '../../ui/icon.component';
import { RelativeTimeComponent } from '../../ui/relative-time.component';
import { SimpleTableComponent } from '../../ui/simple-table.component';
import { TranslatePipe } from '../../ui/translate.pipe';
import { AdminDomainSelectComponent } from '../admin-domain-select.component';
import { DeviceProxiesService } from './device-proxies.service';
import {
    AUTH_TYPES,
    type DeviceProxy,
    proxyPathTemplate,
} from './device-proxy.utilities';

@Component({
    selector: 'admin-device-proxies',
    template: `
        <div class="flex h-full w-full flex-col">
            <div
                class="my-4 flex flex-wrap items-center justify-between gap-2 px-4"
            >
                <h2
                    #heading
                    tabindex="-1"
                    class="text-2xl outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid"
                >
                    {{ 'ADMIN.DEVICE_PROXIES_HEADER' | translate }}
                </h2>
                <div class="flex items-center space-x-2">
                    <span id="device-proxies-domain" class="sr-only">{{
                        'ADMIN.DEVICE_PROXIES_DOMAIN' | translate
                    }}</span>
                    <admin-domain-select
                        key="device-proxies"
                        field_class="h-12"
                        labelled_by="device-proxies-domain"
                        [options]="domain_options()"
                    />
                    <button
                        icon
                        default
                        ripple
                        class="text-xl"
                        [disabled]="!domain()"
                        (click)="newProxy()"
                        [appTooltip]="'ADMIN.DEVICE_PROXIES_ADD' | translate"
                        [attr.aria-label]="
                            'ADMIN.DEVICE_PROXIES_ADD' | translate
                        "
                    >
                        <icon>add</icon>
                    </button>
                </div>
            </div>
            <div class="mx-4 mb-2 space-y-1 text-sm opacity-70">
                <p>{{ 'ADMIN.DEVICE_PROXIES_INTRO' | translate }}</p>
                @if (!enforced()) {
                    <p>{{ 'ADMIN.DEVICE_PROXIES_LOGIN_DOMAIN' | translate }}</p>
                } @else if (domain() && !can_test()) {
                    <p>
                        {{
                            'ADMIN.DEVICE_PROXIES_OTHER_DOMAIN'
                                | translate: { domain: domain().name }
                        }}
                    </p>
                }
            </div>
            <div class="h-1/2 w-full flex-1 overflow-auto px-4">
                <app-progress-bar
                    mode="indeterminate"
                    class="w-full"
                    [class.invisible]="!loading()"
                />
                @if (load_error()) {
                    <div
                        role="alert"
                        class="flex flex-col items-center space-y-4 p-8 text-center"
                    >
                        <icon class="text-error text-4xl">error</icon>
                        <p>
                            {{
                                'ADMIN.DEVICE_PROXIES_LOAD_ERROR'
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
                        [data]="proxies"
                        [columns]="[
                            {
                                key: 'name',
                                sticky: 'start',
                                name: 'COMMON.FIELD_NAME' | translate,
                                content: name_template,
                            },
                            {
                                key: 'auth_type',
                                priority: 2,
                                name:
                                    'ADMIN.DEVICE_PROXIES_FIELD_AUTH'
                                    | translate,
                                content: auth_template,
                                size: '9rem',
                            },
                            {
                                key: 'secret_keys',
                                priority: 3,
                                name:
                                    'ADMIN.DEVICE_PROXIES_SECRETS' | translate,
                                content: secrets_template,
                                sortable: false,
                            },
                            {
                                key: 'script',
                                priority: 4,
                                name: 'ADMIN.DEVICE_PROXIES_SCRIPT' | translate,
                                content: script_template,
                                size: '6rem',
                                sortable: false,
                            },
                            {
                                key: 'verify_tls',
                                priority: 5,
                                name:
                                    'ADMIN.DEVICE_PROXIES_FIELD_TLS'
                                    | translate,
                                content: tls_template,
                                size: '6rem',
                            },
                            {
                                key: 'updated_at',
                                priority: 6,
                                name: 'COMMON.UPDATED_AT' | translate,
                                content: time_template,
                                size: '8rem',
                            },
                            {
                                key: 'actions',
                                sticky: 'end',
                                name: 'COMMON.ACTIONS' | translate,
                                hide_name: true,
                                content: actions_template,
                                size: '10rem',
                                sortable: false,
                            },
                        ]"
                        [sortable]="true"
                        [empty_message]="
                            'ADMIN.DEVICE_PROXIES_EMPTY' | translate
                        "
                    />
                }
                <div class="h-12 w-full"></div>
            </div>
        </div>
        <ng-template #name_template let-row="row">
            <div class="flex flex-col px-4 py-2">
                <span>{{ row.name }}</span>
                <code class="text-xs opacity-60">{{ row.slug }}</code>
                @if (row.description) {
                    <span class="text-xs opacity-60">{{
                        row.description
                    }}</span>
                }
            </div>
        </ng-template>
        <ng-template #auth_template let-data="data">
            <div class="px-4 py-3">{{ authName(data) | translate }}</div>
        </ng-template>
        <ng-template #secrets_template let-data="data">
            <div class="flex flex-wrap gap-1 px-4 py-2">
                @for (key of data; track key) {
                    <span tag class="mono">{{ key }}</span>
                } @empty {
                    <span class="text-xs opacity-60">{{
                        'ADMIN.DEVICE_PROXIES_SECRETS_NONE' | translate
                    }}</span>
                }
            </div>
        </ng-template>
        <ng-template #script_template let-data="data">
            <div class="px-4 py-3">
                @if (data) {
                    <icon
                        [appTooltip]="
                            'ADMIN.DEVICE_PROXIES_HAS_SCRIPT' | translate
                        "
                        [attr.aria-label]="
                            'ADMIN.DEVICE_PROXIES_HAS_SCRIPT' | translate
                        "
                        >code</icon
                    >
                } @else {
                    <span class="opacity-60">—</span>
                }
            </div>
        </ng-template>
        <ng-template #tls_template let-data="data">
            <div class="px-4 py-3">
                @if (data) {
                    <icon class="text-success">verified_user</icon>
                    <span class="sr-only">{{
                        'ADMIN.DEVICE_PROXIES_TLS_ON' | translate
                    }}</span>
                } @else {
                    <icon
                        class="text-warning"
                        [appTooltip]="
                            'ADMIN.DEVICE_PROXIES_TLS_OFF' | translate
                        "
                        >warning</icon
                    >
                    <span class="sr-only">{{
                        'ADMIN.DEVICE_PROXIES_TLS_OFF' | translate
                    }}</span>
                }
            </div>
        </ng-template>
        <ng-template #time_template let-data="data">
            <div class="px-4 py-3">
                @if (data) {
                    <app-relative-time [time]="+data * 1000" />
                }
            </div>
        </ng-template>
        <ng-template #actions_template let-row="row">
            <div class="mx-auto flex items-center gap-1 px-2 py-1">
                <button
                    icon
                    default
                    ripple
                    [disabled]="!can_test()"
                    [appTooltip]="
                        (can_test()
                            ? 'ADMIN.DEVICE_PROXIES_TEST'
                            : 'ADMIN.DEVICE_PROXIES_TEST_UNAVAILABLE'
                        ) | translate
                    "
                    [attr.aria-label]="
                        ('ADMIN.DEVICE_PROXIES_TEST' | translate) +
                        ': ' +
                        row.name
                    "
                    (click)="testProxy(row)"
                >
                    <icon>science</icon>
                </button>
                <button
                    icon
                    default
                    ripple
                    [appTooltip]="'ADMIN.DEVICE_PROXIES_COPY_URL' | translate"
                    [attr.aria-label]="
                        ('ADMIN.DEVICE_PROXIES_COPY_URL' | translate) +
                        ': ' +
                        row.name
                    "
                    (click)="copyUrl(row)"
                >
                    <icon>link</icon>
                </button>
                <button
                    icon
                    default
                    ripple
                    [appTooltip]="'COMMON.EDIT' | translate"
                    [attr.aria-label]="
                        ('COMMON.EDIT' | translate) + ': ' + row.name
                    "
                    (click)="editProxy(row)"
                >
                    <icon>edit</icon>
                </button>
                <button
                    icon
                    default
                    error
                    ripple
                    [appTooltip]="'ADMIN.DEVICE_PROXIES_REMOVE' | translate"
                    [attr.aria-label]="
                        ('ADMIN.DEVICE_PROXIES_REMOVE' | translate) +
                        ': ' +
                        row.name
                    "
                    (click)="removeProxy(row)"
                >
                    <icon>delete</icon>
                </button>
            </div>
        </ng-template>
    `,
    imports: [
        AdminDomainSelectComponent,
        IconComponent,
        ProgressBarComponent,
        RelativeTimeComponent,
        SimpleTableComponent,
        TooltipDirective,
        TranslatePipe,
    ],
})
export class AdminDeviceProxiesComponent implements OnInit {
    private _service = inject(DeviceProxiesService);

    public readonly domain = this._service.active_domain;
    public readonly domain_options = this._service.domain_options;
    public readonly proxies = this._service.proxies;
    public readonly loading = this._service.loading;
    public readonly load_error = this._service.load_error;
    public readonly can_test = this._service.can_test;
    public readonly enforced = tenancyEnforced;

    public readonly newProxy = () => this._service.newProxy();
    public readonly editProxy = (proxy: DeviceProxy) =>
        this._service.editProxy(proxy);
    public readonly testProxy = (proxy: DeviceProxy) =>
        this._service.testProxy(proxy);
    public readonly removeProxy = (proxy: DeviceProxy) =>
        this._service.removeProxy(proxy);

    private readonly _heading =
        viewChild.required<ElementRef<HTMLElement>>('heading');
    private readonly _retry = viewChild<ElementRef<HTMLElement>>('retry');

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

    /** Load the list again. Retry stays while it loads, so it keeps focus */
    public reload() {
        if (!this.loading()) this._service.reload();
    }

    public authName(auth_type: string) {
        return AUTH_TYPES.find(({ id }) => id === auth_type)?.name ?? auth_type;
    }

    /** Copies the image route URL of the proxy, on the domain that owns it */
    public copyUrl(proxy: DeviceProxy) {
        const host = this.domain()?.domain;
        const path = proxyPathTemplate('image', proxy.slug);
        return copyText(
            host ? `https://${host}${path}` : path,
            i18n('ADMIN.DEVICE_PROXIES_URL_COPIED'),
        );
    }
}
