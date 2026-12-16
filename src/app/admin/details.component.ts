import { Component, OnInit, inject, resource, signal } from '@angular/core';
import { root } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';

import { VERSION } from '../../env/version';
import { copyText } from '../common/clipboard';
import { notifyError } from '../common/notifications';
import {
    ChangelogModalComponent,
    ChangelogModalData,
} from '../overlays/changelog-modal.component';

import { Dialog } from '@angular/cdk/dialog';
import { SlicePipe } from '@angular/common';
import { formatDateTime } from '../common/dates';
import { describeError } from '../common/errors';
import { i18n } from '../common/locale.service';
import { tenancyAvailable } from '../common/organisation-access';
import { SpinnerComponent } from '../ui/controls/spinner.component';
import { IconComponent } from '../ui/icon.component';
import { DateTimePipe } from '../ui/pipes/date-time.pipe';
import { TranslatePipe } from '../ui/translate.pipe';
import { TenancyStatusComponent } from './tenancy-status.component';

@Component({
    selector: 'app-engine-details',
    template: `
        <div class="my-4 flex flex-wrap items-center justify-between gap-2">
            <h2 class="page-heading">Backoffice & PlaceOS Details</h2>
        </div>
        <div class="mb-3 flex flex-wrap items-center gap-2">
            <h3 class="section-heading">
                {{ 'ADMIN.APPLICATION_DETAILS' | translate }}
                <span class="mono text-muted ml-2">Backoffice</span>
            </h3>
            <div class="flex-1"></div>
            @if (backoffice_logs()) {
                <button
                    class="p-2 text-xs underline"
                    (click)="changelog(backoffice_logs())"
                >
                    {{ 'ADMIN.VIEW_CHANGELOG' | translate }}
                </button>
            }
        </div>
        <section class="record-fields mb-4">
            <div class="record-label" for="version">
                {{ 'COMMON.VERSION' | translate }}
            </div>
            <div class="flex flex-wrap items-center gap-2">
                <button
                    ripple
                    type="button"
                    [attr.aria-label]="
                        ('COMMON.COPY' | translate) + ' ' + backoffice_version
                    "
                    (click)="copy('version', backoffice_version)"
                >
                    <code name="version">
                        {{ backoffice_version }}
                    </code>
                </button>
                <button
                    ripple
                    type="button"
                    class="ml-2"
                    [attr.aria-label]="
                        ('COMMON.COPY' | translate) + ' ' + backoffice_tag
                    "
                    (click)="copy('tag', backoffice_tag)"
                >
                    <code name="tag">
                        {{ backoffice_tag }}
                    </code>
                </button>
            </div>
            <div class="record-label" for="hash">
                {{ 'COMMON.GIT_COMMIT' | translate }}
            </div>
            <div>
                <button
                    ripple
                    type="button"
                    [attr.aria-label]="
                        ('COMMON.COPY' | translate) + ' ' + backoffice_hash
                    "
                    (click)="copy('hash', backoffice_hash)"
                >
                    <code name="hash">{{ backoffice_hash }}</code>
                </button>
            </div>
            <div class="record-label" for="build-time">
                {{ 'ADMIN.BUILD' | translate }}
            </div>
            <div>
                <button
                    ripple
                    type="button"
                    name="build-time"
                    class="text-left text-sm"
                    [attr.aria-label]="
                        ('COMMON.COPY' | translate) + ' ' + backoffice_build
                    "
                    (click)="copy('build time', backoffice_build)"
                >
                    {{ backoffice_build }}
                </button>
            </div>
        </section>
        @if (tenancy_available()) {
            <div class="mb-3 flex flex-wrap items-center gap-2">
                <h3 class="section-heading">
                    {{ 'TENANCY.TITLE' | translate }}
                </h3>
            </div>
            <app-tenancy-status class="mb-4 block" />
        }
        <div class="flex flex-wrap items-center gap-3">
            <h3 #backend_heading tabindex="-1" class="section-heading">
                {{ 'ADMIN.BACKEND_SERVICES' | translate }}
                <span class="mono text-muted ml-2">API</span>
            </h3>
            @if (backend_version()) {
                <code class="bg-base-300">
                    {{ backend_version() }}
                </code>
            }
            <div class="flex-1"></div>
            @if (changelog_data()) {
                <button
                    class="p-2 text-xs underline"
                    (click)="changelog(changelog_data())"
                >
                    {{ 'ADMIN.VIEW_CHANGELOG' | translate }}
                </button>
            }
        </div>
        <section class="grid gap-3 py-3 xl:grid-cols-2">
            @if (api_details.isLoading()) {
                <app-spinner class="col-span-full m-auto" diameter="32" />
            } @else if (api_details.error(); as error) {
                <div role="alert" class="inline-alert error col-span-full">
                    <div class="alert-icon"><icon>warning</icon></div>
                    <p class="alert-message">
                        {{
                            'ADMIN.BACKEND_SERVICES_ERROR'
                                | translate: { error: describeError(error) }
                        }}
                    </p>
                    <button
                        type="button"
                        (click)="backend_heading.focus(); api_details.reload()"
                    >
                        {{ 'COMMON.RETRY' | translate }}
                    </button>
                </div>
            } @else if (api_details.value()?.length) {
                @for (api of api_details.value(); track $index) {
                    <div class="min-w-0">
                        <h3 class="mono text-muted mb-2 wrap-anywhere">
                            {{ api.service }}
                        </h3>
                        <div class="record-fields">
                            <div class="record-label">
                                {{ 'COMMON.GIT_COMMIT' | translate }}
                            </div>
                            <div>
                                <code>{{ api.commit | slice: 0 : 8 }}</code>
                            </div>
                            <div class="record-label">
                                {{ 'COMMON.VERSION' | translate }}
                            </div>
                            <div>
                                <code>{{ api.version }}</code>
                            </div>
                            <div class="record-label">
                                {{ 'ADMIN.PLATFORM' | translate }}
                            </div>
                            <div>
                                <code>{{ api.platform_version }}</code>
                            </div>
                            <div class="record-label">
                                {{ 'ADMIN.BUILT_AT' | translate }}
                            </div>
                            <div class="text-sm">
                                {{ api.build_time | dateTime }}
                            </div>
                        </div>
                    </div>
                }
            } @else {
                <p
                    class="text-muted border-divider col-span-full rounded-lg border p-4 text-center"
                >
                    {{ 'ADMIN.BACKEND_SERVICES_EMPTY' | translate }}
                </p>
            }
        </section>
    `,
    styles: [
        `
            :host {
                position: absolute;
                top: 0;
                left: 0;
                padding: 1rem;
                width: 100%;
                height: 100%;
                overflow: auto;
            }
        `,
    ],
    imports: [
        IconComponent,
        SpinnerComponent,
        DateTimePipe,
        TranslatePipe,
        SlicePipe,
        TenancyStatusComponent,
    ],
})
export class PlaceDetailsComponent implements OnInit {
    public readonly tenancy_available = tenancyAvailable;
    private _dialog = inject(Dialog);

    /** Current details about the API */
    public readonly api_details = resource({
        loader: ({ abortSignal }) =>
            root.clusterVersion({}, { signal: abortSignal }).then(orThrow),
    });
    public readonly describeError = describeError;
    public readonly changelog_data = signal('');
    public readonly backend_version = signal('');
    public readonly backoffice_logs = signal('');

    public get backoffice_version() {
        return VERSION?.stamp || '';
    }

    public get backoffice_tag() {
        return VERSION?.tag || '';
    }

    public get backoffice_hash() {
        return VERSION?.hash || '';
    }

    public get backoffice_build() {
        return formatDateTime(VERSION.time);
    }

    public ngOnInit(): void {
        this.loadPlatformDetails();
    }

    public changelog(log: string) {
        this._dialog.open<unknown, ChangelogModalData, ChangelogModalComponent>(
            ChangelogModalComponent,
            {
                data: { changelog: log },
            },
        );
    }

    public copy(name: string, content: string) {
        void copyText(content, i18n('ADMIN.COPIED', { name }));
    }

    public async loadPlatformDetails() {
        void this.loadBackofficeChangelog();
        const platform = await root
            .platformInfo()
            .then(orThrow)
            .catch((err) => {
                notifyError(
                    i18n('ADMIN.BACKEND_SERVICES_ERROR', {
                        error: describeError(err),
                    }),
                );
                return null;
            });
        if (!platform) return;
        const { changelog, version } = platform;
        this.changelog_data.set(
            (changelog ?? '').replace('# Changelog\n\n', ''),
        );
        this.backend_version.set(version);
    }

    /** Loads the backoffice changelog from GitHub. Failure only hides the link. */
    private async loadBackofficeChangelog() {
        const response = await fetch(
            'https://raw.githubusercontent.com/PlaceOS/backoffice/develop/CHANGELOG.md',
        ).catch(() => null);
        if (!response?.ok) return;
        this.backoffice_logs.set(await response.text().catch(() => ''));
    }
}
