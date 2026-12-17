import { Service } from '@angular/core';

import { metadata } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';
import { log, metadataDetails } from './general';

let _service: LocaleService;

export function setTranslationService(service: LocaleService) {
    _service = service;
}

export function i18n(
    key: string,
    args: Record<string, unknown> = {},
    plural = 0,
) {
    if (!_service) return key;
    return _service.get(key, args, plural);
}

/**
 * Read the `lang` query param from a URL's search and hash parts.
 * The hash query wins, as the router uses hash locations.
 */
export function localeFromUrl(search: string, hash: string): string | null {
    const hash_query = hash.includes('?') ? hash.slice(hash.indexOf('?')) : '';
    return (
        new URLSearchParams(hash_query).get('lang') ||
        new URLSearchParams(search).get('lang') ||
        null
    );
}

declare global {
    interface Window {
        i18n: (key: string, args: Record<string, unknown>) => string;
        clearLocaleDataStore: () => void;
    }
}

interface LocaleStore {
    expiry: number;
    locale: string;
    mappings: Record<string, string>;
}

function removeNesting(
    value: Record<string, unknown>,
    path = '',
): Record<string, string> {
    let out_object: Record<string, string> = {};
    for (const key in value) {
        const out_key = path ? [path, key].join('.') : key;
        if (value[key] instanceof Object) {
            out_object = {
                ...out_object,
                ...removeNesting(
                    value[key] as Record<string, unknown>,
                    out_key,
                ),
            };
        } else {
            out_object[out_key] = `${value[key]}`;
        }
    }
    return out_object;
}

/**
 * Removes all localStorage items whose key includes the given substring.
 *
 * @param substring - The substring to search for in the keys.
 */
function removeLocalStorageKeysWithSubstring(substring: string): void {
    // Iterate backward to avoid issues if items are removed during iteration
    for (let i = localStorage.length - 1; i >= 0; i--) {
        const key = localStorage.key(i);
        if (key && key.includes(substring)) {
            localStorage.removeItem(key);
        }
    }
}

const STORE_KEY = 'APP.locale';

@Service()
export class LocaleService {
    private _default_locale = 'en-AU';
    private _current_locale = this._default_locale;
    private _current_locale_short = this._current_locale.split('-')[0];
    private _cache_time = 7 * 24 * 60 * 60 * 1000;
    private _load_promises: Record<string, Promise<void>> = {};

    /** Recovery text must work even when the locale file does not load. */
    private _default_mappings: Record<string, string> = {
        'COMMON.RETRY': 'Retry',
        'COMMON.STARTUP_ERROR':
            'Backoffice could not start. Check your connection and retry.',
        'COMMON.SERVER_UNREACHABLE':
            'Cannot reach the server. Some features may be unavailable.',
        'COMMON.UPDATE_AVAILABLE': 'Update Available',
        'COMMON.UPDATE_MESSAGE':
            'Refresh to load the latest version of Backoffice.',
        'COMMON.REFRESH_APP': 'Refresh',
        'COMMON.FORBIDDEN': 'Access forbidden.',
        'COMMON.INVALID_PAGE_PERMISSIONS':
            'You do not have permission to view this page and your access attempt has been recorded.',
        'COMMON.CONTACT_ADMIN':
            'Contact your Administrator if you feel that you should have access.',
    };
    /**
     * Resolves when the fallback translations have loaded.
     * They load lazily to keep them out of the initial bundle.
     */
    public readonly ready: Promise<void> = import(
        '../../../public/assets/locale/en-AU.json'
    ).then(({ default: data }) => {
        this._default_mappings = removeNesting(data);
    });
    private _locale_mappings: Record<string, Record<string, string>> = {};

    public locale_folder = 'assets/locale';
    public zone_id: string;

    constructor() {
        this._current_locale =
            localStorage.getItem(`${STORE_KEY}`) || this._default_locale;
        if (this._current_locale !== this._default_locale) {
            const existing: LocaleStore = JSON.parse(
                localStorage.getItem(`${STORE_KEY}.${this._current_locale}`) ||
                    '{}',
            );
            if (existing.expiry && existing.expiry > Date.now()) {
                this._locale_mappings[this._current_locale] = existing.mappings;
            }
        }
    }

    public init() {
        this.setLocale(
            localStorage.getItem(`${STORE_KEY}`) || this._default_locale,
        );
        if (window.debug) {
            window.clearLocaleDataStore = () => {
                removeLocalStorageKeysWithSubstring(STORE_KEY);
                location.reload();
            };
            window.i18n = i18n;
        }
    }

    public get(key: string, args: Record<string, unknown> = {}, plural = 0) {
        let key_value = key;
        let value = key;
        const map = this._locale_mappings[this._current_locale] || {};
        const map_short =
            this._locale_mappings[this._current_locale_short] || {};
        const map_default = this._default_mappings || {};
        if (plural) {
            key_value = `${key}_${plural}`;
            value =
                map[key_value] ||
                map_short[key_value] ||
                map_default[key_value] ||
                key;
            if (value === key) {
                key_value = `${key}_N`;
                value =
                    map[key_value] ||
                    map_short[key_value] ||
                    map_default[key_value] ||
                    key;
            }
            if (value === key) {
                value = map[key] || map_short[key] || map_default[key] || key;
            }
        } else {
            value =
                map[key_value] ||
                map_short[key_value] ||
                map_default[key_value] ||
                key;
        }
        for (const id in args) {
            value = value
                .replace(`{{ ${id} }}`, `${args[id]}`)
                .replace(`{{ ${id} }}`, `${args[id]}`);
        }
        return value || '';
    }

    public get default_locale() {
        return this._default_locale;
    }

    public get locale(): string {
        return this._current_locale;
    }

    public getLocaleShort(): string {
        return this._current_locale_short;
    }

    /**
     * Set the active locale.
     * Resolves when the locale mappings have loaded.
     */
    public setLocale(locale: string): Promise<void> {
        this._current_locale = locale;
        this._current_locale_short = this._current_locale.split('-')[0];
        if (!this._locale_mappings[locale] && !this._load_promises[locale]) {
            this._load_promises[locale] = this._loadLocale(locale);
        }
        localStorage.setItem(`${STORE_KEY}`, locale);
        log('LOCALE', `Locale set to "${locale}"`);
        // The language is only known once the translations load or fail
        return (this._load_promises[locale] || Promise.resolve()).finally(
            () => {
                if (this._current_locale === locale) this._updatePageLanguage();
            },
        );
    }

    /**
     * Mark the page with the language of the translations that `get()` uses,
     * as screen readers pick their voice from it. A locale without a
     * translation file falls back to the default locale.
     */
    private _updatePageLanguage() {
        const locale = [this._current_locale, this._current_locale_short].find(
            (code) => this._locale_mappings[code],
        );
        const lang = locale || this._default_locale;
        // The Japanese locale file is "jp", but the language code is "ja"
        document.documentElement.lang = lang === 'jp' ? 'ja' : lang;
    }

    private async _loadLocale(locale: string) {
        const existing: LocaleStore = JSON.parse(
            localStorage.getItem(`${STORE_KEY}.${locale}`) || '{}',
        );
        if (!existing.expiry || existing.expiry < Date.now()) {
            localStorage.removeItem(`${STORE_KEY}.${locale}`);
            const base_locale_values = await this._baseMappings(locale);
            if (!base_locale_values) {
                delete this._load_promises[locale];
                return;
            }
            const name = `locale_${locale}`;
            const locale_override_data = this.zone_id
                ? (
                      await metadata
                          .show({ id: this.zone_id, name })
                          .then(orThrow)
                  )[name]
                : null;
            const override_locale_values = removeNesting(
                metadataDetails(locale_override_data?.details),
            );
            this._locale_mappings[locale] = {
                ...base_locale_values,
                ...override_locale_values,
            };
            if (!window.debug) {
                const store = {
                    expiry: Date.now() + this._cache_time,
                    locale,
                    mappings: this._locale_mappings[locale],
                };
                localStorage.setItem(
                    `${STORE_KEY}.${locale}`,
                    JSON.stringify(store),
                );
            }
        } else {
            this._locale_mappings[locale] = existing.mappings;
        }
        delete this._load_promises[locale];
    }

    /**
     * Mappings from the locale file. The default locale reuses the bundled
     * copy that `ready` loads. Returns `null` if the file fails to load.
     */
    private async _baseMappings(
        locale: string,
    ): Promise<Record<string, string> | null> {
        if (locale === this._default_locale) {
            await this.ready;
            return this._default_mappings;
        }
        const resp = await fetch(`${this.locale_folder}/${locale}.json`);
        if (!resp.ok) {
            console.error(
                `Failed to loaded locale file for "${locale}".`,
                resp,
            );
            return null;
        }
        return removeNesting(await resp.json());
    }
}
