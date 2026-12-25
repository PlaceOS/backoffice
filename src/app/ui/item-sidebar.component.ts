import { CdkTreeModule } from '@angular/cdk/tree';

import {
    AfterViewInit,
    Component,
    computed,
    effect,
    ElementRef,
    inject,
    Injector,
    input,
    signal,
    viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { type Domain, type Group, groups as groups_v7 } from '@placeos/ts-client';
import { orThrowPage } from '@placeos/ts-client/compat';
import { AdminDataService } from '../admin/admin-data.service';
import { AdminDomainSelectComponent } from '../admin/admin-domain-select.component';
import { AsyncHandler } from '../common/async-handler.class';
import { DisplayDensityService } from '../common/display-density.service';
import { refocusIfLost } from '../common/focus';
import { ActiveItemService, USER_DOMAIN_KEY } from '../common/item.service';
import { reportLoadError } from '../common/load-error';
import { FormFieldComponent } from './controls/form-field.component';
import { OptionComponent } from './controls/option.component';
import { SelectComponent } from './controls/select.component';
import { SpinnerComponent } from './controls/spinner.component';
import { TooltipDirective } from './controls/tooltip.directive';
import { IconComponent } from './icon.component';
import { ItemListLabelComponent } from './item-list-label.component';
import { SettingsToggleComponent } from './settings-toggle.component';
import { SkipToContentComponent } from './skip-to-content.component';
import { TranslatePipe } from './translate.pipe';
import { VirtualScrollComponent } from './virtual-scroll.component';

interface GroupTreeItem {
    group: Group;
    depth: number;
}

@Component({
    selector: 'item-sidebar',
    template: `
        <!-- eslint-disable @angular-eslint/template/click-events-have-key-events, @angular-eslint/template/interactive-supports-focus -->
        <nav
            class="bg-surface flex h-full w-full flex-col gap-2 overflow-y-auto"
            [attr.aria-label]="title()"
            (click)="$event.stopPropagation()"
        >
            <header class="flex flex-wrap items-center justify-between gap-3 px-3 pt-3 pb-1">
                <div class="flex min-w-0 flex-wrap items-center gap-2">
                    <h2 class="min-w-0 wrap-anywhere">{{ title() }}</h2>
                    @let count = total();
                    <span role="status" class="bg-inset text-muted rounded-md px-1.5 py-0.5 text-xs tabular-nums">
                        <span aria-hidden="true">{{ count }}</span>
                        <span class="sr-only">{{ 'COMMON.TOTAL_ITEMS' | translate: { count } : count }}</span>
                    </span>
                </div>
                <!-- Search receives focus on entry. Keep the skip link and actions in its forward Tab order. -->
                <div class="order-last flex w-full items-center gap-2">
                    <app-form-field class="no-subscript flex-1">
                        <span prefix class="pointer-events-none w-(--icon-size) justify-center">
                            @if (loading() || group_hierarchy_loading()) {
                                <app-spinner diameter="20" />
                            } @else {
                                <icon class="text-(length:--icon-size)">search</icon>
                            }
                        </span>
                        <input
                            #search_input
                            [attr.aria-label]="'COMMON.SEARCH_FOR' | translate: { name: title() }"
                            [(ngModel)]="search"
                            (ngModelChange)="updateSearch($event)"
                            [placeholder]="'COMMON.SEARCH' | translate"
                        />
                        @if (search().trim() || selected_filters().length) {
                            <button
                                suffix
                                icon
                                type="button"
                                class="-mr-2"
                                [attr.aria-label]="'COMMON.CLEAR_SEARCH' | translate"
                                [appTooltip]="'COMMON.CLEAR_SEARCH' | translate"
                                (click)="clearSearch()"
                            >
                                <icon>close</icon>
                            </button>
                        }
                    </app-form-field>
                    <skip-to-content class="contents" />
                    @if (filter_options().length) {
                        @let filters = selected_filters();
                        <div class="filter-control" [class.filtered]="filters.length">
                            <icon aria-hidden="true" class="text-(length:--icon-size)">filter_list</icon>
                            @if (filters.length) {
                                <span aria-hidden="true" class="text-xs font-medium">{{ filters.length }}</span>
                            }
                            <app-select
                                multiple
                                class="absolute inset-0 opacity-0"
                                [attr.aria-label]="'COMMON.FILTER' | translate"
                                [attr.aria-description]="filters.join(', ') || null"
                                [(ngModel)]="selected_filters"
                                (ngModelChange)="updateSearch(search())"
                            >
                                @for (option of filter_options(); track option) {
                                    <app-option [value]="option" class="capitalize">{{ option }}</app-option>
                                }
                            </app-select>
                        </div>
                    }
                </div>
                <ng-content />
            </header>
            @if (route() === 'users') {
                <settings-toggle
                    class="px-3"
                    [ngModel]="include_deleted()"
                    (ngModelChange)="setIncludeDeleted($event)"
                >
                    {{ 'USERS.INCLUDE_DELETED' | translate }}
                </settings-toggle>
                <!-- Domains load for admins only -->
                @if (domain_list().length) {
                    <admin-domain-select
                        class="block px-3"
                        all
                        field_class="no-subscript w-full"
                        [key]="user_domain_key"
                        (changed)="setUserDomain($event)"
                    />
                }
            }
            <div class="border-divider flex min-h-32 flex-1 flex-col border-t">
                @if (route() === 'groups' && !search().trim()) {
                    @if (group_tree_items().length) {
                        <div class="h-full overflow-auto">
                            <cdk-tree
                                class="group-tree"
                                [dataSource]="group_tree_items()"
                                [levelAccessor]="groupLevelAccessor"
                                [trackBy]="trackByGroupNode"
                            >
                                <cdk-tree-node
                                    *cdkTreeNodeDef="let node"
                                    cdkTreeNodePadding
                                    [cdkTreeNodePadding]="node.depth"
                                    [cdkTreeNodePaddingIndent]="8"
                                    class="border-divider bg-base-100 hover:bg-inset relative flex min-h-(--table-row-height) items-center gap-2 border-b pr-2 transition-colors"
                                    [class.active]="
                                        selected_id() === node.group.id
                                    "
                                >
                                    <div
                                        class="bg-base-content absolute inset-y-1 left-1 rounded-sm"
                                        [style.width]="
                                            0.25 * node.depth + 'rem'
                                        "
                                        [style.opacity]="0.1 * node.depth"
                                    ></div>
                                    @if (childCount(node.group) > 0) {
                                        <button
                                            type="button"
                                            class="hover:bg-base-content/20 ml-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors"
                                            [attr.aria-label]="
                                                (isGroupExpanded(node.group.id)
                                                    ? 'Collapse group '
                                                    : 'Expand group ') +
                                                displayName(node.group)
                                            "
                                            (click)="
                                                toggleGroup(node.group.id);
                                                $event.stopPropagation()
                                            "
                                        >
                                            <icon class="text-(length:--icon-size)">
                                                {{
                                                    isGroupExpanded(
                                                        node.group.id
                                                    )
                                                        ? 'expand_more'
                                                        : 'chevron_right'
                                                }}
                                            </icon>
                                        </button>
                                    } @else {
                                        <div class="min-w-8"></div>
                                    }
                                    <a
                                        class="flex min-w-0 flex-1 flex-col justify-center rounded-md py-2 text-left text-sm no-underline"
                                        [routerLink]="
                                            subroute()
                                                ? [
                                                      '/',
                                                      route(),
                                                      node.group.id,
                                                      subroute(),
                                                  ]
                                                : ['/', route(), node.group.id]
                                        "
                                        [attr.aria-current]="
                                            selected_id() === node.group.id
                                                ? 'page'
                                                : null
                                        "
                                    >
                                        <div
                                            class="flex min-w-0 items-center gap-2"
                                        >
                                            <p
                                                class="min-w-0 flex-1 wrap-anywhere font-medium"
                                            >
                                                {{ displayName(node.group) }}
                                            </p>
                                            @if (childCount(node.group) > 0) {
                                                <span
                                                    class="bg-base-200/70 rounded-full px-2 py-0.5 text-xs"
                                                >
                                                    {{ childCount(node.group) }}
                                                </span>
                                            }
                                        </div>
                                        @if (node.group.description) {
                                            <p
                                                class="text-muted mt-0.5 w-full wrap-anywhere text-[0.8125rem]"
                                            >
                                                {{ node.group.description }}
                                            </p>
                                        }
                                    </a>
                                </cdk-tree-node>
                            </cdk-tree>
                            <div
                                class="bg-base-200 p-2 text-center text-sm text-muted"
                            >
                                {{ 'COMMON.END_OF_LIST' | translate }}
                            </div>
                        </div>
                    } @else if (!group_hierarchy_loading()) {
                        <div
                            class="flex flex-col items-center justify-center p-8 text-muted"
                        >
                            <p>
                                {{
                                    'COMMON.LIST_EMPTY'
                                        | translate: { name: title() }
                                }}
                            </p>
                        </div>
                    }
                } @else if (items().length) {
                    <!-- Leave room for both lines when the user increases the text size. -->
                    <virtual-scroll
                        [item_size]="row_height()"
                        [min_item_rem]="3"
                        [list_size]="total() || -1"
                        [items]="items()"
                        [item_template]="item_display"
                        (scrolled)="atBottom($event)"
                    >
                        @if (list_failed()) {
                            <div
                                role="alert"
                                class="bg-base-200 flex items-center justify-center gap-2 p-2 text-sm"
                            >
                                {{ 'COMMON.LIST_LOAD_ERROR' | translate }}
                                <button
                                    btn
                                    ripple
                                    class="clear"
                                    [attr.aria-busy]="loading()"
                                    [attr.aria-disabled]="loading()"
                                    (click)="retryList()"
                                >
                                    {{ 'COMMON.RETRY' | translate }}
                                </button>
                            </div>
                        } @else {
                            <div
                                class="bg-base-200 p-2 text-center text-sm text-muted"
                            >
                                {{ 'COMMON.END_OF_LIST' | translate }}
                            </div>
                        }
                    </virtual-scroll>
                    <ng-template #item_display let-item="item" let-size="size">
                        <!-- The item-list-label component renders the link content. -->
                        <!-- eslint-disable-next-line @angular-eslint/template/elements-content -->
                        <a
                            [routerLink]="
                                subroute()
                                    ? ['/', route(), item.id, subroute()]
                                    : ['/', route(), item.id]
                            "
                            routerLinkActive="active"
                            ariaCurrentWhenActive="page"
                            item-list-label
                            #label
                            [compact]="true"
                            [item]="item"
                            [route]="route()"
                            [appTooltip]="label.tooltip()"
                            appTooltipPosition="after"
                            [style.height.px]="size - 4"
                            class="hover:bg-inset relative mx-2 my-[2px] rounded-md px-3"
                        ></a>
                    </ng-template>
                } @else if (list_failed()) {
                    <div
                        role="alert"
                        class="flex flex-col items-center gap-2 p-8"
                    >
                        <p>{{ 'COMMON.LIST_LOAD_ERROR' | translate }}</p>
                        <button
                            btn
                            ripple
                            [attr.aria-busy]="loading()"
                            [attr.aria-disabled]="loading()"
                            (click)="retryList()"
                        >
                            {{ 'COMMON.RETRY' | translate }}
                        </button>
                    </div>
                } @else if (!loading()) {
                    <!-- The search box shows a spinner while the list loads -->
                    <div
                        class="flex flex-col items-center justify-center p-8 text-muted"
                    >
                        <p>
                            {{
                                (search().trim() || selected_filters().length
                                    ? 'COMMON.SEARCH_EMPTY'
                                    : 'COMMON.LIST_EMPTY'
                                ) | translate: { name: title() }
                            }}
                        </p>
                    </div>
                }
            </div>
        </nav>
    `,
    styles: [
        `
            :host {
                height: 100%;
            }
            h2 {
                font: var(--font-section);
            }
            .filter-control {
                position: relative;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 4px;
                min-width: var(--control-height);
                height: var(--control-height);
                padding-inline: 6px;
                border: 1px solid var(--outline);
                border-radius: var(--control-radius);
            }
            .filter-control:hover {
                background: var(--inset);
            }
            .filter-control.filtered {
                background: var(--tint);
                border-color: currentColor;
                color: var(--accent);
            }
            .filter-control:focus-within {
                outline: 2px solid var(--focus);
                outline-offset: 2px;
            }
            .active {
                background: var(--tint) !important;
                color: var(--accent);
                box-shadow: inset 3px 0 var(--primary);
            }
            a:focus-visible {
                outline-offset: -2px;
            }
            @media (forced-colors: active) {
                a[aria-current] {
                    text-decoration: underline;
                }
            }
            .group-tree {
                background: transparent;
            }
        `,
    ],
    imports: [
        SpinnerComponent,
        TooltipDirective,
        OptionComponent,
        SelectComponent,
        FormFieldComponent,
        CdkTreeModule,
        ItemListLabelComponent,
        TranslatePipe,
        IconComponent,
        RouterModule,
        FormsModule,
        VirtualScrollComponent,
        SettingsToggleComponent,
        SkipToContentComponent,
        AdminDomainSelectComponent,
    ],
})
export class ItemSidebarComponent
    extends AsyncHandler
    implements AfterViewInit
{
    public readonly row_height = inject(DisplayDensityService).row_height;
    private _router = inject(Router);
    private _service = inject(ActiveItemService);
    private readonly _route_change = toSignal(this._router.events, {
        initialValue: null,
    });

    public readonly title = input('Systems');
    public readonly route = input('systems');
    public readonly filter_options = input<readonly string[]>([]);
    public readonly group_hierarchy = signal<Group[]>([]);
    /** Whether the group tree is loading */
    public readonly group_hierarchy_loading = signal(false);
    public readonly expanded_groups = signal<Record<string, boolean>>({});

    public readonly include_deleted = this._service.include_deleted;
    public readonly setIncludeDeleted = (include: boolean) => {
        this._resetLoadMore();
        this._service.setIncludeDeleted(include);
    };
    public readonly user_domain_key = USER_DOMAIN_KEY;
    public readonly domain_list = inject(AdminDataService).domain_list;
    public readonly setUserDomain = (domain: Domain | null) => {
        this._resetLoadMore();
        this._service.setUserDomain(domain);
    };
    /** Whether the last page request failed */
    public readonly list_failed = this._service.list_failed;

    /** Request the page that failed again */
    public retryList() {
        this._retried = true;
        this._service.moreItems();
    }
    private _retried = false;
    private readonly _injector = inject(Injector);
    /** A retry that loads removes Retry. Then the search box gets the focus. */
    private readonly _refocus_after_retry = effect(() => {
        if (this.list_failed() || !this._retried) return;
        this._retried = false;
        refocusIfLost(this._injector, () => this._input()?.nativeElement);
    });

    /** A new query starts a new list, so load-more must not wait */
    private _resetLoadMore() {
        this.last_total = 0;
        this.last_check = 0;
    }

    public last_total = 0;
    public last_check = 0;
    public readonly search = this._service.search_text;
    public readonly selected_filters = this._service.selected_filters;
    public readonly items = this._service.list;
    /** Whether list of items for the active route are loading */
    public readonly loading = this._service.loading_list;
    /** Total number of items in the last request */
    public total = this._service.count;

    private readonly _input =
        viewChild<ElementRef<HTMLInputElement>>('search_input');

    public readonly subroute = signal('');
    public readonly selected_id = computed(() => {
        this._route_change();
        return this._router.url.split('/')[2] || '';
    });
    public readonly group_children_lookup = computed(() => {
        const lookup: Record<string, Group[]> = {};
        for (const group of this.group_hierarchy()) {
            if (!group.parent_id) continue;
            lookup[group.parent_id] ||= [];
            lookup[group.parent_id].push(group);
        }
        return lookup;
    });
    public readonly group_child_count_lookup = computed(() => {
        const lookup: Record<string, number> = {};
        for (const group of this.group_hierarchy()) {
            if (!group.parent_id) continue;
            lookup[group.parent_id] = (lookup[group.parent_id] || 0) + 1;
        }
        return lookup;
    });
    public readonly group_tree_items = computed(() => {
        const groups = this.group_hierarchy();
        const children = this.group_children_lookup();
        const roots = groups.filter(({ parent_id }) => !parent_id);
        const items: GroupTreeItem[] = [];
        const addGroup = (group: Group, depth: number) => {
            items.push({ group, depth });
            if (!this.isGroupExpanded(group.id)) return;
            for (const child of children[group.id] || [])
                addGroup(child, depth + 1);
        };
        for (const group of roots) addGroup(group, 0);
        return items;
    });
    public readonly groupLevelAccessor = (node: GroupTreeItem) => node.depth;
    public readonly trackByGroupNode = (_: number, node: GroupTreeItem) =>
        node.group.id;

    constructor() {
        super();
        effect(() => {
            this._route_change();
            this.subroute.set(this._router.url.split('/')[3] || '');
        });
        // Groups only change through the item service, so reload the
        // hierarchy after a save or removal rather than on every navigation
        effect(() => {
            this._service.items_changed();
            if (this.route() === 'groups') void this.loadGroupHierarchy();
        });
        effect(() => {
            const selected_id = this.selected_id();
            this.group_hierarchy();
            if (this.route() !== 'groups' || !selected_id) return;
            this.expandGroupPath(selected_id);
        });
    }

    public ngAfterViewInit() {
        this.focusInput();
        this.atBottom([0, 0]);
    }

    public focusInput() {
        this._input()?.nativeElement.focus();
    }

    public updateSearch(str: string) {
        this._resetLoadMore();
        this._service.setSearch(str);
    }

    public clearSearch() {
        this.selected_filters.set([]);
        this.updateSearch('');
        this.focusInput();
    }

    public displayName(item: { display_name?: string; name?: string }) {
        return item.display_name || item.name || '<Unnamed>';
    }

    public childCount(group: Group) {
        return (
            this.group_child_count_lookup()[group.id] ||
            group.children_count ||
            0
        );
    }

    public isGroupExpanded(group_id: string) {
        return !!this.expanded_groups()[group_id];
    }

    public toggleGroup(group_id: string) {
        this.expanded_groups.update((state) => ({
            ...state,
            [group_id]: !state[group_id],
        }));
    }

    /** Whether to update the list of items */
    public get is_stale() {
        const now = Date.now();
        const last_check = this.last_check;
        return (
            this.last_total !== this._service.list_items().length ||
            // A failed page has no new rows. Try it again at once.
            this._service.list_failed() ||
            now - last_check > 60 * 1000
        );
    }
    public async atBottom([_start, end]: [number, number]) {
        this.timeout(
            'load_more',
            async () => {
                const loading = this.loading();
                const items = this.items();
                if (loading || !this.is_stale) return;
                if (end >= items.length) {
                    // Buffer 2 items early to avoid edge jumps
                    this.last_total = items.length;
                    this.last_check = Date.now();
                    const serviceTotal = this.total();
                    if (this.last_total < serviceTotal) {
                        this._service.moreItems();
                    }
                }
            },
            150,
        ); // 150ms debounce for smooth feel
    }

    private async loadGroupHierarchy() {
        this.group_hierarchy_loading.set(true);
        const response = await groups_v7
            .query({ limit: 2500 })
            .then(orThrowPage)
            .catch(reportLoadError({ data: [] }));
        const groups = [...response.data].sort((a, b) =>
            this.displayName(a).localeCompare(this.displayName(b)),
        );
        this.group_hierarchy.set(groups);
        this.group_hierarchy_loading.set(false);
    }

    private expandGroupPath(group_id: string) {
        const path: string[] = [];
        // Visited set stops the walk if the parent links contain a cycle
        const visited = new Set<string>([group_id]);
        let group = this.findGroup(group_id);
        while (group?.parent_id && !visited.has(group.parent_id)) {
            visited.add(group.parent_id);
            path.unshift(group.parent_id);
            group = this.findGroup(group.parent_id);
        }
        if (!path.length) return;
        const state = this.expanded_groups();
        let changed = false;
        const next_state = { ...state };
        for (const id of path) {
            if (next_state[id]) continue;
            next_state[id] = true;
            changed = true;
        }
        if (changed) this.expanded_groups.set(next_state);
    }

    private findGroup(group_id: string) {
        return this.group_hierarchy().find(({ id }) => id === group_id);
    }
}
