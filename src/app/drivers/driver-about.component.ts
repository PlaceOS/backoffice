import { AsyncPipe } from '@angular/common';
import {
    Component,
    ElementRef,
    inject,
    Injector,
    viewChild,
} from '@angular/core';
import { RouterModule } from '@angular/router';
import { copyText } from '../common/clipboard';
import { refocusIfLost } from '../common/focus';
import { ActiveItemService } from '../common/item.service';
import { i18n } from '../common/locale.service';
import { SpinnerComponent } from '../ui/controls/spinner.component';
import { TooltipDirective } from '../ui/controls/tooltip.directive';
import { SettingsFormComponent } from '../ui/forms/settings-form.component';
import { IconComponent } from '../ui/icon.component';
import { ItemTimestampsComponent } from '../ui/item-timestamps.component';
import { MarkdownPipe } from '../ui/pipes/markdown.pipe';
import { ResourceNamePipe } from '../ui/pipes/resource-name.pipe';
import { TranslatePipe } from '../ui/translate.pipe';
import { DriverStateService } from './driver-state.service';

@Component({
    selector: 'driver-about',
    template: `
        <div class="p-4">
            <section class="mb-4 grid gap-3 xl:grid-cols-2">
                <div class="min-w-0">
                    <dl
                        class="record-fields"
                        item-timestamps
                        [created_at]="item().created_at"
                        [updated_at]="item().updated_at"
                    >
                        @if (item().default_uri) {
                            <dt>
                                {{ 'DRIVERS.DEFAULT_URI' | translate }}
                            </dt>
                            <dd class="underline select-all">
                                <a
                                    class="mono block w-full text-sm"
                                    [href]="item().default_uri"
                                    target="_blank"
                                    >{{ item().default_uri }}</a
                                >
                            </dd>
                        }
                        @if (item().default_port) {
                            <dt>
                                {{ 'DRIVERS.DEFAULT_PORT' | translate }}
                            </dt>
                            <dd class="mono text-sm select-text">
                                {{ item().default_port }}
                            </dd>
                        }
                        <dt>
                            {{ 'REPOS.SINGULAR' | translate }}
                        </dt>
                        <dd>
                            <a
                                [routerLink]="[
                                    '/repositories',
                                    item().repository_id,
                                    'about',
                                ]"
                                class="text-sm underline select-text"
                            >
                                {{
                                    (item().repository_id
                                        | resourceName: 'repository'
                                        | async) || item().repository_id
                                }}</a
                            >
                        </dd>
                        <dt>
                            {{ 'DRIVERS.MODULE_NAME' | translate }}
                        </dt>
                        <dd class="mono text-sm select-text">
                            {{ item()?.module_name }}
                        </dd>
                    </dl>
                </div>
                <div class="@container min-w-0">
                    <dl class="record-fields">
                        <dt>
                            {{ 'COMMON.GIT_COMMIT' | translate }}
                        </dt>
                        <dd class="flex items-center">
                            @if (item().commit; as commit) {
                                <button
                                    ripple
                                    type="button"
                                    [appTooltip]="commit"
                                    [attr.aria-label]="
                                        ('COMMON.COPY' | translate) +
                                        ' ' +
                                        commit
                                    "
                                    (click)="copyCommit(commit)"
                                >
                                    <code
                                        class="inline-block max-w-full text-xs select-all"
                                    >
                                        {{ commit }}
                                    </code>
                                </button>
                            } @else {
                                —
                            }
                        </dd>
                        <dt>
                            {{ 'DRIVERS.FILENAME' | translate }}
                        </dt>
                        <dd class="flex items-center">
                            <div
                                class="mono text-sm select-text"
                                [appTooltip]="item().file_name"
                            >
                                {{ item().file_name }}
                            </div>
                        </dd>
                    </dl>
                    <div
                        role="group"
                        [attr.aria-label]="'COMMON.ACTIONS' | translate"
                        class="mt-2 flex flex-wrap gap-2 @max-[17rem]:flex-col"
                    >
                        <button
                            btn
                            ripple
                            type="button"
                            class="inverse flex-auto"
                            (click)="updateDriver()"
                        >
                            <icon
                                compact
                                class="hidden text-lg @min-[22rem]:block"
                                >update</icon
                            >
                            {{ 'COMMON.UPDATE' | translate }}
                        </button>
                        <button
                            btn
                            ripple
                            type="button"
                            class="inverse flex-auto"
                            (click)="recompile()"
                        >
                            <icon
                                compact
                                class="hidden text-lg @min-[22rem]:block"
                                >build</icon
                            >
                            {{ 'DRIVERS.RECOMPILE' | translate }}
                        </button>
                        <button
                            btn
                            ripple
                            type="button"
                            class="inverse flex-auto"
                            (click)="reload()"
                        >
                            <icon
                                compact
                                class="hidden text-lg @min-[22rem]:block"
                                >refresh</icon
                            >
                            {{ 'DRIVERS.RELOAD' | translate }}
                        </button>
                    </div>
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
            <hr class="my-4" />
            @if (item().settings) {
                <section
                    #settings_section
                    tabindex="-1"
                    class="outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid"
                >
                    <a-settings-form
                        [merge]="true"
                        [id]="item().id"
                        [settings]="item().settings"
                    />
                </section>
            } @else if (settings_error()) {
                <div role="alert" class="flex flex-col items-center gap-4 p-8">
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
                <div class="flex flex-col items-center justify-center">
                    <app-spinner class="mb-4" diameter="48" />
                    <p>{{ 'DRIVERS.LOADING_SETTINGS' | translate }}</p>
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

            label {
                width: 6rem;
            }
        `,
    ],
    imports: [
        SpinnerComponent,
        TooltipDirective,
        ItemTimestampsComponent,
        IconComponent,
        TranslatePipe,
        SettingsFormComponent,
        MarkdownPipe,
        ResourceNamePipe,
        RouterModule,
        AsyncPipe,
    ],
})
export class DriverAboutComponent {
    private _service = inject(DriverStateService);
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

    public readonly updateDriver = () => this._service.updateDriver();
    public readonly recompile = () => this._service.recompileDriver();
    public readonly reload = () => this._service.reloadDriver();

    public readonly item = this._service.item;
    public copyCommit(commit: string): void {
        void copyText(commit, i18n('COMMON.COMMIT_HASH_COPIED'));
    }
}
