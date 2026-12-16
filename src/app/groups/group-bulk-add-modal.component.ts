import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import {
    Component,
    computed,
    inject,
    resource,
    signal,
    viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DialogCloseDirective } from '../ui/controls/dialog';
import { FormFieldComponent } from '../ui/controls/form-field.component';
import { SpinnerComponent } from '../ui/controls/spinner.component';
import { TabsComponent } from '../ui/controls/tabs.component';
import { DialogTitleDirective } from '../ui/dialog-title.directive';
import { IconComponent } from '../ui/icon.component';
import { SettingsToggleComponent } from '../ui/settings-toggle.component';
import { TranslatePipe } from '../ui/translate.pipe';
import {
    GROUP_PERMISSION_FLAGS,
    hasGroupPermission,
    setGroupPermission,
} from './group-permissions';

export interface GroupBulkAddItem {
    id: string;
    name: string;
    email?: string;
    description?: string;
    notes?: string;
}

export interface GroupBulkAddModalData<T extends GroupBulkAddItem> {
    title: string;
    placeholder: string;
    empty_message: string;
    /** `signal` aborts when a newer search starts */
    query_fn: (query: string, signal?: AbortSignal) => Promise<T[]>;
    exclude?: (item: T, search: string) => boolean;
    show_permissions?: boolean;
    /** Initial permissions for the added items */
    permissions?: number;
}

export interface GroupBulkAddResult<T extends GroupBulkAddItem> {
    items: T[];
    permissions: number;
}

@Component({
    selector: 'group-bulk-add-modal',
    template: `
        <header
            class="bg-surface border-divider flex shrink-0 items-center justify-between gap-2 border-b px-4 py-3"
        >
            <h2 appDialogTitle class="min-w-0 truncate">
                {{ title | translate }}
            </h2>
            <button
                icon
                ripple
                appDialogClose
                [attr.aria-label]="'COMMON.CLOSE' | translate"
            >
                <icon>close</icon>
            </button>
        </header>
        @if (show_permissions) {
            <app-tabs
                class="border-base-200 shrink-0 border-b"
                [labels]="[
                    'GROUPS.TAB_USERS' | translate,
                    'GROUPS.FIELD_PERMISSIONS' | translate,
                ]"
                [label]="title | translate"
                [(selectedIndex)]="tab"
            />
        }
        <main
            class="flex flex-col gap-4 px-4 py-2"
            [attr.role]="tabs() ? 'tabpanel' : null"
            [attr.id]="tabs()?.panelId(tab()) ?? null"
            [attr.aria-labelledby]="tabs()?.tabId(tab()) ?? null"
        >
            @if (!show_permissions || tab() === 0) {
                <app-form-field class="no-subscript">
                    <input
                        #search_input
                        name="group-bulk-add-search"
                        [placeholder]="placeholder | translate"
                        [attr.aria-label]="placeholder | translate"
                        [ngModel]="search()"
                        (ngModelChange)="search.set($event)"
                    />
                    <div class="prefix" prefix>
                        <icon class="relative -left-0.5 text-2xl">search</icon>
                    </div>
                    @if (items.isLoading()) {
                        <div class="suffix" suffix>
                            <app-spinner diameter="16" />
                        </div>
                    }
                </app-form-field>
                <section class="choices border-divider rounded-lg border">
                    @if (items.error()) {
                        <div role="alert" class="inline-alert error m-2">
                            <div class="alert-icon"><icon>warning</icon></div>
                            <p class="alert-message">
                                {{ 'COMMON.LIST_LOAD_ERROR' | translate }}
                            </p>
                            <button
                                type="button"
                                (click)="search_input.focus(); items.reload()"
                            >
                                {{ 'COMMON.RETRY' | translate }}
                            </button>
                        </div>
                    }
                    @if (list_items().length) {
                        <ul role="list" class="grid gap-1 p-1">
                            @for (item of list_items(); track item.id) {
                                <li>
                                    <label class="choice">
                                        <input
                                            type="checkbox"
                                            [checked]="
                                                selected_ids().has(item.id)
                                            "
                                            (change)="toggleItem(item)"
                                        />
                                        <span>{{ item.name || item.id }}</span>
                                        @let detail =
                                            item.email ||
                                            item.description ||
                                            (item.name && item.id);
                                        @if (detail) {
                                            <small>{{ detail }}</small>
                                        }
                                    </label>
                                </li>
                            }
                        </ul>
                    } @else if (!items.isLoading() && !items.error()) {
                        <div
                            class="text-muted flex h-full min-h-40 flex-col items-center justify-center p-6 text-sm"
                        >
                            @if (search().trim()) {
                                <p role="status">
                                    {{ 'COMMON.NO_SEARCH_RESULTS' | translate }}
                                </p>
                                <button
                                    type="button"
                                    btn
                                    class="clear mt-2"
                                    (click)="
                                        search.set(''); search_input.focus()
                                    "
                                >
                                    {{ 'COMMON.CLEAR_SEARCH' | translate }}
                                </button>
                            } @else {
                                {{ empty_message | translate }}
                            }
                        </div>
                    }
                </section>
            }
            @if (show_permissions && tab() === 1) {
                <div class="flex flex-col gap-2">
                    <div class="text-muted text-xs font-medium uppercase">
                        {{ 'GROUPS.USERS_BULK_PERMISSIONS' | translate }}
                    </div>
                    <section
                        class="grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-2"
                    >
                        @for (
                            permission of permission_flags;
                            track permission.key
                        ) {
                            <settings-toggle
                                [ngModel]="
                                    hasPermission(
                                        permissions(),
                                        permission.value
                                    )
                                "
                                (ngModelChange)="
                                    setPermission(permission.value, $event)
                                "
                            >
                                {{ permission.label | translate }}
                            </settings-toggle>
                        }
                    </section>
                </div>
            }
        </main>
        <footer
            class="bg-surface border-divider flex shrink-0 flex-wrap items-center justify-end gap-3 border-t p-4"
        >
            <button btn ripple class="inverse flex-1" appDialogClose>
                {{ 'COMMON.CANCEL' | translate }}
            </button>
            <button
                btn
                ripple
                class="flex-1"
                [disabled]="!selected().length"
                (click)="save()"
            >
                <icon class="mr-2">playlist_add</icon>
                {{
                    'GROUPS.BULK_ADD_SELECTED'
                        | translate: { count: selected().length }
                }}
            </button>
        </footer>
    `,
    styles: [
        `
            :host {
                display: flex;
                flex-direction: column;
                width: 32rem;
                max-width: calc(100vw - 1rem);
                max-height: calc(100dvh - 2em);
                overflow: hidden;
            }

            main {
                container-type: inline-size;
                flex: 1;
                overflow-y: auto;
            }
            .choices {
                flex: none;
                height: 45dvh;
                overflow: auto;
            }
            .choice {
                display: grid;
                grid-template-columns: auto minmax(0, 1fr) minmax(0, 1fr);
                align-items: center;
                gap: 2px 12px;
                min-height: calc(var(--control-height) + 8px);
                padding: 8px 12px;
                border-radius: var(--control-radius);
                cursor: pointer;
                overflow-wrap: anywhere;
                font: var(--font-label);
            }
            .choice:hover {
                background: var(--inset);
            }
            .choice:has(:checked) {
                background: var(--tint);
                color: var(--accent);
            }
            .choice small {
                color: var(--muted);
                font: var(--font-caption);
            }
            @container (max-width: 400px) {
                .choice {
                    grid-template-columns: auto minmax(0, 1fr);
                }
                .choice input {
                    grid-row: span 2;
                }
            }
            @media (max-width: 640px) {
                :host {
                    width: 100%;
                    height: 100%;
                    max-width: 100%;
                    max-height: 100%;
                }
                .choices {
                    flex: 1;
                    height: auto;
                }
            }
            /* Scroll the whole dialog when its header and actions leave too little room. */
            @media (max-height: 28rem) {
                :host {
                    overflow: auto;
                }
                main,
                .choices {
                    flex: none;
                    height: auto;
                    overflow: visible;
                }
            }
        `,
    ],
    imports: [
        DialogCloseDirective,
        SpinnerComponent,
        FormFieldComponent,
        DialogTitleDirective,
        FormsModule,
        IconComponent,
        TabsComponent,
        SettingsToggleComponent,
        TranslatePipe,
    ],
})
export class GroupBulkAddModalComponent<T extends GroupBulkAddItem> {
    private _dialog_ref =
        inject<DialogRef<GroupBulkAddResult<T>, GroupBulkAddModalComponent<T>>>(
            DialogRef,
        );
    private _data = inject<GroupBulkAddModalData<T>>(DIALOG_DATA);

    public readonly selected = signal<T[]>([]);
    public readonly search = signal('');
    public readonly permissions = signal(this._data.permissions ?? 0);
    public readonly tab = signal(0);
    /** The tabs, shown only with permissions. The content is their panel. */
    public readonly tabs = viewChild(TabsComponent);
    public readonly title = this._data.title;
    public readonly placeholder = this._data.placeholder;
    public readonly empty_message = this._data.empty_message;
    public readonly query_fn = this._data.query_fn;
    public readonly show_permissions = !!this._data.show_permissions;
    public readonly permission_flags = GROUP_PERMISSION_FLAGS;
    public readonly hasPermission = hasGroupPermission;
    public readonly items = resource({
        params: () => this.search().trim(),
        loader: async ({ params, abortSignal }) => {
            const items = await this.query_fn(params, abortSignal);
            const search = params.toLowerCase();
            return items.filter((item) => !this.exclude_fn(item, search));
        },
    });
    public readonly selected_ids = computed(
        () => new Set(this.selected().map((item) => item.id)),
    );
    public readonly list_items = computed(() => {
        if (this.items.error()) return this.selected();
        const results = this.items.value() ?? [];
        if (this.search().trim() || !this.selected().length) return results;
        // On clear, include choices outside the first page of results.
        const ids = new Set(results.map((item) => item.id));
        return [
            ...results,
            ...this.selected().filter((item) => !ids.has(item.id)),
        ];
    });

    public readonly exclude_fn = (item: T, search: string) =>
        !!this._data.exclude?.(item, search);

    public toggleItem(item: T) {
        if (!item?.id) return;
        if (this.selected_ids().has(item.id)) {
            this.selected.set(this.selected().filter((_) => _.id !== item.id));
        } else {
            this.selected.set([...this.selected(), item]);
        }
    }

    public setPermission(permission: number, enabled: boolean) {
        this.permissions.set(
            setGroupPermission(this.permissions(), permission, enabled),
        );
    }

    public save() {
        this._dialog_ref.close({
            items: this.selected(),
            permissions: this.permissions(),
        });
    }
}
