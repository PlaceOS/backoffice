import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { format } from 'date-fns';
import { VERSION } from '../../env/version';
import { DisplayDensityService } from '../common/display-density.service';
import { issueDescription } from '../common/general';
import { i18n, LocaleService } from '../common/locale.service';
import { logout } from '../common/placeos';
import { SettingsService } from '../common/settings.service';
import { MENU_POSITIONS_ABOVE } from './controls/overlay';
import { IconComponent } from './icon.component';
import { SafePipe } from './pipes/safe.pipe';
import { TranslatePipe } from './translate.pipe';

@Component({
    selector: 'user-menu-tooltip',
    template: `
        <div
            class="user-menu border-rim bg-surface m-2 max-h-[calc(100dvh-2rem)] overflow-auto rounded-lg border p-1 shadow-(--shadow-floating)"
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
            @if (languages().length > 1) {
                <button
                    ripple
                    type="button"
                    [cdkMenuTriggerFor]="lang_menu"
                    [cdkMenuPosition]="lang_menu_position"
                >
                    <icon>language</icon>
                    <div class="flex-1 text-left">
                        {{ 'COMMON.LANGUAGE' | translate }}
                    </div>
                    <div
                        class="bg-base-200 max-w-24 truncate rounded-sm px-2 py-1 text-sm"
                    >
                        {{ active_lang.name }}
                    </div>
                </button>
            }
            <ng-template #lang_menu>
                <div cdkMenu>
                    @for (language of languages(); track language) {
                        <button
                            cdkMenuItem
                            class="w-60"
                            (click)="setLanguage(language.id)"
                        >
                            <div
                                class="flex w-full items-center justify-between space-x-4"
                            >
                                <div>{{ language.name }}</div>
                                <div>{{ language.flag }}</div>
                            </div>
                        </button>
                    }
                </div>
            </ng-template>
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
                width: min(19rem, calc(100vw - 2rem));
                font-size: var(--control-text);
            }
            :is([type='button'], label[dark-mode]) {
                display: flex;
                align-items: center;
                min-height: var(--control-height);
                padding: 4px var(--control-padding);
                font-size: var(--control-text);
                width: 100%;
                border-radius: var(--control-radius);
            }
            :is([type='button'], label):hover {
                background: var(--inset);
            }
            icon {
                font-size: var(--icon-size);
                margin-inline-end: 0.5rem;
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
        CdkMenu,
        CdkMenuItem,
        CdkMenuTrigger,
        RouterModule,
        SafePipe,
        FormsModule,
    ],
})
export class UserMenuTooltipComponent implements OnInit {
    private _settings = inject(SettingsService);
    private _locale = inject(LocaleService);

    public readonly display = inject(DisplayDensityService);
    public readonly densities = [
        { id: 'compact', label: 'COMMON.DENSITY_COMPACT' },
        { id: 'standard', label: 'COMMON.DENSITY_STANDARD' },
        { id: 'touch', label: 'COMMON.DENSITY_TOUCH' },
    ] as const;

    public readonly github_icon = signal('');
    /** Opens the language menu above its button, and below when no space */
    public readonly lang_menu_position = MENU_POSITIONS_ABOVE;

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

    public lang = 'en';
    public readonly languages = signal([]);

    public get active_lang() {
        return (
            this.languages().find((_) => _.id === this.lang) || {
                id: 'en',
                name: 'English',
            }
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
        this.lang = this._locale.locale;
        this.languages.set([
            { id: 'en', name: i18n('COMMON.LANG_ENGLISH'), flag: '🇬🇧' },
            { id: 'jp', name: i18n('COMMON.LANG_JAPANESE'), flag: '🇯🇵' },
            { id: 'fr', name: i18n('COMMON.LANG_FRENCH'), flag: '🇫🇷' },
            { id: 'es', name: i18n('COMMON.LANG_SPANISH'), flag: '🇪🇸' },
            { id: 'ar', name: i18n('COMMON.LANG_ARABIC'), flag: '' },
        ]);
        this.github_icon.set(
            this._settings.get('theme') === 'dark'
                ? 'assets/img/GitHub_dark.svg'
                : 'assets/img/GitHub_light.svg',
        );
    }

    public setLanguage(lang: string) {
        this._locale.setLocale(lang);
        localStorage.setItem('BACKOFFICE.locale', lang);
        this.languages.set([
            { id: 'en', name: i18n('COMMON.LANG_ENGLISH'), flag: '🇬🇧' },
            { id: 'jp', name: i18n('COMMON.LANG_JAPANESE'), flag: '🇯🇵' },
            { id: 'fr', name: i18n('COMMON.LANG_FRENCH'), flag: '🇫🇷' },
            { id: 'es', name: i18n('COMMON.LANG_SPANISH'), flag: '🇪🇸' },
            { id: 'ar', name: i18n('COMMON.LANG_ARABIC'), flag: '' },
        ]);
        setTimeout(() => location.reload(), 100);
    }

    public logout() {
        logout();
    }

    public showUploadHistory() {
        this._settings.post('show_upload_manager', true);
    }
}
