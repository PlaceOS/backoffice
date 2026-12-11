import { Dialog } from '@angular/cdk/dialog';
import {
    computed,
    inject,
    linkedSignal,
    resource,
    Service,
    signal,
} from '@angular/core';
import { device_proxies, type Domain } from '@placeos/ts-client';
import { orThrow, orThrowPage } from '@placeos/ts-client/compat';
import { describeError, readError } from '../../common/errors';
import { i18n } from '../../common/locale.service';
import { notifyError, notifySuccess } from '../../common/notifications';
import { tenancyEnforced } from '../../common/organisation-access';
import { authority } from '../../common/placeos';
import { waitForDialog } from '../../common/signals';
import { confirmAndRun } from '../../overlays/confirm-modal.component';
import { AdminDataService } from '../admin-data.service';
import {
    DeviceProxyModalComponent,
    type DeviceProxyModalData,
} from './device-proxy-modal.component';
import { DeviceProxyTestModalComponent } from './device-proxy-test-modal.component';
import type { DeviceProxy } from './device-proxy.utilities';

/** The admin page key of the domain choice */
export const DEVICE_PROXIES_KEY = 'device-proxies';

/** What the modal saves: the fields of `DeviceProxiesDeviceProxyParams` */
export interface DeviceProxyBody {
    slug?: string;
    name?: string;
    description?: string;
    auth_type?: string;
    /** Replaces all the stored secrets. Left out, they stay */
    secrets?: Record<string, string>;
    /** Empty removes the script */
    script?: string;
    verify_tls?: boolean;
}

/** Saves to try before a form closes, so a save loop always ends */
const MAX_SAVE_ATTEMPTS = 20;

@Service()
export class DeviceProxiesService {
    private _dialog = inject(Dialog);
    private _admin_data = inject(AdminDataService);

    private _domain = this._admin_data.selectedDomain(DEVICE_PROXIES_KEY);
    private _change = signal(0);

    public readonly active_domain = this._domain.asReadonly();

    /**
     * The domains whose device proxies can be managed here. With organisations
     * kept separate, the API takes `authority_id` and these are the domains of
     * the selected organisation. Otherwise the API keeps to the domain of the
     * login, so it is the only one.
     */
    public readonly domain_options = computed<readonly Domain[]>(() => {
        const domains = this._admin_data.domain_list();
        if (tenancyEnforced()) return domains;
        const login = authority()?.id;
        return domains.filter(({ id }) => id === login);
    });

    /**
     * Whether the proxy routes of this Backoffice reach the selected domain.
     * The API looks up a slug in the domain of the request, so a proxy of
     * another domain can only be tested from that domain.
     */
    public readonly can_test = computed(
        () => !!this._domain() && this._domain().id === authority()?.id,
    );

    private readonly _proxies = resource({
        params: () => ({ domain: this._domain(), change: this._change() }),
        loader: async ({ params, abortSignal }) => {
            const { domain } = params;
            if (!domain) return [] as DeviceProxy[];
            const response = await device_proxies
                .query({ authority_id: domain.id }, { signal: abortSignal })
                .then(orThrowPage);
            return [...response.data] as DeviceProxy[];
        },
    });

    public readonly proxies = computed(() =>
        this._proxies.hasValue() ? this._proxies.value() : [],
    );

    public readonly loading = computed(() => this._proxies.isLoading());

    /**
     * Text of the error of the last load, or empty when it loaded. A retry
     * keeps the error until it ends, so the Retry button stays
     */
    public readonly load_error = linkedSignal<string, string>({
        source: () => this._proxies.status(),
        computation: (status, previous) => {
            if (status === 'error') return describeError(this._proxies.error());
            return status === 'reloading' ? (previous?.value ?? '') : '';
        },
    }).asReadonly();

    /** Loads the list again, such as after a failed load */
    public reload() {
        this._proxies.reload();
    }

    /**
     * Picks the domain of the login when it can, or else the first domain the
     * page offers. Keeps a choice that the page still offers.
     */
    public async selectDefaultDomain() {
        await this._admin_data.loadDomains();
        const options = this.domain_options();
        const selected = this._domain();
        if (selected && options.some(({ id }) => id === selected.id)) {
            return selected;
        }
        const login = authority()?.id;
        const next =
            options.find(({ id }) => id === login) || options[0] || null;
        this._admin_data.setDomain(DEVICE_PROXIES_KEY, next);
        return next;
    }

    public async newProxy() {
        await this._edit(undefined);
    }

    public async editProxy(proxy: DeviceProxy) {
        await this._edit(proxy);
    }

    /** Opens the test request form of a proxy of the login domain */
    public testProxy(proxy: DeviceProxy) {
        this._dialog.open(DeviceProxyTestModalComponent, { data: { proxy } });
    }

    public async removeProxy(proxy: DeviceProxy) {
        const domain = this._domain();
        const removed = await confirmAndRun(
            this._dialog,
            {
                title: i18n('ADMIN.DEVICE_PROXIES_REMOVE'),
                content: i18n('ADMIN.DEVICE_PROXIES_REMOVE_MSG', {
                    name: proxy.name,
                }),
                icon: { content: 'delete' },
            },
            {
                loading: i18n('ADMIN.DEVICE_PROXIES_REMOVING'),
                action: () =>
                    device_proxies
                        .destroy({ id: proxy.id, authority_id: domain?.id })
                        .then(orThrow),
                error: (reason) =>
                    i18n('ADMIN.DEVICE_PROXIES_REMOVE_ERROR', {
                        error: reason,
                    }),
                success: i18n('ADMIN.DEVICE_PROXIES_REMOVED'),
            },
        );
        if (removed) this._change.update((count) => count + 1);
    }

    /** Opens the form. A failed save keeps it open to fix and save again */
    private async _edit(proxy: DeviceProxy | undefined) {
        const domain = this._domain();
        if (!domain) return;
        const data: DeviceProxyModalData = { domain, proxy };
        const ref = this._dialog.open(DeviceProxyModalComponent, { data });
        for (let attempt = 0; attempt < MAX_SAVE_ATTEMPTS; attempt++) {
            const details = await waitForDialog<DeviceProxyBody>(ref, 'done');
            if (details?.reason !== 'done') return;
            ref.componentInstance.loading.set(
                i18n('ADMIN.DEVICE_PROXIES_SAVING'),
            );
            const body = details.metadata;
            const request = proxy?.id
                ? device_proxies.update({
                      id: proxy.id,
                      authority_id: domain.id,
                      body,
                  })
                : device_proxies.create({ authority_id: domain.id, body });
            const saved = await request.then(orThrow).catch(async (error) => {
                ref.componentInstance.loading.set('');
                notifyError(
                    i18n('ADMIN.DEVICE_PROXIES_SAVE_ERROR', {
                        error: await readError(error),
                    }),
                );
                return null;
            });
            if (!saved) continue;
            this._change.update((count) => count + 1);
            notifySuccess(i18n('ADMIN.DEVICE_PROXIES_SAVED'));
            break;
        }
        ref.close();
    }
}
