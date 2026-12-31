import { AsyncPipe } from '@angular/common';
import {
    Component,
    ElementRef,
    inject,
    Injector,
    viewChild,
} from '@angular/core';
import { refocusIfLost } from '../common/focus';
import { ActiveItemService } from '../common/item.service';
import { SpinnerComponent } from '../ui/controls/spinner.component';
import { TooltipDirective } from '../ui/controls/tooltip.directive';
import { SettingsFormComponent } from '../ui/forms/settings-form.component';
import { IconComponent } from '../ui/icon.component';
import { ItemTimestampsComponent } from '../ui/item-timestamps.component';
import { MarkdownPipe } from '../ui/pipes/markdown.pipe';
import { TranslatePipe } from '../ui/translate.pipe';
import { SystemStateService } from './system-state.service';

@Component({
    selector: 'system-about',
    template: `
        <div class="p-4">
            <section class="flex flex-col gap-2">
                <dl
                    class="record-fields"
                    item-timestamps
                    [created_at]="item().created_at"
                    [updated_at]="item().updated_at"
                >
                    @if (item()?.support_url) {
                        <dt>
                            {{ 'SYSTEMS.SUPPORT_URL' | translate }}
                        </dt>
                        <dd>
                            <a
                                class="underline select-all"
                                [href]="item()?.support_url"
                                target="_blank"
                            >
                                {{ item()?.support_url }}
                            </a>
                        </dd>
                    }
                    @if (item()?.email) {
                        <dt>
                            {{ 'SYSTEMS.BOOKABLE' | translate }}
                        </dt>
                        <dd class="select-text">
                            {{
                                (item()?.bookable
                                    ? 'COMMON.TRUE'
                                    : 'COMMON.FALSE'
                                ) | translate
                            }}
                        </dd>
                    }
                    @if (item()?.signage) {
                        <dt>
                            {{ 'SYSTEMS.SIGNAGE' | translate }}
                        </dt>
                        <dd class="select-text">
                            {{ 'COMMON.TRUE' | translate }}
                        </dd>
                    }
                    @if (item()?.public !== undefined) {
                        <dt>
                            {{ 'SYSTEMS.PUBLIC' | translate }}
                        </dt>
                        <dd class="select-text">
                            {{
                                (item()?.public
                                    ? 'COMMON.TRUE'
                                    : 'COMMON.FALSE'
                                ) | translate
                            }}
                        </dd>
                    }
                    @if (item()?.code) {
                        <dt>
                            {{ 'SYSTEMS.CODE' | translate }}
                        </dt>
                        <dd class="select-text">{{ item()?.code }}</dd>
                    }
                    @if (item()?.security_groups?.length) {
                        <dt>
                            {{ 'SYSTEMS.SECURITY_GROUPS' | translate }}
                        </dt>
                        <dd class="flex flex-wrap gap-1">
                            @for (
                                group of item()?.security_groups;
                                track group
                            ) {
                                <span tag class="whitespace-normal select-text">
                                    {{ group }}
                                </span>
                            }
                        </dd>
                    }
                    @if (item()?.email) {
                        <dt>
                            {{ 'SYSTEMS.EMAIL' | translate }}
                        </dt>
                        <dd>
                            <a
                                class="underline select-all"
                                [href]="'mailto:' + item()?.email"
                                target="_blank"
                                >{{ item()?.email }}</a
                            >
                        </dd>
                    }
                    @if (item()?.capacity) {
                        <dt>
                            {{ 'SYSTEMS.CAPACITY' | translate }}
                        </dt>
                        <dd class="select-text">{{ item()?.capacity }}</dd>
                    }
                    @if (item()?.map_id) {
                        <dt>
                            {{ 'SYSTEMS.MAP_ID' | translate }}
                        </dt>
                        <dd class="value mono select-text">
                            {{ item()?.map_id }}
                        </dd>
                    }
                    @if (item()?.installed_ui_devices) {
                        <dt>
                            {{ 'SYSTEMS.PANEL_COUNT' | translate }}
                        </dt>
                        <dd class="select-text">
                            {{ item()?.installed_ui_devices }}
                        </dd>
                    }
                    @if (item()?.timezone) {
                        <dt>
                            {{ 'COMMON.TIMEZONE' | translate }}
                        </dt>
                        <dd class="select-text">{{ item()?.timezone }}</dd>
                    }
                </dl>
                <div
                    class="border-divider flex items-center gap-2 rounded-lg border px-4 py-3"
                >
                    <h3 class="section-heading flex-1">
                        {{ 'SYSTEMS.CONTROLS' | translate }}
                    </h3>
                    <button
                        icon
                        default
                        start
                        ripple
                        (click)="start()"
                        [appTooltip]="'SYSTEMS.START' | translate"
                    >
                        <icon>play_arrow</icon>
                    </button>
                    <button
                        icon
                        default
                        error
                        stop
                        ripple
                        (click)="stop()"
                        [appTooltip]="'SYSTEMS.STOP' | translate"
                    >
                        <icon>stop</icon>
                    </button>
                </div>
            </section>
            @if (item()?.description) {
                <hr class="text-base-300 my-4" />
                <div class="border-divider w-full rounded-lg border">
                    <h3 class="section-heading px-4 pt-4">
                        {{ 'COMMON.FIELD_DESCRIPTION' | translate }}
                    </h3>
                    <div
                        class="markdown selectable w-full overflow-auto p-4 text-sm"
                        [innerHTML]="item()?.description | markdown | async"
                    ></div>
                </div>
            }
            <hr class="text-base-300 my-4" />
            @let other_settings_value = other_settings();
            <!-- The settings editor is large, so it loads with the settings -->
            @defer (on immediate) {
                @if (settings() && other_settings_value) {
                    <section
                        #settings_section
                        tabindex="-1"
                        class="outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid"
                    >
                        <a-settings-form
                            [id]="item()?.id"
                            [merge]="true"
                            [settings]="settings()"
                            [merge_settings]="other_settings_value || []"
                        />
                    </section>
                } @else if (settings_error()) {
                    <div
                        role="alert"
                        class="flex flex-col items-center gap-4 p-8"
                    >
                        <p>{{ 'COMMON.SETTINGS_LOAD_ERROR' | translate }}</p>
                        <button
                            btn
                            type="button"
                            [attr.aria-busy]="settings_retrying()"
                            [attr.aria-disabled]="settings_retrying()"
                            (click)="retrySettings()"
                        >
                            {{ 'COMMON.RETRY' | translate }}
                        </button>
                    </div>
                } @else {
                    <div class="flex flex-col items-center justify-center p-8">
                        <app-spinner class="mb-4" [diameter]="32" />
                        <p>{{ 'SYSTEMS.LOADING_SETTINGS' | translate }}</p>
                    </div>
                }
            } @placeholder {
                <div class="flex flex-col items-center justify-center p-8">
                    <app-spinner class="mb-4" [diameter]="32" />
                    <p>{{ 'SYSTEMS.LOADING_SETTINGS' | translate }}</p>
                </div>
            }
        </div>
    `,
    styles: [
        `
            :host {
                height: 100%;
                width: 100%;
            }
        `,
    ],
    imports: [
        SpinnerComponent,
        TooltipDirective,
        ItemTimestampsComponent,
        TranslatePipe,
        MarkdownPipe,
        SettingsFormComponent,
        IconComponent,
        AsyncPipe,
    ],
})
export class SystemAboutComponent {
    private _service = inject(SystemStateService);
    private _item_service = inject(ActiveItemService);
    /** Whether the settings failed to load */
    public readonly settings_error = this._item_service.settings_error;
    private readonly _settings_section =
        viewChild<ElementRef<HTMLElement>>('settings_section');
    private readonly _injector = inject(Injector);

    /** Retry the settings. Focus moves from Retry to the settings that load. */
    public async retrySettings() {
        if (!(await this._item_service.retrySettings())) return;
        refocusIfLost(
            this._injector,
            () => this._settings_section()?.nativeElement,
        );
    }
    public readonly settings_retrying = this._item_service.settings_retrying;

    /** List of settings for associated modules, drivers and zones */
    public readonly other_settings = this._service.associated_settings;

    public readonly start = () => this._service.startSystem();
    public readonly stop = () => this._service.stopSystem();

    public readonly item = this._service.item;
    public readonly settings = this._service.settings;
}
