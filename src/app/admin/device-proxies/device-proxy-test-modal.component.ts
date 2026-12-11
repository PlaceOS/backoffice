import { DIALOG_DATA } from '@angular/cdk/dialog';
import { Component, computed, inject, OnDestroy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { copyText } from '../../common/clipboard';
import { i18n } from '../../common/locale.service';
import { authority, validCredential } from '../../common/placeos';
import { FormFieldComponent } from '../../ui/controls/form-field.component';
import { OptionComponent } from '../../ui/controls/option.component';
import { SelectComponent } from '../../ui/controls/select.component';
import { SpinnerComponent } from '../../ui/controls/spinner.component';
import { FullscreenModalShellComponent } from '../../ui/fullscreen-modal-shell.component';
import { IconComponent } from '../../ui/icon.component';
import { TranslatePipe } from '../../ui/translate.pipe';
import {
    type DeviceProxy,
    proxyPath,
    proxyPathTemplate,
} from './device-proxy.utilities';

export interface DeviceProxyTestModalData {
    proxy: DeviceProxy;
}

/** The response of a test request */
export interface ProxyTestResult {
    status: number;
    status_text: string;
    content_type: string;
    bytes: number;
    duration_ms: number;
    /** An object URL of an image response */
    image_url?: string;
    /** The start of a text response */
    text?: string;
}

/** Characters of a text response to show */
const MAX_TEXT = 4000;
/** The longest a test request may take. Scripts time out after 20 seconds */
const TEST_TIMEOUT_MS = 60_000;

/**
 * Sends a request through a device proxy of the login domain, and shows the
 * response. It uses `fetch`, because a device takes any query parameters and
 * the ts-client operations take only those of the API document.
 */
@Component({
    selector: 'device-proxy-test-modal',
    template: `
        <fullscreen-modal-shell
            [heading]="
                ('ADMIN.DEVICE_PROXIES_TEST' | translate) + ': ' + proxy.name
            "
            [hide_confirm]="true"
        >
            <form class="w-full" (submit)="$event.preventDefault(); send()">
                <div class="flex gap-2">
                    <div class="flex w-32 flex-col">
                        <label for="test-route" id="test-route-label">{{
                            'ADMIN.DEVICE_PROXIES_TEST_ROUTE' | translate
                        }}</label>
                        <app-form-field>
                            <app-select
                                id="test-route"
                                aria-labelledby="test-route-label"
                                [ngModel]="route()"
                                (ngModelChange)="route.set($event)"
                                [ngModelOptions]="{ standalone: true }"
                            >
                                <app-option value="device">device</app-option>
                                <app-option value="image">image</app-option>
                            </app-select>
                        </app-form-field>
                    </div>
                    <div class="flex w-28 flex-col">
                        <label for="test-scheme" id="test-scheme-label">{{
                            'ADMIN.DEVICE_PROXIES_TEST_SCHEME' | translate
                        }}</label>
                        <app-form-field>
                            <app-select
                                id="test-scheme"
                                aria-labelledby="test-scheme-label"
                                [ngModel]="scheme()"
                                (ngModelChange)="scheme.set($event)"
                                [ngModelOptions]="{ standalone: true }"
                            >
                                <app-option value="https">https</app-option>
                                <app-option value="http">http</app-option>
                            </app-select>
                        </app-form-field>
                    </div>
                    <div class="flex flex-1 flex-col">
                        <label for="test-host"
                            >{{ 'ADMIN.DEVICE_PROXIES_TEST_HOST' | translate
                            }}<span aria-hidden="true">*</span></label
                        >
                        <app-form-field>
                            <input
                                id="test-host"
                                class="mono"
                                required
                                autocomplete="off"
                                spellcheck="false"
                                placeholder="192.168.1.50:8443"
                                [ngModel]="host()"
                                (ngModelChange)="host.set($event.trim())"
                                [ngModelOptions]="{ standalone: true }"
                            />
                        </app-form-field>
                    </div>
                </div>
                <div class="flex gap-2">
                    <div class="flex flex-1 flex-col">
                        <label for="test-path">{{
                            'ADMIN.DEVICE_PROXIES_TEST_PATH' | translate
                        }}</label>
                        <app-form-field>
                            <input
                                id="test-path"
                                class="mono"
                                autocomplete="off"
                                spellcheck="false"
                                placeholder="axis-cgi/jpg/image.cgi"
                                [ngModel]="path()"
                                (ngModelChange)="path.set($event.trim())"
                                [ngModelOptions]="{ standalone: true }"
                            />
                        </app-form-field>
                    </div>
                    <div class="flex w-48 flex-col">
                        <label for="test-query">{{
                            'ADMIN.DEVICE_PROXIES_TEST_QUERY' | translate
                        }}</label>
                        <app-form-field>
                            <input
                                id="test-query"
                                class="mono"
                                autocomplete="off"
                                spellcheck="false"
                                placeholder="downscale=2"
                                [ngModel]="query()"
                                (ngModelChange)="query.set($event.trim())"
                                [ngModelOptions]="{ standalone: true }"
                            />
                        </app-form-field>
                    </div>
                </div>
                <div class="mb-4 flex items-center gap-2">
                    <code
                        class="bg-base-200 min-w-0 flex-1 overflow-visible rounded-sm px-2 py-1 text-xs break-all whitespace-normal"
                        data-testid="proxy-url"
                        >{{ full_url() }}</code
                    >
                    <button
                        icon
                        ripple
                        type="button"
                        [disabled]="!host()"
                        [attr.aria-label]="
                            'ADMIN.DEVICE_PROXIES_COPY_URL' | translate
                        "
                        (click)="copyUrl()"
                    >
                        <icon>content_copy</icon>
                    </button>
                    <button
                        btn
                        ripple
                        type="submit"
                        class="min-w-24"
                        [disabled]="!host() || sending()"
                    >
                        {{ 'ADMIN.DEVICE_PROXIES_TEST_SEND' | translate }}
                    </button>
                </div>
            </form>
            @if (sending()) {
                <div class="flex justify-center p-8">
                    <app-spinner diameter="32" />
                </div>
            } @else if (error()) {
                <p role="alert" class="text-error p-2">{{ error() }}</p>
            } @else if (result(); as res) {
                <section
                    aria-live="polite"
                    class="border-base-300 rounded-sm border"
                    data-testid="proxy-test-result"
                >
                    <div
                        class="border-base-300 bg-base-200 flex flex-wrap items-center gap-2 border-b px-3 py-2 text-sm"
                    >
                        <span
                            [attr.status-pill]="
                                res.status < 300
                                    ? 'success'
                                    : res.status < 400
                                      ? 'warning'
                                      : 'error'
                            "
                            >{{ res.status }} {{ res.status_text }}</span
                        >
                        <span class="mono opacity-70">{{
                            res.content_type || '—'
                        }}</span>
                        <span class="opacity-70">{{ res.bytes }} B</span>
                        <span class="opacity-70">{{ res.duration_ms }} ms</span>
                    </div>
                    @if (res.image_url) {
                        <img
                            class="mx-auto max-h-[60vh] max-w-full"
                            [src]="res.image_url"
                            [alt]="
                                'ADMIN.DEVICE_PROXIES_TEST_IMAGE' | translate
                            "
                        />
                    } @else if (res.text) {
                        <pre
                            class="max-h-[50vh] overflow-auto p-3 text-xs whitespace-pre-wrap"
                            >{{ res.text }}</pre
                        >
                    }
                </section>
            }
        </fullscreen-modal-shell>
    `,
    imports: [
        FormsModule,
        FormFieldComponent,
        FullscreenModalShellComponent,
        IconComponent,
        OptionComponent,
        SelectComponent,
        SpinnerComponent,
        TranslatePipe,
    ],
})
export class DeviceProxyTestModalComponent implements OnDestroy {
    private _data: DeviceProxyTestModalData = inject(DIALOG_DATA);
    private _abort: AbortController | null = null;

    public readonly proxy = this._data.proxy;

    public readonly route = signal<'device' | 'image'>('device');
    public readonly scheme = signal('https');
    public readonly host = signal('');
    public readonly path = signal('');
    public readonly query = signal('');

    public readonly sending = signal(false);
    public readonly error = signal('');
    public readonly result = signal<ProxyTestResult | null>(null);

    /** The path of the request, on this domain */
    public readonly request_path = computed(() =>
        this.host()
            ? proxyPath(
                  this.route(),
                  this.proxy.slug,
                  this.scheme(),
                  this.host(),
                  this.path(),
                  this.query(),
              )
            : proxyPathTemplate(this.route(), this.proxy.slug),
    );

    /** The URL to use elsewhere, such as in a camera feed */
    public readonly full_url = computed(() => {
        const domain = authority()?.domain;
        const origin = domain ? `https://${domain}` : location.origin;
        return `${origin}${this.request_path()}`;
    });

    public ngOnDestroy() {
        this._abort?.abort();
        this._releaseImage();
    }

    public copyUrl() {
        return copyText(
            this.full_url(),
            i18n('ADMIN.DEVICE_PROXIES_URL_COPIED'),
        );
    }

    public async send() {
        if (!this.host() || this.sending()) return;
        this._abort?.abort();
        const abort = new AbortController();
        this._abort = abort;
        const timer = setTimeout(() => abort.abort(), TEST_TIMEOUT_MS);
        this._releaseImage();
        this.result.set(null);
        this.error.set('');
        this.sending.set(true);
        try {
            const credential = await validCredential();
            const headers: Record<string, string> = {};
            if (credential?.kind === 'bearer') {
                headers['Authorization'] = `Bearer ${credential.token}`;
            } else if (credential?.kind === 'api_key') {
                headers['X-API-Key'] = credential.key;
            }
            const started = performance.now();
            const response = await fetch(this.request_path(), {
                headers,
                signal: abort.signal,
                // A redirect from the device is what the proxy answers
                redirect: 'manual',
            });
            this.result.set(
                await readResult(response, performance.now() - started),
            );
        } catch (error) {
            if (abort.signal.aborted && this._abort !== abort) return;
            this.error.set(
                abort.signal.aborted
                    ? i18n('ADMIN.DEVICE_PROXIES_TEST_TIMEOUT')
                    : i18n('ADMIN.DEVICE_PROXIES_TEST_FAILED', {
                          error: (error as Error)?.message || `${error}`,
                      }),
            );
        } finally {
            clearTimeout(timer);
            if (this._abort === abort) this.sending.set(false);
        }
    }

    private _releaseImage() {
        const url = this.result()?.image_url;
        if (url?.startsWith('blob:')) URL.revokeObjectURL(url);
    }
}

/** What to show of a response: an image, or the start of its text */
export async function readResult(
    response: Response,
    duration_ms: number,
): Promise<ProxyTestResult> {
    const content_type = response.headers.get('content-type') || '';
    const blob = await response.blob();
    const result: ProxyTestResult = {
        status: response.status,
        status_text: response.statusText,
        content_type,
        bytes: blob.size,
        duration_ms: Math.round(duration_ms),
    };
    if (response.type === 'opaqueredirect') {
        return { ...result, text: i18n('ADMIN.DEVICE_PROXIES_TEST_REDIRECT') };
    }
    if (content_type.startsWith('image/') && blob.size) {
        return { ...result, image_url: URL.createObjectURL(blob) };
    }
    const text = await blob.text();
    // The image route sends `{ type: 'image', mimeType, data }`
    if (response.ok && content_type.includes('json')) {
        const payload = parseImagePayload(text);
        if (payload) return { ...result, image_url: payload };
    }
    return {
        ...result,
        text: text.length > MAX_TEXT ? `${text.slice(0, MAX_TEXT)}\n…` : text,
    };
}

/** A data URL of the image in an image route payload, or `null` */
export function parseImagePayload(text: string): string | null {
    try {
        const value: unknown = JSON.parse(text);
        if (!value || typeof value !== 'object') return null;
        const { type, mimeType, data } = value as Record<string, unknown>;
        if (type !== 'image' || typeof data !== 'string') return null;
        if (typeof mimeType !== 'string' || !mimeType.startsWith('image/')) {
            return null;
        }
        return `data:${mimeType};base64,${data}`;
    } catch {
        return null;
    }
}
