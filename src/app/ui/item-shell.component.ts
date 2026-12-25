import { NgTemplateOutlet } from '@angular/common';
import {
    booleanAttribute,
    Component,
    computed,
    inject,
    input,
    signal,
} from '@angular/core';
import { RouterModule } from '@angular/router';
import { PlaceDebugService } from '../common/debug.service';
import { ActiveItemService } from '../common/item.service';
import { mediaQuery } from '../common/media-query';
import { ProgressBarComponent } from './controls/progress-bar.component';
import { TooltipDirective } from './controls/tooltip.directive';
import { DebugOutputComponent } from './debug-output.component';
import { IconComponent } from './icon.component';
import { ItemDetailsSkeletonComponent } from './item-details-skeleton.component';
import type { DisplayItem, ItemAction } from './item-details.component';
import { ItemDetailsComponent } from './item-details.component';
import { ItemSelectionComponent } from './item-selection.component';
import { ItemSidebarComponent } from './item-sidebar.component';
import type { ItemTab } from './item-tablist.component';
import { ItemTablistComponent } from './item-tablist.component';
import { SidebarMenuComponent } from './sidebar-menu.component';
import { TranslatePipe } from './translate.pipe';

/** Tailwind `lg` breakpoint, where the item list moves to the sidebar */
const LARGE_SCREEN = '(min-width: 64rem)';

/**
 * Page layout for an item feature: main menu, item list, details header,
 * tabs and the active tab. Projected content shows next to the add button.
 */
@Component({
    selector: 'item-shell',
    template: `
        <div
            class="divide-divider bg-surface absolute inset-0 flex items-center divide-y sm:divide-x sm:divide-y-0"
        >
            <sidebar-menu #menu class="sm:h-full" />
            <div
                class="flex h-full w-px flex-1 flex-col overflow-hidden"
                [inert]="menu.open()"
            >
                <div class="flex h-px flex-1">
                    <div
                        class="border-divider hidden h-full w-96 max-w-[25vw] min-w-75 flex-col border-r lg:flex"
                    >
                        @defer (when large_screen()) {
                            <item-sidebar
                                class="min-h-0 flex-1"
                                [route]="name()"
                                [title]="i18n_key() + '.PLURAL' | translate"
                                [filter_options]="filter_options()"
                            >
                                @if (large_screen()) {
                                    <ng-container *ngTemplateOutlet="actions" />
                                }
                            </item-sidebar>
                        }
                    </div>
                    <main
                        id="main-content"
                        tabindex="-1"
                        class="relative z-0 grid h-full w-1/2 flex-1 grid-cols-1 grid-rows-[auto_minmax(0,1fr)_auto] outline-none"
                    >
                        <item-selection
                            #picker
                            class="contents lg:hidden"
                            [route]="name()"
                            [title]="i18n_key() + '.PLURAL' | translate"
                            [filter_options]="filter_options()"
                        >
                            <button
                                btn
                                icon
                                class="mr-2 sm:hidden"
                                #menu_button
                                (click)="menu.show(menu_button)"
                                [attr.aria-label]="'COMMON.MENU' | translate"
                            >
                                <icon>menu</icon>
                            </button>
                        </item-selection>
                        <!-- The picker shares the record's grid row between the two toolbars. -->
                        <div
                            class="section-scroll col-start-1 row-start-2 flex min-h-0 flex-col overflow-auto"
                            [inert]="!large_screen() && picker.show_view()"
                        >
                            <div class="section-progress">
                                <app-progress-bar
                                    floating
                                    mode="indeterminate"
                                />
                            </div>
                            @if (loading()) {
                                <item-details-skeleton />
                            } @else if (failed_item_id(); as id) {
                                <div
                                    class="m-auto max-w-full overflow-auto p-6 text-center"
                                >
                                    <p role="alert" class="mb-4 wrap-anywhere">
                                        {{
                                            'COMMON.ITEM_LOAD_ERROR'
                                                | translate: { id }
                                        }}
                                    </p>
                                    <div
                                        class="flex flex-wrap justify-center gap-2"
                                    >
                                        <a
                                            btn
                                            class="clear"
                                            [routerLink]="['/', name(), '-']"
                                        >
                                            {{
                                                'COMMON.BACK_TO_LIST'
                                                    | translate
                                            }}
                                        </a>
                                        <button btn ripple (click)="retry(id)">
                                            {{ 'COMMON.RETRY' | translate }}
                                        </button>
                                    </div>
                                </div>
                            } @else if (display_item()?.id) {
                                <!-- Tabs and menus load once an item shows. They fade in over the skeleton. -->
                                @defer (on immediate) {
                                    <item-details
                                        class="animate-fade-in"
                                        [item]="display_item()"
                                        [extra_actions]="extra_actions()"
                                        [type]="
                                            i18n_key() + '.SINGULAR' | translate
                                        "
                                    />
                                    <item-tablist
                                        [base]="name()"
                                        [tabs]="tabs()"
                                        [scrolled]="scroll() > 0"
                                        class="animate-fade-in z-10"
                                    />
                                    <div
                                        #el
                                        page-transition
                                        class="animate-fade-in relative z-0 h-1/2 min-h-48 w-full flex-1 overflow-auto"
                                        (scroll)="scroll.set(el.scrollTop)"
                                    >
                                        <router-outlet />
                                    </div>
                                } @placeholder {
                                    <item-details-skeleton />
                                }
                            } @else if (large_screen()) {
                                <p
                                    class="text-muted m-auto max-w-sm p-6 text-center"
                                >
                                    {{
                                        'COMMON.SELECT_FOR_DETAILS' | translate
                                    }}
                                </p>
                            }
                        </div>
                        @if (!large_screen()) {
                            <div
                                class="bg-base-100 border-divider row-start-3 z-30 border-t"
                            >
                                <ng-container *ngTemplateOutlet="actions" />
                            </div>
                        }
                    </main>
                </div>
                @if (debug() && debug_position() === 'below') {
                    <app-debug-output below />
                }
            </div>
            @if (debug() && debug_position() === 'side') {
                <app-debug-output
                    side
                    [inert]="menu.open()"
                    class="h-full max-w-120"
                />
            }
        </div>
        <ng-template #actions>
            @let create_label = i18n_key() + '.NEW' | translate;
            <div class="flex shrink-0 items-center gap-2 p-2 lg:gap-1.5 lg:p-0">
                <button
                    btn
                    ripple
                    class="min-w-0 flex-1 gap-2 lg:flex-none lg:gap-1 lg:px-2"
                    [attr.aria-label]="create_label"
                    [disabled]="!canCreate()"
                    (click)="newItem()"
                >
                    <icon class="text-xl">add</icon>
                    {{
                        large_screen()
                            ? ('COMMON.NEW' | translate)
                            : create_label
                    }}
                </button>
                @if (bulk()) {
                    <button
                        icon
                        default
                        ripple
                        [appTooltip]="i18n_key() + '.BULK' | translate"
                        [attr.aria-label]="i18n_key() + '.BULK' | translate"
                        [disabled]="!canCreate()"
                        (click)="bulkAdd()"
                    >
                        <icon>playlist_add</icon>
                    </button>
                }
                <ng-content />
            </div>
        </ng-template>
    `,
    imports: [
        NgTemplateOutlet,
        ProgressBarComponent,
        TooltipDirective,
        DebugOutputComponent,
        IconComponent,
        TranslatePipe,
        ItemTablistComponent,
        ItemDetailsComponent,
        ItemDetailsSkeletonComponent,
        ItemSelectionComponent,
        ItemSidebarComponent,
        SidebarMenuComponent,
        RouterModule,
    ],
})
export class ItemShellComponent {
    private _service = inject(ActiveItemService);

    /** Route and item type, e.g. `systems` */
    public readonly name = input.required<string>();
    /** Locale key prefix for the item type, e.g. `SYSTEMS` */
    public readonly i18n_key = input.required<string>();
    public readonly tabs = input<ItemTab[]>([]);
    /** Item for the details header. Defaults to the active item. */
    public readonly item = input<DisplayItem>(undefined);
    public readonly extra_actions = input<ItemAction[]>([]);
    /** Tag filters for the item list */
    public readonly filter_options = input<readonly string[]>([]);
    /** Show the bulk add button */
    public readonly bulk = input(false, { transform: booleanAttribute });
    /** Show the debug console */
    public readonly debug = input(false, { transform: booleanAttribute });

    public readonly large_screen = mediaQuery(LARGE_SCREEN);
    public readonly scroll = signal(0);
    public readonly failed_item_id = this._service.failed_item_id;
    public readonly retry = (id: string) => this._service.setItem(id);
    public readonly loading = this._service.loading;
    public readonly display_item = computed(
        () => this.item() ?? (this._service.item() as unknown as DisplayItem),
    );
    public readonly debug_position = inject(PlaceDebugService).position;
    public readonly canCreate = () => this._service.canMutate(2);
    public readonly newItem = () => this._service.create();
    public readonly bulkAdd = () => this._service.bulkAdd();
}
