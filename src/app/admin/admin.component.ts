import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { Component, OnInit, computed, inject } from '@angular/core';

import { Router, RouterModule } from '@angular/router';
import { extensionsForItem } from '../common/api';
import { PlaceDebugService } from '../common/debug.service';
import { ActiveItemService } from '../common/item.service';
import { i18n } from '../common/locale.service';
import { mediaQuery } from '../common/media-query';
import {
    canReconcile,
    isClusterOnlySectionHidden,
} from '../common/organisation-access';
import { SettingsService } from '../common/settings.service';
import { ProgressBarComponent } from '../ui/controls/progress-bar.component';
import { DebugOutputComponent } from '../ui/debug-output.component';
import { IconComponent } from '../ui/icon.component';
import { ItemTab } from '../ui/item-tablist.component';
import { SidebarMenuComponent } from '../ui/sidebar-menu.component';
import { TranslatePipe } from '../ui/translate.pipe';

@Component({
    selector: 'app-engine',
    template: `
        <div
            class="divide-divider bg-surface absolute inset-0 flex items-center divide-y sm:divide-x sm:divide-y-0"
        >
            <sidebar-menu #menu class="sm:h-full" />
            <div
                class="flex h-full w-px flex-1 flex-col overflow-hidden"
                [inert]="menu.open()"
            >
                @if (!desktop()) {
                    <div
                        class="border-divider flex items-center gap-2 border-b p-2 sm:hidden"
                    >
                        <button
                            icon
                            ripple
                            #menu_button
                            (click)="menu.show(menu_button)"
                            [attr.aria-label]="'COMMON.MENU' | translate"
                        >
                            <icon>menu</icon>
                        </button>
                        <button
                            btn
                            ripple
                            class="inverse min-w-0 flex-1 gap-2"
                            [cdkMenuTriggerFor]="sections"
                        >
                            <span class="flex-1 truncate text-left">{{
                                'COMMON.MANAGE' | translate
                            }}</span>
                            <icon>expand_more</icon>
                        </button>
                        <ng-template #sections>
                            <div
                                cdkMenu
                                class="max-h-[75dvh] w-72 max-w-[calc(100vw-2rem)] overflow-auto"
                            >
                                @for (item of tab_list(); track item.id) {
                                    <button
                                        cdkMenuItem
                                        (cdkMenuItemTriggered)="
                                            openSection(item)
                                        "
                                        [attr.aria-current]="
                                            currentSection(item) ? 'page' : null
                                        "
                                        [class.bg-tint]="currentSection(item)"
                                    >
                                        <icon
                                            class="mr-2 text-2xl"
                                            [icon]="item.icon"
                                        />
                                        {{ item.name }}
                                    </button>
                                }
                            </div>
                        </ng-template>
                    </div>
                }
                <div class="z-0 flex h-1/2 flex-1">
                    <nav
                        admin-nav
                        class="border-divider relative z-10 hidden h-full w-56 shrink-0 space-y-1 overflow-auto border-r px-2 py-4 sm:block"
                        [attr.aria-label]="'COMMON.MANAGE' | translate"
                    >
                        @for (item of tab_list(); track item.id) {
                            <a
                                btn
                                ripple
                                class="clear hover:bg-inset w-full text-left focus-visible:-outline-offset-2"
                                [routerLink]="'/admin/' + item.id"
                                [queryParams]="item.query || {}"
                                routerLinkActive="bg-tint! text-accent"
                                ariaCurrentWhenActive="page"
                                [attr.aria-label]="item.name"
                            >
                                <div class="flex w-full items-center space-x-2">
                                    <icon class="text-xl" [icon]="item.icon" />
                                    <span class="hidden sm:block">{{
                                        item.name
                                    }}</span>
                                </div>
                            </a>
                        }
                    </nav>
                    <main
                        id="main-content"
                        tabindex="-1"
                        page-transition
                        class="section-scroll relative z-0 h-full w-1/2 flex-1 overflow-auto outline-none"
                    >
                        <div class="section-progress">
                            <app-progress-bar floating mode="indeterminate" />
                        </div>
                        <router-outlet />
                    </main>
                </div>
                @if (debug_position() === 'below') {
                    <app-debug-output below />
                }
            </div>
            @if (debug_position() === 'side') {
                <app-debug-output
                    side
                    [inert]="menu.open()"
                    class="h-full max-w-120"
                />
            }
        </div>
    `,
    styles: [
        `
            a[aria-current] {
                font-weight: 550;
            }
            a:not([aria-current]) icon {
                color: var(--muted);
            }
            @media (forced-colors: active) {
                a[aria-current] {
                    text-decoration: underline;
                }
            }
            :host {
                display: flex;
                flex-direction: column;
                width: 100%;
                height: 100%;
            }
        `,
    ],
    imports: [
        CdkMenu,
        CdkMenuItem,
        CdkMenuTrigger,
        ProgressBarComponent,
        TranslatePipe,
        DebugOutputComponent,
        IconComponent,
        SidebarMenuComponent,
        RouterModule,
    ],
})
export class PlaceComponent implements OnInit {
    private readonly _router = inject(Router);

    public currentSection(item: ItemTab) {
        return this._router.isActive('/admin/' + item.id, {
            paths: 'subset',
            queryParams: 'ignored',
            matrixParams: 'ignored',
            fragment: 'ignored',
        });
    }

    public openSection(item: ItemTab) {
        void this._router.navigate(['/admin/' + item.id], {
            queryParams: item.query,
        });
    }

    private _settings = inject(SettingsService);
    private _service = inject(ActiveItemService);
    private _debug = inject(PlaceDebugService);

    public readonly desktop = mediaQuery('(min-width: 40rem)');
    public readonly debug_position = this._debug.position;

    public readonly tab_list = computed(() =>
        (
            [
                {
                    id: 'about',
                    name: i18n('ADMIN.TAB_ABOUT'),
                    icon: { content: 'info' },
                },
                ...(canReconcile()
                    ? [
                          {
                              id: 'reconciliation',
                              name: i18n('ADMIN.TAB_RECONCILIATION'),
                              icon: { content: 'rule' },
                          },
                      ]
                    : []),
                {
                    id: 'database',
                    name: i18n('ADMIN.TAB_DATABASE'),
                    icon: { content: 'database' },
                },
                {
                    id: 'clusters',
                    name: i18n('ADMIN.TAB_CLUSTERS'),
                    icon: { content: 'dns' },
                },
                {
                    id: 'edge',
                    name: i18n('ADMIN.TAB_EDGES'),
                    icon: { content: 'network_node' },
                },
                {
                    id: 'interfaces',
                    name: i18n('ADMIN.TAB_INTERFACES'),
                    icon: { content: 'web' },
                },
                {
                    id: 'brokers',
                    name: i18n('ADMIN.TAB_MQTT_BROKERS'),
                    icon: { content: 'sensors' },
                },
                {
                    id: 'staff-api',
                    name: i18n('ADMIN.TAB_TENANT_CONFIG'),
                    icon: { content: 'api' },
                },
                {
                    id: 'resource-imports',
                    name: i18n('ADMIN.TAB_RESOURCE_IMPORTS'),
                    icon: { content: 'publish' },
                },
                {
                    id: 'extensions',
                    name: i18n('ADMIN.TAB_EXTENSIONS'),
                    icon: { content: 'webhook' },
                },
                {
                    id: 'api-keys',
                    name: i18n('ADMIN.TAB_API_KEYS'),
                    icon: { content: 'key' },
                },
                {
                    id: 'device-proxies',
                    name: i18n('ADMIN.TAB_DEVICE_PROXIES'),
                    icon: { content: 'settings_ethernet' },
                },
                {
                    id: 'schemas',
                    name: i18n('ADMIN.TAB_CUSTOM_SCHEMAS'),
                    icon: { content: 'list' },
                },
                {
                    id: 'upload-storage',
                    name: i18n('ADMIN.TAB_UPLOAD_STORAGE'),
                    icon: { content: 'cloud_upload' },
                },
                {
                    id: 'upload-library',
                    name: i18n('ADMIN.TAB_UPLOADS_LIBRARY'),
                    icon: { content: 'photo_album' },
                },
                {
                    id: 'signage-ai',
                    name: i18n('ADMIN.TAB_SIGNAGE_AI'),
                    icon: { content: 'auto_awesome' },
                },
                {
                    id: 'signage-plugins',
                    name: i18n('ADMIN.TAB_SIGNAGE_PLUGINS'),
                    icon: { content: 'display_settings' },
                },
                {
                    id: 'build-jobs',
                    name: i18n('ADMIN.TAB_BUILD_JOBS'),
                    icon: { content: 'laps' },
                },
            ] as ItemTab[]
        )
            .filter(({ id }) => !isClusterOnlySectionHidden(id))
            .concat(extensionsForItem(this._service.item(), 'admin')),
    );

    public async ngOnInit() {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        this._settings.title = i18n('ADMIN.TITLE');
    }
}
