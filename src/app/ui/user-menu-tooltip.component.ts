import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { format } from 'date-fns';
import { VERSION } from '../../env/version';
import { DisplayDensityService } from '../common/display-density.service';
import { issueDescription } from '../common/general';
import { logout } from '../common/placeos';
import { SettingsService } from '../common/settings.service';
import { OptionComponent } from './controls/option.component';
import {
    SelectComponent,
    SelectTriggerDirective,
} from './controls/select.component';
import { IconComponent } from './icon.component';
import { SafePipe } from './pipes/safe.pipe';
import { TranslatePipe } from './translate.pipe';

// Keep the language names readable even when the user cannot read the active locale.
const LANGUAGES = [
    { id: 'en-AU', lang: 'en', name: 'English', english: '' },
    { id: 'jp', lang: 'ja', name: '日本語', english: 'Japanese' },
    { id: 'fr', lang: 'fr', name: 'Français', english: 'French' },
    { id: 'es', lang: 'es', name: 'Español', english: 'Spanish' },
    { id: 'ar', lang: 'ar', name: 'العربية', english: 'Arabic' },
] as const;

type Language = (typeof LANGUAGES)[number];

@Component({
    selector: 'user-menu-tooltip',
    template: `
        <div
            class="user-menu border-rim bg-surface max-h-[calc(100dvh-2rem)] overflow-auto rounded-lg border p-1 shadow-(--shadow-floating)"
        >
            <a
                ripple
                type="button"
                profile
                [routerLink]="['/users', 'current', 'about']"
                class="space-x-2"
            >
                <icon>person</icon>
                {{ 'COMMON.PROFILE' | translate }}
            </a>
            <label dark-mode class="m-0 flex cursor-pointer items-center">
                <icon>dark_mode</icon>
                <span class="w-1/2 flex-1 font-normal">
                    {{ 'COMMON.DARK_MODE' | translate }}
                </span>
                <input type="checkbox" role="switch" [(ngModel)]="dark_mode" />
            </label>
            <fieldset>
                <legend>{{ 'COMMON.DISPLAY_DENSITY' | translate }}</legend>
                <div class="density-options">
                    @for (option of densities; track option.id) {
                        <label ripple>
                            <input
                                type="radio"
                                class="sr-only"
                                name="display-density"
                                [value]="option.id"
                                [checked]="display.density() === option.id"
                                (change)="display.select(option.id)"
                            />
                            {{ option.label | translate }}
                        </label>
                    }
                </div>
            </fieldset>
            <app-select
                class="language"
                [attr.aria-label]="'COMMON.LANGUAGE' | translate"
                [value]="active_language"
                (selectionChange)="setLanguage($event.value)"
            >
                <app-select-trigger>
                    <icon aria-hidden="true">language</icon>
                    <span>{{ 'COMMON.LANGUAGE' | translate }}</span>
                    <bdi [lang]="active_language.lang">{{
                        active_language.name
                    }}</bdi>
                </app-select-trigger>
                @for (language of languages; track language.id) {
                    <app-option [value]="language">
                        <span class="language-option">
                            <span>
                                <bdi [lang]="language.lang">{{
                                    language.name
                                }}</bdi>
                                @if (language.english) {
                                    <small lang="en">{{
                                        language.english
                                    }}</small>
                                }
                            </span>
                            @if (language === active_language) {
                                <icon aria-hidden="true">check</icon>
                            }
                        </span>
                    </app-option>
                }
            </app-select>
            <button
                ripple
                type="button"
                class="space-x-2"
                uploads
                (click)="showUploadHistory()"
            >
                <icon>schedule</icon>
                {{ 'COMMON.UPLOAD_HISTORY' | translate }}
            </button>
            <a
                ripple
                type="button"
                target="_blank"
                rel="noopener noreferrer"
                report
                [href]="github_link | safe: 'url'"
                class="gap-2"
            >
                <img
                    alt="Github Icon"
                    [src]="github_icon() | safe: 'resource'"
                    class="m-1 flex h-5 max-w-5 items-center justify-center overflow-hidden text-xs"
                />
                <div>{{ 'COMMON.REPORT_ISSUE' | translate }}</div>
            </a>
            <button
                ripple
                type="button"
                logout
                class="space-x-2"
                (click)="logout()"
            >
                <icon>logout</icon>
                {{ 'COMMON.LOGOUT' | translate }}
            </button>
        </div>
    `,
    styles: [
        `
            .user-menu {
                margin: 0.5rem;
                width: min(19rem, calc(100vw - 2rem));
                font-size: var(--control-text);
            }
            :is([type='button'], label[dark-mode], .language) {
                display: flex;
                align-items: center;
                min-height: var(--control-height);
                padding: 4px var(--control-padding);
                font-size: var(--control-text);
                width: 100%;
                border-radius: var(--control-radius);
            }
            :is([type='button'], label, .language):hover,
            .language[aria-expanded='true'] {
                background: var(--inset);
            }
            icon {
                font-size: var(--icon-size);
                margin-inline-end: 0.5rem;
            }
            @media (max-width: 40rem) {
                .user-menu {
                    margin-inline: 4px;
                    width: calc(100vw - 16px);
                }
            }
            .language:focus-visible {
                outline: 2px solid var(--focus);
                outline-offset: -2px;
            }
            app-select-trigger,
            .language-option {
                display: flex;
                align-items: center;
                white-space: normal;
                overflow-wrap: anywhere;
            }
            app-select-trigger bdi {
                margin-inline-start: auto;
                padding-inline-start: 8px;
                color: var(--muted);
                font-weight: 500;
            }
            .language-option {
                justify-content: space-between;
                gap: 8px;
                min-height: calc(var(--control-height) + 12px);
                padding-block: 4px;
                font-weight: 500;
                line-height: 1.3;
            }
            .language-option small {
                display: block;
                color: var(--muted);
                font: var(--font-caption);
            }
            .language-option icon {
                margin: 0;
            }
            fieldset {
                container-type: inline-size;
                margin: 8px 4px;
                padding-bottom: 12px;
                border-bottom: 1px solid var(--divider);
            }
            legend {
                padding-inline: 6px;
                margin-bottom: 6px;
                color: var(--muted);
                font: var(--font-label);
            }
            .density-options {
                display: grid;
                grid-template-columns: repeat(3, minmax(0, 1fr));
                gap: 2px;
                padding: 3px;
                background: var(--inset);
                border-radius: calc(var(--control-radius) + 3px);
                box-shadow: var(--shadow-inset);
            }
            /* Keep each option on one line when the user enlarges text. */
            @container (width < 16rem) {
                .density-options {
                    grid-template-columns: 1fr;
                }
            }
            .density-options label {
                display: grid;
                place-items: center;
                margin: 0;
                font-size: var(--control-text);
                min-height: var(--control-height);
                border: 1px solid transparent;
                border-radius: var(--control-radius);
                cursor: pointer;
                text-align: center;
                overflow-wrap: anywhere;
                font-weight: 500;
            }
            .density-options label:hover {
                background: var(--surface);
            }
            .density-options label:has(:checked) {
                background: var(--tint);
                color: var(--accent);
                border-color: currentColor;
            }
            .density-options label:has(:focus-visible) {
                outline: 2px solid var(--focus);
                outline-offset: 1px;
            }
            @media (forced-colors: active) {
                .density-options label:has(:checked) {
                    text-decoration: underline;
                }
            }
        `,
    ],
    imports: [
        TranslatePipe,
        IconComponent,
        SelectComponent,
        SelectTriggerDirective,
        OptionComponent,
        RouterModule,
        SafePipe,
        FormsModule,
    ],
})
export class UserMenuTooltipComponent implements OnInit {
    private _settings = inject(SettingsService);
    public readonly languages = LANGUAGES;
    // The page language reflects the translations that loaded, including fallbacks.
    private readonly _page_language =
        document.documentElement.lang.split('-')[0];
    public readonly active_language =
        LANGUAGES.find((language) => language.lang === this._page_language) ??
        LANGUAGES[0];

    public readonly display = inject(DisplayDensityService);
    public readonly densities = [
        { id: 'compact', label: 'COMMON.DENSITY_COMPACT' },
        { id: 'standard', label: 'COMMON.DENSITY_STANDARD' },
        { id: 'touch', label: 'COMMON.DENSITY_TOUCH' },
    ] as const;

    public readonly github_icon = signal('');
    /** Whether dark mode is enabled */
    public get dark_mode(): boolean {
        return this._settings.get('theme') === 'dark';
    }
    public set dark_mode(state: boolean) {
        const theme = state ? 'dark' : 'light';
        this._settings.setTheme(theme);
        this.github_icon.set(
            theme === 'dark'
                ? 'assets/img/GitHub_dark.svg'
                : 'assets/img/GitHub_light.svg',
        );
    }

    public get github_link() {
        const title = `Issue on page`;
        const description = issueDescription(
            VERSION.hash,
            format(VERSION.time, 'dd MMM yyyy, h:mm a'),
        );
        return `https://github.com/PlaceOS/backoffice/issues/new?title=${encodeURIComponent(
            title,
        )}&body=${encodeURIComponent(description)}&labels=bug`;
    }

    public ngOnInit() {
        this.github_icon.set(
            this._settings.get('theme') === 'dark'
                ? 'assets/img/GitHub_dark.svg'
                : 'assets/img/GitHub_light.svg',
        );
    }

    public setLanguage(language: Language) {
        if (language === this.active_language) return;
        localStorage.setItem('BACKOFFICE.locale', language.id);

        // A language in a deep link takes precedence over storage on reload.
        const url = new URL(location.href);
        if (url.searchParams.has('lang'))
            url.searchParams.set('lang', language.id);
        const query = url.hash.indexOf('?');
        if (query >= 0) {
            const params = new URLSearchParams(url.hash.slice(query + 1));
            if (params.has('lang')) {
                params.set('lang', language.id);
                url.hash = url.hash.slice(0, query + 1) + params;
            }
        }
        if (url.href !== location.href)
            history.replaceState(history.state, '', url);
        location.reload();
    }

    public logout() {
        logout();
    }

    public showUploadHistory() {
        this._settings.post('show_upload_manager', true);
    }
}
