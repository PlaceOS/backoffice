import { DOCUMENT } from '@angular/common';
import {
    Component,
    computed,
    DestroyRef,
    inject,
    Injector,
    OnInit,
    signal,
} from '@angular/core';
import { SwUpdate } from '@angular/service-worker';
import { orThrow } from '@placeos/ts-client/compat';
import { tenants } from '@placeos/ts-client/staff';

import { ActivatedRoute, RouterOutlet } from '@angular/router';
import { setupCache, updateAvailable } from './common/application';
import { log } from './common/general';
import {
    getLoadingMessage,
    PlaceSettings,
    setLoadingMessage,
    setupPlace,
} from './common/placeos';
import { initSentry } from './common/sentry';
import { SettingsService } from './common/settings.service';
import { waitForSignalValue } from './common/signals';
import { currentUser } from './common/user-state';
import { BackofficeUsersService } from './users/users.service';

import {
    localeFromUrl,
    LocaleService,
    setTranslationService,
} from './common/locale.service';
import { invalidateToken, isMock, online } from './common/placeos';
import { ProgressBarComponent } from './ui/controls/progress-bar.component';
import { installRipple } from './ui/controls/ripple';
import { ToastOutletComponent } from './ui/controls/toast-outlet.component';
import { GlobalBannerComponent } from './ui/global-banner.component';
import { TranslatePipe } from './ui/translate.pipe';
import { UploadListComponent } from './ui/upload-list.component';

/** Longest time start up waits for translations */
const LOCALE_TIMEOUT_MS = 5000;
/** Reloads that start up makes to recover before it shows an error */
const MAX_STARTUP_RELOADS = 2;
/** Session key that counts the start up reloads of this tab */
const STARTUP_RELOADS_KEY = 'BACKOFFICE.startup_reloads';

/**
 * Count one more start up reload. Returns false at the limit, or when
 * session storage is blocked, as then the count can not stop a reload loop.
 */
function claimStartupReload() {
    try {
        const count = Number(sessionStorage.getItem(STARTUP_RELOADS_KEY)) || 0;
        if (count >= MAX_STARTUP_RELOADS) return false;
        sessionStorage.setItem(STARTUP_RELOADS_KEY, `${count + 1}`);
        return true;
    } catch {
        return false;
    }
}

/** Signal of the browser's network state. Call in an injection context. */
function browserOnline() {
    const state = signal(navigator.onLine);
    const update = () => state.set(navigator.onLine);
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    inject(DestroyRef).onDestroy(() => {
        window.removeEventListener('online', update);
        window.removeEventListener('offline', update);
    });
    return state.asReadonly();
}

@Component({
    selector: 'placeos-root',
    template: `
        <div class="flex h-full w-full flex-col overflow-x-hidden overflow-y-auto">
            @if (!loading()) {
                <!--
                    Deferred blocks show optional UI. Empty @error blocks hide it
                    when its chunk fails to load, e.g. on a flaky mobile network.
                    Without them Angular raises an uncaught NG0750 error.
                -->
                @defer (on idle) {
                    <global-banner />
                } @error {}
                @if (!online()) {
                    <div role="alert" class="inline-alert warning m-2 shrink-0">
                        <span
                            aria-hidden="true"
                            class="alert-icon overflow-hidden font-semibold"
                            >!</span
                        >
                        <p class="alert-message">
                            {{ 'COMMON.SERVER_UNREACHABLE' | translate }}
                        </p>
                    </div>
                }
                <div
                    [class]="
                        update_available()
                            ? 'inline-alert m-2 shrink-0'
                            : 'contents'
                    "
                >
                    @if (update_available()) {
                        <span
                            aria-hidden="true"
                            class="alert-icon overflow-hidden font-semibold"
                            >i</span
                        >
                    }
                    <p role="status" [class.alert-message]="update_available()">
                        @if (update_available()) {
                            <strong>{{
                                'COMMON.UPDATE_AVAILABLE' | translate
                            }}</strong>
                            {{ 'COMMON.UPDATE_MESSAGE' | translate }}
                        }
                    </p>
                    @if (update_available()) {
                        <button type="button" (click)="refreshApplication()">
                            {{ 'COMMON.REFRESH_APP' | translate }}
                        </button>
                    }
                </div>
                <!-- Leave space for the picker, active record and actions when notices stack. -->
                <div class="relative h-1/2 min-h-48 w-full flex-1">
                    <router-outlet />
                </div>
                @defer (on idle) {
                    <app-upload-list />
                } @error {}
            } @else {
                <!-- The splash stays behind Retry until startup succeeds. -->
                <div
                    class="bg-canvas absolute inset-x-4 bottom-4 mx-auto max-h-[calc(100dvh-2rem)] max-w-sm overflow-auto"
                >
                    @if (startup_error()) {
                        <section role="alert" class="inline-alert error">
                            <span
                                aria-hidden="true"
                                class="alert-icon overflow-hidden font-semibold"
                                >!</span
                            >
                            <p class="alert-message">
                                {{ 'COMMON.STARTUP_ERROR' | translate }}
                            </p>
                            <button
                                type="button"
                                (click)="refreshApplication()"
                            >
                                {{ 'COMMON.RETRY' | translate }}
                            </button>
                        </section>
                    } @else {
                        <p role="status" class="text-muted mb-2 text-center">
                            {{ loading_message() }}
                        </p>
                        <app-progress-bar
                            mode="indeterminate"
                            [label]="loading_message()"
                        />
                    }
                </div>
            }
        </div>
        <!-- Deferred to keep the overlay code out of the initial bundle.
             Toasts made before it loads show once it does. -->
        @defer (on idle) {
            <app-toast-outlet />
        } @error {}
    `,
    imports: [
        ToastOutletComponent,
        ProgressBarComponent,
        GlobalBannerComponent,
        RouterOutlet,
        UploadListComponent,
        TranslatePipe,
    ],
})
export class AppComponent implements OnInit {
    private _settings = inject(SettingsService);
    private _users = inject(BackofficeUsersService);
    private _cache = inject(SwUpdate);
    private _injector = inject(Injector);
    private _route = inject(ActivatedRoute);
    private _locale = inject(LocaleService, { optional: true });

    /** Whether the application is loading */
    public readonly loading = signal(true);
    public readonly loading_message = getLoadingMessage();
    /** Whether start up failed after its automatic reloads */
    public readonly startup_error = signal(false);
    /** Whether a new version of the app is ready */
    public readonly update_available = updateAvailable;

    private readonly _browser_online = browserOnline();
    /** Whether the session is signed in and the browser is online */
    public readonly online = computed(() => online() && this._browser_online());

    public refreshApplication() {
        location.reload();
    }

    constructor() {
        installRipple(inject(DOCUMENT));
    }

    public async ngOnInit() {
        setLoadingMessage('Initialising application...');
        this._route.queryParamMap.subscribe((params) => {
            if (params.has('lang')) {
                const locale = params.get('lang');
                this._locale?.setLocale(locale);
                localStorage.setItem('BACKOFFICE.locale', locale);
            }
        });
        setTranslationService(this._locale);
        setLoadingMessage('Loading application settings...');
        /** Wait for settings to initialise */
        const settings_ready = await waitForSignalValue(
            this._settings.initialised,
            (_) => _,
        ).catch(() => false);
        if (!settings_ready) return this.onInitError();
        const settings = (this._settings.get('composer') ||
            {}) as PlaceSettings;
        settings.mock = !!this._settings.get('mock');
        settings.ignore_api_key = true;
        setLoadingMessage('Authenticating user...');
        /** Wait for authentication details to load */
        const place_ready = await setupPlace(settings).then(
            () => true,
            () => false,
        );
        if (!place_ready) return this.onInitError();
        setupCache(this._cache);
        const user_ready = await waitForSignalValue(
            this._users.initialised,
            (_) => _,
            50,
            30 * 1000,
        ).catch(() => false);
        if (!user_ready) return this.onInitError();
        initSentry(this._injector, currentUser().id).catch((error) =>
            log('Init', 'Failed to start Sentry', [error], 'warn', true),
        );
        setLoadingMessage('Initialising locales...');
        // TranslatePipe is pure, so load translations before the shell renders
        await this._initLocale();
        this.loading.set(false);
        try {
            sessionStorage.removeItem(STARTUP_RELOADS_KEY);
        } catch {
            // Storage can be blocked. Then start up does not reload.
        }
        // Remove it late. Chrome does not record the paint of an element
        // removed soon after it shows, which makes it miss the splash as
        // the largest contentful paint.
        document.getElementById('app-splash')?.remove();
        // Runs after the user loads, so currentUser() is set here
        this._checkTenants().catch((error) =>
            log('Init', 'Failed to check staff tenants', [error], 'warn'),
        );
    }

    /**
     * Get a new token and reload, up to `MAX_STARTUP_RELOADS` times in a tab.
     * After that, show the start up error with a Retry button.
     */
    private async onInitError() {
        if (!isMock() && claimStartupReload()) {
            log('Init', 'Failed to initialise user. Restarting application...');
            invalidateToken();
            location.reload();
            return;
        }
        log('Init', 'Failed to initialise user', undefined, 'error', true);
        await this._initLocale();
        this.startup_error.set(true);
    }

    /** Show one banner for staff tenants with expiring secrets */
    private async _checkTenants() {
        if (!currentUser()?.sys_admin) return;
        const [tenant_list, { tenantExpiryBanner }] = await Promise.all([
            tenants
                .query({})
                .then(orThrow)
                .catch(() => []),
            import('./admin/staff-api.utilities'),
        ]);
        const banner = tenantExpiryBanner(tenant_list);
        if (banner) this._settings.post('banner', banner);
    }

    /**
     * Set the locale from the URL `lang` param, storage or the browser languages.
     * Resolves when the fallback and locale translations load, or after a timeout.
     */
    private async _initLocale() {
        let load: Promise<void> | undefined;
        try {
            // Router query params are not ready yet, so read lang from the URL
            const url_locale = localeFromUrl(location.search, location.hash);
            if (url_locale) {
                localStorage.setItem('BACKOFFICE.locale', url_locale);
            }
            let locale = localStorage.getItem('BACKOFFICE.locale');
            const locales = (this._settings.get('app.locales') as {
                id: string;
                name: string;
            }[]) || [{ id: 'en', name: 'English' }];
            if (locale) {
                load = this._locale?.setLocale(locale);
            } else {
                const list = navigator.languages || [];
                for (const lang of list) {
                    locale = locales.find((_) => _.id === lang)?.id;
                    if (!locale)
                        locale = locales.find((_) => lang.includes(_.id))?.id;
                    // Load the full browser tag (e.g. en-US), not the matched id,
                    // as locale files use full tags.
                    if (locale) {
                        load = this._locale?.setLocale(lang);
                        localStorage.setItem('BACKOFFICE.locale', lang);
                        break;
                    }
                }
            }
        } catch {
            // Ignore locale parsing errors
        }
        // Do not block start up on a slow or failed locale file
        await Promise.race([
            Promise.all([this._locale?.ready, load]).catch(() => undefined),
            new Promise((resolve) => setTimeout(resolve, LOCALE_TIMEOUT_MS)),
        ]);
    }
}
