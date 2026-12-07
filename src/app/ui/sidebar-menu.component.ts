import {
    afterEveryRender,
    Component,
    computed,
    ElementRef,
    inject,
    model,
    OnInit,
    signal,
    viewChild,
} from '@angular/core';
import {
    NavigationCancel,
    NavigationEnd,
    NavigationError,
    RouteConfigLoadEnd,
    RouteConfigLoadStart,
    Router,
    RouterModule,
} from '@angular/router';

import { Dialog } from '@angular/cdk/dialog';
import { AsyncHandler } from '../common/async-handler.class';
import { ActiveItemService } from '../common/item.service';
import {
    hasOrganisationPicker,
    selected_organisation,
    selectionRequired,
    switchOrganisation,
} from '../common/organisation-access';
import { backofficeConfig } from '../common/placeos';
import { SettingsService } from '../common/settings.service';
import {
    canAccessSection,
    selected_support_group,
    support_groups,
} from '../common/support-access';
import { ApplicationIcon } from '../common/types';
import { BackofficeUsersService } from '../users/users.service';
import {
    ApplicationPickerTooltipComponent,
    loadApplications,
    sidebar_applications,
} from './application-picker-tooltip.component';
import { TooltipDirective } from './controls/tooltip.directive';
import { CustomTooltipComponent } from './custom-tooltip.component';
import { DebugInfoComponent } from './debug-info.component';
import { IconComponent } from './icon.component';
import { OrganisationPickerComponent } from './organisation-picker.component';
import { SkipToContentComponent } from './skip-to-content.component';
import { SupportGroupPickerComponent } from './support-group-picker.component';
import { TranslatePipe } from './translate.pipe';
import { UserAvatarComponent } from './user-avatar.component';
import { UserMenuTooltipComponent } from './user-menu-tooltip.component';

/** Offset and height of the active link in the menu */
interface IndicatorPlace {
    top: number;
    height: number;
    visible: boolean;
    /**
     * False for the first render of a menu. The browser styles a new
     * highlight before its place binding applies, so with a transition it
     * would slide in from the top
     */
    animate: boolean;
}

/**
 * Each feature page has its own menu. A new menu starts the highlight at the
 * last place, so it slides from the old link to the new one.
 */
let last_indicator: IndicatorPlace = {
    top: 0,
    height: 0,
    visible: false,
    animate: false,
};

@Component({
    selector: 'sidebar-menu',
    template: `
        <!-- Close the mobile menu so the content it skips to is visible -->
        <skip-to-content (click)="open.set(false)" />
        <div
            sidebar-menu
            class="bg-base-200 pointer-events-none absolute inset-0 z-40 hidden h-full flex-col justify-between sm:pointer-events-auto sm:relative sm:inset-auto sm:z-10 sm:flex"
            [class.compact]="compact()"
            [class.sm:w-52]="!compact()"
            [class.!flex]="open()"
            [class.open]="open()"
            [class.pointer-events-auto!]="open()"
        >
            <nav
                class="flex h-1/2 flex-1 flex-col items-center space-y-2"
                [attr.aria-label]="'COMMON.MAIN_MENU' | translate"
            >
                <a
                    [routerLink]="['/']"
                    class="font-heading mt-4 ml-16 text-4xl sm:mb-2 sm:ml-0"
                    [style.width]="compact() ? 'auto' : 'calc(100%-2rem)'"
                >
                    <div [class.sm:hidden]="compact()">
                        Place<span class="font-heading text-primary">OS</span>
                    </div>
                    <img
                        src="assets/img/placeos-icon.svg"
                        class="hidden h-12 w-12"
                        [class.sm:block]="compact()"
                        alt="PlaceOS logo"
                    />
                </a>
                @if (has_organisation_picker()) {
                    <button
                        ripple
                        type="button"
                        data-testid="organisation-switcher"
                        class="border-base-300 hover:bg-base-100 mx-auto flex w-[calc(100%-1rem)] items-center gap-2 rounded border p-2 text-left"
                        [class.justify-center]="compact()"
                        [class.border-warning]="selection_required()"
                        [attr.aria-label]="
                            (organisation_label() | translate) +
                            ', ' +
                            ('ORGANISATIONS.SWITCH' | translate)
                        "
                        [appTooltip]="organisation_label() | translate"
                        appTooltipPosition="right"
                        (click)="openOrganisationPicker()"
                    >
                        <icon class="text-xl" [class.text-warning]="selection_required()">{{
                            selection_required() ? 'warning' : 'corporate_fare'
                        }}</icon>
                        <span
                            class="min-w-0 flex-1 truncate text-sm"
                            [class.sm:hidden]="compact()"
                            >{{ organisation_label() | translate }}</span
                        >
                        <icon [class.sm:hidden]="compact()">unfold_more</icon>
                    </button>
                }
                <div
                    #link_list
                    class="relative isolate w-full flex-1 space-y-2 overflow-auto pb-2"
                >
                    <!-- Slides behind the links to the active link. The text
                         stays in place. It stays in the DOM when no link is
                         active, so it can slide from where it was. -->
                    <span
                        menu-indicator
                        aria-hidden="true"
                        [style.transform]="
                            'translateY(' + indicator().top + 'px)'
                        "
                        [style.height.px]="indicator().height"
                        [style.opacity]="indicator().visible ? 1 : 0"
                        [style.transition]="indicator().animate ? null : 'none'"
                    ></span>
                    @for (link of links; track $index) {
                        @if (!link.show_on || link.show_on()) {
                            @if (link.external) {
                                <a
                                    btn
                                    link
                                    ripple
                                    class="clear hover:bg-base-100 mx-auto w-[calc(100%-1rem)] text-left"
                                    [href]="link.external()"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    [appTooltip]="
                                        compact() ? (link.name | translate) : ''
                                    "
                                    appTooltipPosition="right"
                                    [attr.aria-label]="link.name | translate"
                                >
                                    <div
                                        class="flex w-full items-center space-x-2"
                                        [class.sm:justify-center]="compact()"
                                    >
                                        <icon
                                            class="text-xl"
                                            [class.sm:text-2xl]="compact()"
                                            [class.sm:mx-auto]="compact()"
                                            >{{ link.icon }}</icon
                                        >
                                        <p [class.sm:hidden]="compact()">
                                            {{ link.name | translate }}
                                        </p>
                                    </div>
                                </a>
                            } @else {
                                <a
                                    btn
                                    link
                                    ripple
                                    class="clear hover:bg-base-100 relative mx-auto w-[calc(100%-1rem)] text-left transition-colors"
                                    [routerLink]="[link.route]"
                                    routerLinkActive="text-secondary-content hover:bg-transparent!"
                                    ariaCurrentWhenActive="page"
                                    [appTooltip]="
                                        compact() ? (link.name | translate) : ''
                                    "
                                    appTooltipPosition="right"
                                    [attr.aria-label]="link.name | translate"
                                >
                                    <div
                                        class="flex w-full items-center space-x-2"
                                        [class.sm:justify-center]="compact()"
                                    >
                                        <icon
                                            class="text-xl transition-opacity"
                                            [class.sm:text-2xl]="compact()"
                                            [class.sm:mx-auto]="compact()"
                                            [class.sm:opacity-25]="
                                                compact() &&
                                                isRouteLoading(link.route)
                                            "
                                            >{{ link.icon }}</icon
                                        >
                                        <p [class.sm:hidden]="compact()">
                                            {{ link.name | translate }}
                                        </p>
                                        @if (isRouteLoading(link.route)) {
                                            <span
                                                role="status"
                                                aria-label="Loading page"
                                                class="ml-auto h-4 w-4 animate-spin rounded-full border-2 border-current/30 border-t-current sm:absolute sm:top-1/2 sm:ml-0 sm:-translate-y-1/2"
                                                [class.sm:left-1/2]="compact()"
                                                [class.sm:right-3]="!compact()"
                                                [class.sm:right-auto]="compact()"
                                                [class.sm:-translate-x-1/2]="
                                                    compact()
                                                "
                                            ></span>
                                        }
                                    </div>
                                </a>
                            }
                        }
                    }
                    <button
                        class="absolute top-1 left-1 sm:hidden"
                        icon
                        ripple
                        (click)="open.set(false)"
                     [attr.aria-label]="'COMMON.CLOSE' | translate">
                        <icon>close</icon>
                    </button>
                </div>
            </nav>
            @if (show_application_picker()) {
                <button
                    btn
                    link
                    ripple
                    customTooltip
                    class="clear hover:bg-base-100 mx-auto mb-2 w-[calc(100%-1rem)] text-left"
                    [content]="application_picker"
                    [appTooltip]="compact() ? 'Applications' : ''"
                    appTooltipPosition="right"
                    aria-label="Applications"
                    yPosition="bottom"
                >
                    <div
                        class="flex w-full items-center space-x-2"
                        [class.sm:justify-center]="compact()"
                    >
                        <icon
                            class="text-xl"
                            [class.sm:text-2xl]="compact()"
                            [class.sm:mx-auto]="compact()"
                            >apps</icon
                        >
                        <p [class.sm:hidden]="compact()">Applications</p>
                    </div>
                </button>
            }
            @if (support_groups().length) {
                <button ripple type="button"
                    class="hover:bg-base-100 flex min-h-14 items-center gap-2 border-t border-base-300 p-3 text-left"
                    [class.justify-center]="compact()"
                    [attr.aria-label]="'GROUPS.SWITCH_GROUP' | translate"
                    [appTooltip]="selected_group()?.group.name || ('GROUPS.ALL_GROUPS' | translate)"
                    appTooltipPosition="right"
                    (click)="switchGroup()">
                    <icon class="text-2xl">groups</icon>
                    <span class="min-w-0 flex-1 truncate" [class.sm:hidden]="compact()">
                        {{ selected_group()?.group.name || ('GROUPS.ALL_GROUPS' | translate) }}
                    </span>
                    <icon [class.sm:hidden]="compact()">unfold_more</icon>
                </button>
            }
            <debug-info [compact]="compact()" />
            <button
                ripple
                class="border-base-300 flex min-h-16 items-center space-x-2 border-t p-2 text-left"
                customTooltip
                user
                [content]="user_controls"
                yPosition="bottom"
                xPosition="start"
            >
                <a-user-avatar
                    [user]="user"
                    [class.sm:pl-2]="compact()"
                    [appTooltip]="compact() ? user?.name : ''"
                    appTooltipPosition="right"
                 />
                <div
                    class="flex w-1/2 flex-1 flex-col leading-tight"
                    [class.sm:hidden]="compact()"
                >
                    <div class="w-full truncate">{{ user?.name }}</div>
                    <div class="w-full truncate text-xs opacity-30">
                        {{
                            (user?.sys_admin
                                ? 'COMMON.USER_ADMIN'
                                : user?.support
                                  ? 'COMMON.USER_SUPPORT'
                                  : 'COMMON.USER_BASIC'
                            ) | translate
                        }}
                    </div>
                </div>
            </button>
            <button
                icon
                ripple
                class="border-base-200 bg-base-100 hover:bg-base-200 absolute right-0 bottom-12 z-999 hidden h-6 w-6 min-w-6 translate-x-1/2 rounded-full border shadow-sm sm:flex"
                [attr.aria-label]="
                    (compact() ? 'COMMON.MENU_EXPAND' : 'COMMON.MENU_COLLAPSE')
                        | translate
                "
                (click)="toggleCompactMode()"
            >
                <icon>
                    {{ compact() ? 'chevron_right' : 'chevron_left' }}
                </icon>
            </button>
        </div>
    `,
    styles: [
        `
            [sidebar-menu] {
                transition: width 200ms;
            }

            .active {
                background-color: var(--secondary);
                color: var(--secondary-content);
            }

            [menu-indicator] {
                position: absolute;
                top: 0;
                inset-inline: 0.5rem;
                z-index: -1;
                border-radius: var(--radius-lg);
                background-color: var(--secondary);
                transition:
                    transform 200ms var(--ease-enter),
                    height 200ms var(--ease-enter),
                    opacity 150ms;
            }

            @media (prefers-reduced-motion: reduce) {
                [menu-indicator] {
                    transition: none;
                }
            }

            @media screen and (min-width: 512px) {
                .compact {
                    width: 4.5rem;
                }
            }

            /* On small screens the menu covers the page. It slides in when it opens. */
            @media (max-width: 39.99rem) and (prefers-reduced-motion: no-preference) {
                .open {
                    animation: menu-enter 200ms var(--ease-enter);
                }
            }

            @keyframes menu-enter {
                from {
                    transform: translateX(-100%);
                }
            }
        `,
    ],
    imports: [
        TooltipDirective,
        IconComponent,
        TranslatePipe,
        UserAvatarComponent,
        CustomTooltipComponent,
        RouterModule,
        DebugInfoComponent,
        SkipToContentComponent,
    ],
})
export class SidebarMenuComponent extends AsyncHandler implements OnInit {
    private _settings = inject(SettingsService);
    private _users = inject(BackofficeUsersService);
    private _router = inject(Router);
    private _dialog = inject(Dialog);
    private _items = inject(ActiveItemService);
    public readonly support_groups = support_groups;
    public readonly selected_group = selected_support_group;

    public readonly open = model(true);
    public readonly compact = signal(false);
    public readonly loading_route = signal('');
    public readonly show_application_picker = computed(
        () => !!sidebar_applications()?.length,
    );
    /** Place of the sliding highlight. With no active link it hides */
    public readonly indicator = signal<IndicatorPlace>(
        { ...last_indicator, animate: false },
        {
            equal: (a, b) =>
                a.top === b.top &&
                a.height === b.height &&
                a.visible === b.visible &&
                a.animate === b.animate,
        },
    );
    private readonly _links_el =
        viewChild.required<ElementRef<HTMLElement>>('link_list');
    // Links can move after any render, e.g. when the menu goes compact or a
    // link shows for an admin. The equality check stops a render loop.
    private readonly _measure = afterEveryRender({
        read: () => {
            const link =
                this._links_el().nativeElement.querySelector<HTMLElement>(
                    'a[aria-current="page"]',
                );
            const last = this.indicator();
            last_indicator = link
                ? {
                      // Reading offsetTop applies the styles, so a new
                      // highlight is at the last place before its
                      // transition turns on
                      top: link.offsetTop,
                      height: link.offsetHeight,
                      visible: true,
                      // With no last place, the first place shows at once
                      animate: last.height > 0,
                  }
                : { ...last, visible: false };
            this.indicator.set(last_indicator);
        },
    });
    public readonly application_picker = ApplicationPickerTooltipComponent;
    public readonly user_controls = UserMenuTooltipComponent;
    public readonly links = [
        {
            name: 'COMMON.SYSTEMS',
            route: '/systems',
            icon: 'meeting_room',
            show_on: () => canAccessSection('systems'),
        },
        {
            name: 'COMMON.MODULES',
            route: '/modules',
            icon: 'tablet',
            show_on: () => canAccessSection('modules'),
        },
        {
            name: 'COMMON.ZONES',
            route: '/zones',
            icon: 'layers',
            show_on: () => canAccessSection('zones'),
        },
        {
            name: 'COMMON.DRIVERS',
            route: '/drivers',
            show_on: () => canAccessSection('drivers'),
            icon: 'construction',
        },
        {
            name: 'COMMON.REPOS',
            route: '/repositories',
            show_on: () => this.is_admin,
            icon: 'inventory_2',
        },
        {
            name: 'COMMON.TRIGGERS',
            route: '/triggers',
            show_on: () => canAccessSection('triggers'),
            icon: 'timer',
        },
        {
            name: 'COMMON.ALERTS',
            icon: 'notifications_active',
            show_on: () => !!this.alerts_url && canAccessSection('alerts'),
            external: () => this.alerts_url,
        },
        {
            name: 'COMMON.METRICS',
            icon: 'monitoring',
            show_on: () => !!this.metrics_url && canAccessSection('metrics'),
            external: () => this.metrics_url,
        },
        {
            name: 'COMMON.USERS',
            route: '/users',
            icon: 'group',
            show_on: () => canAccessSection('users'),
        },
        {
            name: 'COMMON.GROUPS',
            route: '/groups',
            icon: 'groups',
            show_on: () => this.is_admin,
        },
        {
            name: 'COMMON.DOMAINS',
            route: '/domains',
            icon: 'domain',
            show_on: () => this.is_admin,
        },
        {
            name: 'COMMON.MANAGE',
            route: '/admin',
            icon: 'settings',
            show_on: () => this.is_admin,
        },
    ];
    /** Application logo */
    public get logo(): ApplicationIcon {
        return this._settings.get('app.logo_light');
    }
    /** List of available menu items for the application */
    public get user() {
        return this._users.current();
    }

    public get is_admin() {
        return this._users.current()?.sys_admin;
    }

    public get alerts_url(): string {
        return backofficeConfig().alerts_url;
    }

    public get metrics_url(): string {
        return backofficeConfig().metrics_url;
    }

    public readonly has_organisation_picker = hasOrganisationPicker;
    public readonly selection_required = selectionRequired;
    /** Name of the selected organisation, or a translation key */
    public readonly organisation_label = computed(() =>
        this.selection_required()
            ? 'ORGANISATIONS.SELECTION_REQUIRED'
            : selected_organisation()?.name || 'ORGANISATIONS.ALL',
    );

    public openOrganisationPicker() {
        this._dialog
            .open<
                string,
                undefined,
                OrganisationPickerComponent
            >(OrganisationPickerComponent, { maxWidth: 'calc(100vw - 2rem)' })
            .closed.subscribe((id) => {
                if (id !== undefined) switchOrganisation(id);
            });
    }

    public switchGroup() {
        this._dialog
            .open<string, undefined, SupportGroupPickerComponent>(
                SupportGroupPickerComponent,
                {
                    maxWidth: 'calc(100vw - 2rem)',
                },
            )
            .closed.subscribe((id) => {
                if (id !== undefined) this._items.switchGroup(id);
            });
    }

    public toggleCompactMode() {
        this.compact.update((s) => !s);
        localStorage.setItem('BACKOFFICE.SIDEBAR_COMPACT', `${this.compact()}`);
    }

    public isRouteLoading(route: string) {
        return this.loading_route() === route;
    }

    public ngOnInit() {
        this.subscription(
            'route_load',
            this._router.events.subscribe((event) => {
                if (event instanceof RouteConfigLoadStart) {
                    this.loading_route.set(`/${event.route.path || ''}`);
                }
                if (event instanceof RouteConfigLoadEnd) {
                    this.loading_route.set('');
                }
                if (
                    event instanceof NavigationCancel ||
                    event instanceof NavigationEnd ||
                    event instanceof NavigationError
                ) {
                    this.loading_route.set('');
                }
            }),
        );
        this.compact.set(
            localStorage.getItem('BACKOFFICE.SIDEBAR_COMPACT') === 'true',
        );
        // Each feature shell makes a new sidebar. Load the list only once,
        // then the popup refreshes it when it opens
        if (!sidebar_applications()) loadApplications();
    }
}
