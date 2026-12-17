import {
    Component,
    computed,
    effect,
    ElementRef,
    forwardRef,
    input,
    OnChanges,
    resource,
    signal,
    SimpleChanges,
    viewChild,
    WritableSignal,
} from '@angular/core';
import {
    ControlValueAccessor,
    FormsModule,
    NG_VALUE_ACCESSOR,
} from '@angular/forms';

import type { Module } from '@placeos/ts-client';
import { PlaceDriverRole } from '@placeos/ts-client/compat';

import { NgTemplateOutlet } from '@angular/common';
import { AsyncHandler } from '../../common/async-handler.class';
import { escapeHtml } from '../../common/general';
import { HashMap, type SearchFn } from '../../common/types';
import {
    AutocompleteComponent,
    AutocompleteTriggerDirective,
} from '../controls/autocomplete.component';
import { FormFieldComponent } from '../controls/form-field.component';
import { OptionComponent } from '../controls/option.component';
import { SpinnerComponent } from '../controls/spinner.component';
import { IconComponent } from '../icon.component';
import { TranslatePipe } from '../translate.pipe';

interface SearchItem {
    readonly id: string;
    readonly name: string;
    readonly driver?: { readonly name: string } | null;
    readonly email?: string | null;
    readonly notes?: string | null;
    readonly description?: string | null;
}

/** Whether a list item is a module. Only modules have both a driver and an IP */
function isModule(item: unknown): item is Module {
    return (
        !!item &&
        typeof item === 'object' &&
        'driver_id' in item &&
        'ip' in item
    );
}

@Component({
    selector: 'item-search-field',
    template: `
        <div
            class="item-search-field flex max-h-full flex-col"
            form-field
            [class.disabled]="is_disabled()"
        >
            <app-form-field>
                <input
                    name="item-search"
                    #input
                    [id]="inputId()"
                    [(ngModel)]="search_str"
                    [disabled]="is_disabled()"
                    [placeholder]="placeholder_text()"
                    [attr.aria-label]="inputId() ? null : placeholder_text()"
                    [appAutocomplete]="display_list() ? undefined : auto"
                    (focus)="search_str.set(''); opened.set(true)"
                    (input)="clearTimeout('value')"
                    (blur)="markTouched(); resetSearchString()"
                />
                <div class="prefix" prefix>
                    <icon class="relative -left-0.5 text-2xl">search</icon>
                </div>
                @if (is_loading()) {
                    <div class="suffix" suffix>
                        <app-spinner diameter="16" />
                    </div>
                }
            </app-form-field>
            @if (display_list()) {
                @if (item_list()?.length) {
                    <div class="h-[50vh] flex-1 space-y-2 overflow-auto">
                        @for (option of item_list(); track option?.id) {
                            <button
                                type="button"
                                ripple
                                (click)="
                                    search_str.set(
                                        option.name || '' + option.id
                                    );
                                    setValue(option)
                                "
                                class="hover:bg-base-200 w-full rounded-sm px-4 py-2 text-left"
                            >
                                <div class="leading-tight">
                                    <ng-container
                                        *ngTemplateOutlet="
                                            item_option;
                                            context: { option: option }
                                        "
                                    />
                                </div>
                            </button>
                        }
                    </div>
                } @else {
                    <div
                        class="text-muted flex min-h-48 flex-col items-center justify-center p-8"
                    >
                        <p class="text-sm">
                            {{
                                search_str()?.length
                                    ? 'No matching ' +
                                      (label() || 'item') +
                                      ' for search string'
                                    : 'No ' +
                                      (label() || 'items') +
                                      ' available to search'
                            }}
                        </p>
                    </div>
                }
            }
            <app-autocomplete
                #auto="appAutocomplete"
                (optionSelected)="pickOption($event.value)"
            >
                @for (option of item_list(); track option.id) {
                    <app-option [value]="option" class="leading-tight">
                        <ng-container
                            *ngTemplateOutlet="
                                item_option;
                                context: { option: option }
                            "
                        />
                    </app-option>
                } @empty {
                    @if (search_feedback(); as message) {
                        <div class="select-empty" role="status">
                            {{ message | translate }}
                        </div>
                    }
                }
            </app-autocomplete>
            <ng-template #item_option let-option="option">
                <div class="flex h-5 items-center justify-between">
                    <div name [innerHTML]="item_name()[option.id]"></div>
                    @if (option.notes) {
                        <code class="truncate text-xs!">{{
                            option.notes
                        }}</code>
                    }
                </div>
                <div class="text-xs opacity-60">
                    {{ option.id }}
                    {{ option.extra ? ' - ' + option.extra : '' }}
                </div>
            </ng-template>
        </div>
    `,
    styles: [
        `
            :host {
                width: 100%;
            }

            .disabled {
                color: rgba(0, 0, 0, 0.35);
            }

            .name {
                display: flex;
                align-items: center;
                height: 1.1em;
                line-height: 1em;
            }

            .email {
                font-size: 0.6em;
                opacity: 0.65;
                line-height: 1.2em;
            }
        `,
    ],
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => ItemSearchFieldComponent),
            multi: true,
        },
    ],
    imports: [
        SpinnerComponent,
        OptionComponent,
        FormFieldComponent,
        AutocompleteComponent,
        AutocompleteTriggerDirective,
        FormsModule,
        IconComponent,
        NgTemplateOutlet,
        TranslatePipe,
    ],
})
export class ItemSearchFieldComponent<T extends SearchItem>
    extends AsyncHandler
    implements OnChanges, ControlValueAccessor
{
    private _changed = signal(0);
    private _debounced_search = signal('');
    /** Name of the items being query'd */
    public readonly label = input<string>(undefined);
    /** Placeholder to display on the form input */
    public readonly placeholder = input<string>(undefined);
    /** `id` of the text input, for a `label[for]`. Without it the placeholder names the input */
    public readonly inputId = input<string | null>(null);
    public readonly placeholder_text = computed(
        () =>
            this.placeholder() ||
            `Search${this.label() ? ` for ${this.label()}` : ''}...`,
    );
    /** Limit available options to these */
    public readonly options = input<readonly T[]>(undefined);
    /** Whether the form field should be disabled */
    public readonly disabled = input<boolean>(false);
    public readonly cva_disabled = signal(false);
    public readonly is_disabled = computed(
        () => this.disabled() || this.cva_disabled(),
    );
    public readonly display_list = input<boolean>(false);
    public readonly clear_on_select = input<boolean>(false);
    /** Function for filtering out options */
    public readonly exclude = input<(_: T, search: string) => boolean>(
        (v, search) =>
            (v.name || '').toLowerCase().indexOf(search) < 0 &&
            (v.driver?.name || '').toLowerCase().indexOf(search) < 0 &&
            (v.email || '').toLowerCase().indexOf(search) < 0 &&
            (v.notes || '').toLowerCase().indexOf(search) < 0 &&
            (v.description || '').toLowerCase().indexOf(search) < 0,
    );
    /** Minimum number of characters needed to start a server query */
    public readonly minLength = input(0);
    /** The parent can load the options independently of the search request. */
    public readonly loading = input(false);
    /**
     * Service used for searching items. A new function queries again.
     * `signal` aborts when a newer search starts, so pass it to the request
     */
    public readonly query_fn = input<SearchFn<T>>(() => Promise.resolve([]));
    /** Currently selected item */
    public active_item = signal(null);
    /** Current display value of the search input field  */
    public search_str = signal('');
    /**
     * Whether the input had focus. The autocomplete shows the items only
     * after focus, so it does not load them before. A visible list loads at once.
     */
    public readonly opened = signal(false);
    private readonly _items = resource({
        params: () => ({
            changed: this._changed(),
            query: this._debounced_search(),
            options: this.options(),
            min_length: this.minLength(),
            query_fn: this.query_fn(),
            load: this.opened() || this.display_list(),
        }),
        loader: async ({ params, abortSignal }) => {
            const { query, options, min_length, query_fn, load } = params;
            if (!load) return [] as T[];
            const trimmed_query = query.trim();
            if (options?.length) return options;
            if (trimmed_query.length < min_length) return [];
            return query_fn(trimmed_query, abortSignal);
        },
    });
    public readonly is_loading = computed(
        () => this.loading() || this._items.isLoading(),
    );
    /** Re-evaluate exclusions when the selection changes between requests. */
    public readonly item_list = computed(() => {
        if (!this._items.hasValue()) return [];
        const search = this._debounced_search().trim().toLowerCase();
        const exclude = this.exclude();
        return this._items.value().filter((item) => !exclude?.(item, search));
    });
    public readonly search_feedback = computed(() => {
        const query = this.search_str();
        if (query !== this._debounced_search() || this.is_loading()) return '';
        if (this._items.error()) return 'COMMON.LIST_LOAD_ERROR';
        const length = query.trim().length;
        return length && length >= this.minLength()
            ? 'COMMON.NO_SEARCH_RESULTS'
            : '';
    });
    /** Form control on change handler */
    private _onChange: (_: T) => void;
    /** Form control on touch handler */
    private _onTouch: (_: T) => void;

    private readonly _input_el =
        viewChild<ElementRef<HTMLInputElement>>('input');

    public get items() {
        const options = this.options();
        return options?.length ? options : this.item_list();
    }

    /** Map of item names to their IDs */
    public readonly item_name: WritableSignal<HashMap<string>> = signal({});

    constructor() {
        super();
        effect(() => {
            const query = this.search_str();
            this.timeout(
                'search',
                () => this._debounced_search.set(query),
                400,
            );
        });
        effect(() => {
            this.item_list();
            this._updateNameMap();
        });
    }

    public ngOnChanges(changes: SimpleChanges): void {
        if (changes.options) this._changed.set(Date.now());
    }

    /**
     * Reset the search string back to the name of the active item
     */
    public resetSearchString() {
        if (this.clear_on_select()) {
            // The next keystroke can arrive before ngModel updates the input.
            this.active_item.set(null);
            this.search_str.set('');
            const input = this._input_el()?.nativeElement;
            if (input) input.value = '';
            return;
        }
        this.timeout(
            'value',
            () => {
                if (this.active_item()) {
                    this.search_str.set(
                        (this.active_item().name || this.search_str()).trim(),
                    );
                }
                if (this._input_el()?.nativeElement)
                    this._input_el().nativeElement.value =
                        this.search_str() || '';
            },
            50,
        );
    }

    /** Select the item that the user picked in the autocomplete */
    public pickOption(value: unknown) {
        const item = this.item_list().find((option) => option === value);
        if (!item) return;
        this.search_str.set(item.name || '' + item.id);
        this.setValue(item);
    }

    /**
     * Update the form field value
     * @param new_value New value to set on the form field
     */
    public setValue(new_value: T): void {
        if (this.is_disabled()) return;
        this.active_item.set(new_value);
        if (this._onChange) {
            this._onChange(new_value);
        }
        this.markTouched();
        this.resetSearchString();
    }

    /**
     * Update local value when form control value is changed
     * @param value The new value for the component
     */
    public writeValue(value: T) {
        this.active_item.set(value);
        if (!value) this.search_str.set('');
        this.resetSearchString();
    }

    /**
     * Registers a callback function that is called when the
     * control's value changes in the UI.
     * @param fn The callback function to register
     */
    public registerOnChange(fn: (_: T) => void): void {
        this._onChange = fn;
    }

    /**
     * Registers a callback function is called by the forms API
     * on initialization to update the form model on blur.
     * @param fn The callback function to register
     */
    public registerOnTouched(fn: (_: T) => void): void {
        this._onTouch = fn;
    }

    public setDisabledState(disabled: boolean) {
        this.cva_disabled.set(disabled);
    }

    public markTouched() {
        this._onTouch?.(this.active_item());
    }

    /** Build the option label HTML for each item. Item values are escaped */
    private _updateNameMap() {
        const map = {};
        const list = this.items || [];
        for (const item of list) {
            if (isModule(item)) {
                const detail =
                    item.role === PlaceDriverRole.Service
                        ? item.uri
                        : item.role === PlaceDriverRole.Logic
                          ? item.control_system_id
                          : item.ip;
                map[item.id] = `${escapeHtml(
                    item.name || '<Unnamed>',
                )} <span class="small">${escapeHtml(detail)}</span>`;
            } else {
                map[item.id] = escapeHtml(
                    (item as unknown as { custom_name?: string }).custom_name ||
                        item.name ||
                        '<Unnamed>',
                );
            }
        }
        this.item_name.set(map);
    }
}
