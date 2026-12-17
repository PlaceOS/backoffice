import { DragDropModule } from '@angular/cdk/drag-drop';
import {
    CdkVirtualScrollViewport,
    ScrollingModule,
} from '@angular/cdk/scrolling';
import { NgTemplateOutlet } from '@angular/common';
import {
    afterNextRender,
    ChangeDetectionStrategy,
    Component,
    computed,
    DestroyRef,
    effect,
    ElementRef,
    inject,
    Injector,
    input,
    model,
    output,
    Signal,
    signal,
    TemplateRef,
    untracked,
    viewChild,
} from '@angular/core';
import { DisplayDensityService } from '../common/display-density.service';
import { i18n } from '../common/locale.service';
import { Subscribable } from '../common/signals';
import { CustomTooltipComponent } from './custom-tooltip.component';
import { IconComponent } from './icon.component';
import { TranslatePipe } from './translate.pipe';

export interface TableColumn {
    key: string;
    name: string;
    /** Show the name only to screen readers, e.g. for a column of buttons */
    hide_name?: boolean;
    sortable?: boolean;
    sort_fn?: (a: unknown, b: unknown) => number;
    content?: string | TemplateRef<unknown> | Component;
    size?: string;
    /** Size the column for this many icon buttons at the current density. */
    action_count?: number;
    show?: boolean;
    /**
     * Pin the column to an edge while the table scrolls sideways. A pinned
     * column that has other pinned columns between it and its edge needs a
     * length `size` on those columns, e.g. `9rem`. Virtual tables do not pin.
     */
    sticky?: 'start' | 'end';
    /**
     * Let the column move into the row details when the table is too narrow.
     * Higher numbers move first, but a column that is empty in every row
     * moves before all others. Columns without a priority always show.
     * The table counts the first length in `size` as the column's smallest
     * width, or 8rem when `size` has no length. Virtual tables do not fold.
     */
    priority?: number;
    /** Put the header and value at the end of the cell, e.g. for numbers */
    align?: 'start' | 'end';
    /**
     * Cut a long value to one line. `middle` keeps the last part of the
     * value, e.g. the number at the end of an ID. The full value shows on
     * hover. Only for columns without `content`, and the column needs a
     * length `size` to be narrower than its text.
     */
    truncate?: 'end' | 'middle';
}

/** Rows of the table. 7.x data has `readonly` arrays */
type TableData<T> =
    | readonly T[]
    | Signal<readonly T[]>
    | Subscribable<readonly T[]>;

/** Sorted column of a table. Null when unsorted. */
export type TableSort = { key: string; reverse: boolean } | null;

/** Shared collator for the default sort. Same order as `localeCompare`. */
const COLLATOR = new Intl.Collator();

/** Widths of the reorder handle and row details columns */
const HANDLE_WIDTH = '2.5rem';
const EXPAND_WIDTH = '2.5rem';
/** Smallest width of a column without a length in its `size`, in rem */
const DEFAULT_MIN_WIDTH_REM = 8;
/** Longest end part that a middle cut keeps after a separator */
const MIDDLE_TAIL_MAX = 12;
/** End part that a middle cut keeps when the text has no near separator */
const MIDDLE_TAIL = 6;

/** Text key for the default sort of non-number values */
function sortKey(value: unknown): string {
    return typeof value === 'string' ? value : (JSON.stringify(value) ?? '');
}

/** Whether a cell value has no data: nothing, empty text or an empty list */
function isEmptyValue(value: unknown) {
    if (Array.isArray(value)) return value.length === 0;
    return value === null || value === undefined || value === '';
}

/**
 * Smallest width of a column in pixels, from the first length in its `size`.
 * Supports `px`, `rem` and `em`, alone or as the minimum of `minmax()`.
 */
export function columnMinWidth(size: string | undefined, rem: number) {
    const min = size?.match(/^minmax\(\s*([^,]+),/)?.[1] ?? size ?? '';
    const length = min.trim().match(/^(\d*\.?\d+)(px|rem|em)$/);
    if (!length) return DEFAULT_MIN_WIDTH_REM * rem;
    return Number(length[1]) * (length[2] === 'px' ? 1 : rem);
}

/** CSS sum of lengths, for the offset of a pinned column */
function sumLengths(lengths: readonly string[]): string {
    if (!lengths.length) return '0px';
    return lengths.length === 1 ? lengths[0] : `calc(${lengths.join(' + ')})`;
}

/**
 * Split text for a middle cut. The end part starts at the last separator,
 * e.g. `-045` of `mod-bld-01-045`, or is the last 6 characters.
 */
export function splitMiddle(text: string): [string, string] {
    const separator = Math.max(
        ...['-', '_', '.', '/', ':', ' '].map((_) => text.lastIndexOf(_)),
    );
    const start =
        separator > 0 && text.length - separator <= MIDDLE_TAIL_MAX
            ? separator
            : text.length - MIDDLE_TAIL;
    if (start <= 0) return [text, ''];
    return [text.slice(0, start), text.slice(start)];
}

@Component({
    selector: 'simple-table',
    template: `
        @if (can_reorder()) {
            <span #move_status class="sr-only" role="status"></span>
        }
        <div
            role="table"
            [attr.aria-rowcount]="
                virtual_enabled() && data_length() ? data_length() + 1 : null
            "
            [class.virtual-table]="virtual_enabled()"
            class="border-divider grid rounded-lg border text-left"
            [style.gridTemplateColumns]="column_template()"
            cdkDropList
            (cdkDropListDropped)="
                ondrop.emit([$event.previousIndex, $event.currentIndex])
            "
        >
            <div
                role="row"
                class="contents"
                [attr.aria-rowindex]="virtual_enabled() ? 1 : null"
            >
                @if (can_reorder()) {
                    <div
                        role="columnheader"
                        class="border-divider sticky top-0 flex items-center justify-between border-b px-2"
                        [class.sticky-start]="sticky().lead"
                        [style.left]="sticky().lead?.[0]"
                        [style.gridArea]="gridSquare(1, 1)"
                    >
                        <span class="sr-only">
                            {{ 'COMMON.MOVE_ROW' | translate }}
                        </span>
                    </div>
                }
                @if (expandable()) {
                    <div
                        role="columnheader"
                        class="border-divider sticky top-0 flex items-center justify-center border-b"
                        [class.sticky-start]="sticky().lead"
                        [style.left]="sticky().lead?.[expand_column()]"
                        [style.gridArea]="gridSquare(1, 1 + expand_column())"
                    >
                        <!-- Lists the folded columns, and opens them in every row -->
                        <button
                            hidden-columns
                            type="button"
                            customTooltip
                            xPosition="start"
                            yPosition="top"
                            [content]="hidden_columns_popup"
                            class="flex h-6 min-w-7 items-center justify-center rounded-md px-1 text-xs font-medium tabular-nums"
                            [attr.aria-label]="
                                'COMMON.HIDDEN_COLUMNS'
                                    | translate
                                        : {
                                              count: collapsed_columns().length,
                                          }
                            "
                        >
                            +{{ collapsed_columns().length }}
                        </button>
                    </div>
                }
                @for (
                    column of visible_columns();
                    track column.key;
                    let i = $index
                ) {
                    @let sorted = sort()?.key === column.key;
                    @let can_sort_column =
                        can_sort() && column.sortable !== false;
                    @let pin = sticky().columns[i];
                    <div
                        header
                        role="columnheader"
                        [id]="'column-' + column.key"
                        class="border-divider sticky top-0 flex min-w-0 border-b"
                        [style.gridArea]="gridSquare(1, 1 + lead_count() + i)"
                        [attr.aria-sort]="
                            sorted
                                ? sort().reverse
                                    ? 'descending'
                                    : 'ascending'
                                : null
                        "
                        [class.active]="sorted"
                        [class.sticky-start]="pin.side === 'start'"
                        [class.sticky-end]="pin.side === 'end'"
                        [style.left]="pin.side === 'start' ? pin.offset : null"
                        [style.right]="pin.side === 'end' ? pin.offset : null"
                        [attr.sticky-edge]="pin.edge ? pin.side : null"
                    >
                        @if (can_sort_column) {
                            <button
                                type="button"
                                ripple
                                class="flex w-full items-center justify-between gap-2 px-4 py-1 text-left"
                                [class.flex-row-reverse]="
                                    column.align === 'end'
                                "
                                (click)="setSort(column.key)"
                            >
                                <span
                                    class="text-[0.8125rem] font-medium"
                                    [class.sr-only]="column.hide_name"
                                >
                                    {{ column.name || column.key }}
                                </span>
                                <icon class="text-(length:--icon-size)">
                                    {{
                                        sorted && sort()?.reverse
                                            ? 'arrow_upward'
                                            : 'arrow_downward'
                                    }}
                                </icon>
                            </button>
                        } @else {
                            <span
                                class="flex w-full items-center px-4 py-1 text-[0.8125rem] font-medium"
                                [class.justify-end]="column.align === 'end'"
                                [class.sr-only]="column.hide_name"
                            >
                                {{ column.name || column.key }}
                            </span>
                        }
                    </div>
                }
            </div>
            @if (virtual_enabled() && data_length()) {
                <cdk-virtual-scroll-viewport
                    [itemSize]="row_height()"
                    [minBufferPx]="row_height() * 4"
                    [maxBufferPx]="row_height() * 8"
                    [style.height.px]="data_length() * row_height()"
                >
                    <div
                        *cdkVirtualFor="
                            let row of data_view();
                            let i = index;
                            trackBy: trackRow
                        "
                        role="row"
                        class="grid overflow-hidden"
                        [style.height.px]="row_height()"
                        [style.gridTemplateColumns]="column_template()"
                        [attr.aria-rowindex]="i + 2"
                    >
                        <ng-container
                            *ngTemplateOutlet="
                                row_template;
                                context: { row, index: i }
                            "
                        />
                    </div>
                </cdk-virtual-scroll-viewport>
            } @else {
                @for (
                    row of data_view();
                    track row['id'] || $index;
                    let i = $index
                ) {
                    @if (can_reorder()) {
                        <div
                            role="row"
                            class="grid"
                            cdkDrag
                            [style.gridArea]="
                                i + 2 + '/1/' + (i + 2) + '/' + -1
                            "
                            [style.gridTemplateColumns]="column_template()"
                        >
                            <div
                                *cdkDragPlaceholder
                                class="border-base-300 bg-base-200 h-16 w-full border-2 border-dashed"
                                [style.gridColumn]="'1 / -1'"
                            ></div>
                            <div
                                role="cell"
                                handle
                                class="border-divider flex items-center justify-center px-1"
                                [style.gridColumn]="'1 / 2'"
                                [class.border-b]="
                                    i !== data_length() - 1 &&
                                    !(expandable() && isOpen(row))
                                "
                                [class.sticky-start]="sticky().lead"
                                [style.left]="sticky().lead?.[0]"
                                [style.backgroundColor]="color()[i]"
                            >
                                <button
                                    icon
                                    ripple
                                    class="h-full w-full min-w-0 rounded-none"
                                    [attr.aria-label]="
                                        'COMMON.MOVE_ROW' | translate
                                    "
                                    aria-keyshortcuts="ArrowUp ArrowDown"
                                    [attr.data-reorder]="i"
                                    cdkDragHandle
                                    (keydown.arrowup)="moveRow(i, -1, $event)"
                                    (keydown.arrowdown)="moveRow(i, 1, $event)"
                                >
                                    <icon>drag_indicator</icon>
                                </button>
                            </div>
                            <ng-container
                                *ngTemplateOutlet="
                                    row_template;
                                    context: { row: row, index: i }
                                "
                            />
                        </div>
                    } @else {
                        <div role="row" class="contents">
                            <ng-container
                                *ngTemplateOutlet="
                                    row_template;
                                    context: { row: row, index: i }
                                "
                            />
                        </div>
                    }
                }
            }
            @if (!data_view().length) {
                <div role="row" class="contents">
                    <div
                        role="cell"
                        [style.gridColumn]="'1 / -1'"
                        class="empty text-muted flex items-center justify-center p-4 text-center"
                    >
                        {{ empty_message() }}
                    </div>
                </div>
            }
        </div>
        <!--
            Cells of one row. Cells set only their grid column, so they flow
            into the next grid row in order, and open row details take a
            full row of their own.
        -->
        <ng-template #row_template let-row="row" let-i="index">
            @let last = i === data_length() - 1;
            @let open = expandable() && isOpen(row);
            @if (expandable()) {
                <div
                    role="cell"
                    class="border-divider flex items-center justify-center"
                    [style.gridColumn]="gridColumn(expand_column())"
                    [class.border-b]="!last && !open"
                    [class.sticky-start]="sticky().lead"
                    [style.left]="sticky().lead?.[expand_column()]"
                    [attr.data-row]="i"
                    [style.backgroundColor]="color()[i]"
                >
                    <button
                        type="button"
                        class="hover:bg-base-200 flex size-7 items-center justify-center rounded-md"
                        [attr.aria-expanded]="open"
                        [attr.aria-controls]="open ? 'row-details-' + i : null"
                        [attr.aria-label]="
                            (open
                                ? 'COMMON.HIDE_DETAILS'
                                : 'COMMON.SHOW_DETAILS'
                            ) | translate
                        "
                        (click)="toggleDetails(row)"
                    >
                        <icon
                            class="text-(length:--icon-size) transition-transform motion-reduce:transition-none"
                            [class.rotate-90]="open"
                        >
                            chevron_right
                        </icon>
                    </button>
                </div>
            }
            @for (column of visible_columns(); track column; let j = $index) {
                @let pin = sticky().columns[j];
                <div
                    role="cell"
                    class="border-divider flex min-w-0 items-center"
                    [class.justify-between]="column.align !== 'end'"
                    [class.justify-end]="column.align === 'end'"
                    [class.tabular-nums]="column.align === 'end'"
                    [style.gridColumn]="gridColumn(lead_count() + j)"
                    [class.border-b]="!last && !open"
                    [class.sticky-start]="pin.side === 'start'"
                    [class.sticky-end]="pin.side === 'end'"
                    [style.left]="pin.side === 'start' ? pin.offset : null"
                    [style.right]="pin.side === 'end' ? pin.offset : null"
                    [attr.sticky-edge]="pin.edge ? pin.side : null"
                    [attr.data-row]="i"
                    [style.backgroundColor]="color()[i]"
                >
                    <ng-container
                        *ngTemplateOutlet="
                            cell_content;
                            context: { column, row, i }
                        "
                    />
                </div>
            }
            @if (open) {
                <dl
                    row-details
                    [id]="'row-details-' + i"
                    class="border-divider m-0 grid grid-cols-[repeat(auto-fill,minmax(12rem,1fr))] gap-x-6 gap-y-1 py-2 pr-4 pl-10"
                    [style.gridColumn]="'1 / -1'"
                    [class.border-b]="!last"
                    [attr.data-row]="i"
                >
                    @for (column of collapsed_columns(); track column.key) {
                        <div class="min-w-0">
                            <dt class="text-muted px-4 text-xs">
                                {{ column.name || column.key }}
                            </dt>
                            <dd class="m-0 flex min-h-8 items-center">
                                <ng-container
                                    *ngTemplateOutlet="
                                        cell_content;
                                        context: { column, row, i }
                                    "
                                />
                            </dd>
                        </div>
                    }
                </dl>
            }
        </ng-template>
        <!-- Content of one cell. Rows and the row details use it. -->
        <ng-template #cell_content let-column="column" let-row="row" let-i="i">
            @switch (columnType(column)) {
                @default {
                    @let value = row[column.key];
                    @if (isEmptyValue(value)) {
                        <span class="text-muted px-4 py-3">
                            <span aria-hidden="true">&mdash;</span>
                            <span class="sr-only">
                                {{ 'COMMON.EMPTY' | translate }}
                            </span>
                        </span>
                    } @else if (column.truncate === 'middle') {
                        @let parts = splitMiddle(value + '');
                        <span
                            class="flex min-w-0 px-4 py-3 whitespace-nowrap"
                            (mouseenter)="titleIfTruncated($event)"
                        >
                            <span class="truncate">{{ parts[0] }}</span>
                            <span class="shrink-0">{{ parts[1] }}</span>
                        </span>
                    } @else if (column.truncate === 'end') {
                        <span
                            class="min-w-0 truncate px-4 py-3"
                            (mouseenter)="titleIfTruncated($event)"
                        >
                            {{ value }}
                        </span>
                    } @else {
                        <div class="min-w-0 px-4 py-3 wrap-anywhere">
                            {{ value }}
                        </div>
                    }
                }
                @case ('template') {
                    <ng-container
                        *ngTemplateOutlet="
                            template(column);
                            context: {
                                first: i === 0,
                                last: i === data_length() - 1,
                                index: i,
                                data: row[column.key],
                                row: row,
                                key: column.key,
                                name: column.name || column.key,
                            }
                        "
                    />
                }
            }
        </ng-template>
        <!-- Popup of the header "+N" button: the folded columns -->
        <ng-template #hidden_columns_popup>
            <div
                class="bg-surface border-rim mt-1 flex w-64 flex-col gap-2 rounded-lg border p-3 text-sm shadow-(--shadow-floating)"
            >
                <p class="text-muted m-0 text-xs">
                    {{ 'COMMON.HIDDEN_COLUMNS_INFO' | translate }}
                </p>
                <ul class="m-0 flex list-none flex-col gap-1 p-0">
                    @for (column of collapsed_columns(); track column.key) {
                        <li class="truncate">
                            {{ column.name || column.key }}
                        </li>
                    }
                </ul>
                <button
                    btn
                    type="button"
                    class="inverse min-h-9 text-sm"
                    (click)="toggleAllDetails()"
                >
                    {{
                        (all_open()
                            ? 'COMMON.HIDE_ALL_DETAILS'
                            : 'COMMON.SHOW_ALL_DETAILS'
                        ) | translate
                    }}
                </button>
            </div>
        </ng-template>
    `,
    styles: [
        `
            :host {
                display: block;
                min-width: 100%;
                container-type: inline-size;
                --table-background: var(--surface);
                --table-tint: color-mix(in srgb, var(--accent) 6%, transparent);
            }
            [role='table'] {
                font-size: var(--control-text);
            }
            /* Standard tables pin their headers and columns to the page scroller. */
            :host > [role='table']:not(.virtual-table) {
                min-width: min-content;
                overflow: clip;
                /* Size the row, so wrapped cells can grow together on resize. */
                grid-template-rows: auto;
                grid-auto-rows: minmax(var(--table-row-height), auto);
            }

            :host:has(.virtual-table) {
                height: 100%;
                min-height: 0;
            }
            /* Scroll header and rows sideways together, inside the border. */
            .virtual-table {
                max-height: 100%;
                grid-template-rows: max-content minmax(0, 1fr);
                overflow: auto;
            }
            [role='cell'].empty {
                position: sticky;
                left: 0;
                max-width: calc(100cqi - 2px);
            }
            /* Short lists end at the last row. Only the body scrolls vertically. */
            cdk-virtual-scroll-viewport {
                grid-column: 1 / -1;
                min-height: 0;
                max-height: 100%;
            }
            /*
             * Layers, low to high: body cells 0, pinned body cells 5, column
             * headers 10, pinned column headers 15. Pinned cells must be above
             * the cells that scroll under them. Set here and not with
             * utilities, as utilities sit under #placeos and would win.
             */
            [role='cell'] {
                position: relative;
                z-index: 0;
            }
            /* Quiet header: small muted text on a light tint. Opaque, as it is sticky. */
            [role='columnheader'] {
                min-height: var(--control-height);
                z-index: 10;
                overflow-wrap: anywhere;
                color: var(--muted);
                background-color: var(--canvas);
            }
            [role='columnheader'].active {
                color: var(--base-content);
            }
            [header] icon {
                opacity: 0;
            }
            [header]:hover icon,
            [header] button:focus-visible icon {
                opacity: 0.3;
            }
            [header].active icon {
                opacity: 1;
                color: var(--accent);
            }
            /*
             * Lines only between rows, so tint the row under the pointer. The
             * tint is an image, so pinned cells keep their solid background.
             */
            [role='row']:hover > [role='cell'],
            [role='row']:hover > [row-details] {
                background-image: linear-gradient(
                    var(--table-tint),
                    var(--table-tint)
                );
            }
            /* Pinned columns. Body cells need a solid background to hide what scrolls under them. */
            .sticky-start,
            .sticky-end {
                position: sticky;
            }
            [role='cell']:is(.sticky-start, .sticky-end) {
                z-index: 5;
                background-color: var(--table-background);
            }
            [role='columnheader']:is(.sticky-start, .sticky-end) {
                z-index: 15;
            }
            /* A line or shadow shows that columns are out of view under a pinned edge */
            @supports not (animation-timeline: scroll()) {
                [sticky-edge='start'] {
                    border-right: 1px solid var(--divider);
                }
                [sticky-edge='end'] {
                    border-left: 1px solid var(--divider);
                }
            }
            @supports (animation-timeline: scroll()) {
                [sticky-edge='start'] {
                    animation: table-edge-start linear both;
                    animation-timeline: scroll(nearest inline);
                }
                [sticky-edge='end'] {
                    animation: table-edge-end linear both;
                    animation-timeline: scroll(nearest inline);
                }
            }
            @keyframes table-edge-start {
                from {
                    box-shadow: none;
                }
                1%,
                to {
                    box-shadow: 6px 0 8px -6px var(--shade);
                }
            }
            @keyframes table-edge-end {
                from,
                99% {
                    box-shadow: -6px 0 8px -6px var(--shade);
                }
                to {
                    box-shadow: none;
                }
            }
            /* The "+N" button that lists the folded columns */
            [hidden-columns] {
                color: var(--base-content);
                background-color: color-mix(
                    in srgb,
                    var(--base-content) 8%,
                    transparent
                );
            }
            [hidden-columns]:hover {
                background-color: color-mix(
                    in srgb,
                    var(--base-content) 15%,
                    transparent
                );
            }
            /* Drag handles stay quiet until the row is in use */
            [handle] button {
                cursor: grab;
                opacity: 0.4;
                transition: opacity var(--hover);
            }
            [role='row']:hover [handle] button,
            [handle] button:focus-visible {
                opacity: 1;
            }
            @media print {
                .sticky-start,
                .sticky-end {
                    position: static;
                }
            }
        `,
    ],
    imports: [
        ScrollingModule,
        DragDropModule,
        CustomTooltipComponent,
        IconComponent,
        NgTemplateOutlet,
        TranslatePipe,
    ],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SimpleTableComponent<T = Record<string, unknown>> {
    public readonly data = input<TableData<T>>(undefined);
    public readonly columns = input<TableColumn[]>([]);
    public readonly sortable = input(false);
    public readonly can_reorder = input(false);
    /** Row height at standard density. Zero disables virtual scrolling. */
    public readonly virtual_row_height = input(0);
    private readonly _display = inject(DisplayDensityService);
    // Preserve the extra space requested by tables with two lines or avatars.
    public readonly row_height = computed(
        () =>
            this._display.row_height() +
            Math.max(0, this.virtual_row_height() - 56),
    );
    public readonly virtual_enabled = computed(
        () => this.virtual_row_height() > 0 && !this.can_reorder(),
    );
    private readonly _viewport = viewChild(CdkVirtualScrollViewport);
    public readonly trackRow = (index: number, row: T) => row['id'] ?? index;
    public readonly color = input<Record<number, string>>({});
    public readonly empty_message = input('No data to list');

    public readonly enter_row = output<number>();
    public readonly ondrop = output<[number, number]>();

    public readonly active_columns = computed(() =>
        this.columns()
            .filter((_) => _.show !== false)
            .map((column) => {
                const count = column.action_count;
                if (!count) return column;
                // Action groups use px-2 on each side and gap-1 between buttons.
                const width =
                    count * this._display.control_height() +
                    (1 + (count - 1) / 4) * this._rem;
                return { ...column, size: width + 'px' };
            }),
    );
    /** Sorted column. Bind it to keep the sort when the page closes. */
    public readonly sort = model<TableSort>(null);

    // Internal signal to hold the actual data array
    private readonly _data = signal<readonly T[]>([]);

    // Computed data view with sorting. Returned as is when there is no sort.
    public readonly data_view = computed(() => {
        let data = this._data();
        const current_sort = this.sort();

        if (current_sort && data.length) {
            const { key, reverse } = current_sort;
            const direction = reverse ? -1 : 1;
            const sort_fn = this.column(key)?.sort_fn;
            if (sort_fn) {
                data = [...data].sort(
                    (a, b) => direction * sort_fn(a[key], b[key]),
                );
            } else if (typeof data[0][key] === 'number') {
                data = [...data].sort((a, b) => direction * (a[key] - b[key]));
            } else {
                // Build each text key once, not once per comparison
                const keyed = data.map((row) => ({
                    row,
                    sort_key: sortKey(row[key]),
                }));
                keyed.sort(
                    (a, b) =>
                        direction * COLLATOR.compare(a.sort_key, b.sort_key),
                );
                data = keyed.map((item) => item.row);
            }
        }

        return data;
    });

    // Computed data length
    public readonly data_length = computed(() => this._data().length);

    /** Whether a column can fold into the row details */
    private readonly _can_fold = computed(
        () =>
            !this.virtual_enabled() &&
            this.active_columns().some((_) => _.priority != null),
    );
    /** Width of the table in pixels. Set only when a column can fold. */
    private readonly _width = signal(0);
    /** Root font size in pixels, to convert column sizes */
    private readonly _rem =
        parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    /** Rows that show their folded columns, by `id` or by row */
    public readonly expanded = signal<ReadonlySet<unknown>>(new Set());

    /**
     * Columns that move into the row details so that the rest fit the width
     * of the table. Empty columns first, then the highest priority, then the
     * last column. Folded columns that fit in the space left show again.
     */
    public readonly collapsed_columns = computed(
        () => {
            const width = this._width();
            if (!width || !this._can_fold()) return [];
            const columns = this.active_columns();
            const rem = this._rem;
            const data = this.data_view();
            let required = columns.reduce(
                (total, _) => total + columnMinWidth(_.size, rem),
                this.can_reorder() ? parseFloat(HANDLE_WIDTH) * rem : 0,
            );
            // The border of the grid is 1px on each side
            const space = width - 2;
            if (required <= space) return [];
            required += parseFloat(EXPAND_WIDTH) * rem;
            // A key that no row has is not data, e.g. of a template column.
            // A table without rows has no empty columns.
            const empty = (column: TableColumn) =>
                data.some(
                    (row) => row != null && column.key in (row as object),
                ) && data.every((row) => isEmptyValue(row[column.key]));
            const order = columns
                .map((column, index) => ({ column, index }))
                .filter((_) => _.column.priority != null)
                .map((_) => ({ ..._, empty: empty(_.column) }))
                .sort(
                    (a, b) =>
                        +b.empty - +a.empty ||
                        b.column.priority - a.column.priority ||
                        b.index - a.index,
                );
            const hidden = new Set<TableColumn>();
            for (const { column } of order) {
                if (required <= space) break;
                hidden.add(column);
                required -= columnMinWidth(column.size, rem);
            }
            // A wide column can free more space than the table needs
            for (let i = order.length - 1; i >= 0; i--) {
                const { column } = order[i];
                const size = columnMinWidth(column.size, rem);
                if (!hidden.has(column) || required + size > space) continue;
                hidden.delete(column);
                required += size;
            }
            return columns.filter((_) => hidden.has(_));
        },
        {
            equal: (a, b) =>
                a.length === b.length && a.every((_, i) => _ === b[i]),
        },
    );

    /** Columns that show as cells */
    public readonly visible_columns = computed(() => {
        const hidden = new Set(this.collapsed_columns());
        return this.active_columns().filter((_) => !hidden.has(_));
    });

    /** Whether rows have an expander for their folded columns */
    public readonly expandable = computed(
        () => this.collapsed_columns().length > 0,
    );

    /** Widths of the grid columns before the first data column */
    private readonly _lead = computed(() => [
        ...(this.can_reorder() ? [HANDLE_WIDTH] : []),
        ...(this.expandable() ? [EXPAND_WIDTH] : []),
    ]);
    /** Number of grid columns before the first data column */
    public readonly lead_count = computed(() => this._lead().length);
    /** Zero based grid column of the row details expander. It follows the reorder handle */
    public readonly expand_column = computed(() =>
        this.can_reorder() ? 1 : 0,
    );

    // Computed column count
    public readonly column_count = computed(
        () => this.visible_columns().length,
    );

    /**
     * Pin side, offset and edge of each visible column. `lead` has the
     * offsets of the reorder and expander columns, which pin with the first
     * start column. Virtual tables scroll in their viewport, so do not pin.
     */
    public readonly sticky = computed(() => {
        const columns = this.visible_columns();
        const pins = columns.map(() => ({
            side: null as 'start' | 'end' | null,
            offset: '',
            edge: false,
        }));
        if (this.virtual_enabled()) return { lead: null, columns: pins };
        const lead = this._lead();
        const has_start = columns.some((_) => _.sticky === 'start');
        const start = has_start ? [...lead] : [];
        let last_start = -1;
        columns.forEach((column, index) => {
            if (column.sticky !== 'start') return;
            pins[index] = {
                side: 'start',
                offset: sumLengths(start),
                edge: false,
            };
            start.push(column.size || '0px');
            last_start = index;
        });
        const end: string[] = [];
        let first_end = -1;
        for (let index = columns.length - 1; index >= 0; index--) {
            if (columns[index].sticky !== 'end') continue;
            pins[index] = { side: 'end', offset: sumLengths(end), edge: false };
            end.push(columns[index].size || '0px');
            first_end = index;
        }
        if (last_start >= 0) pins[last_start].edge = true;
        if (first_end >= 0) pins[first_end].edge = true;
        return {
            lead:
                has_start && lead.length
                    ? lead.map((_, i) => sumLengths(lead.slice(0, i)))
                    : null,
            columns: pins,
        };
    });

    /** Whether every row shows its folded columns */
    public readonly all_open = computed(() => {
        const expanded = this.expanded();
        const data = this.data_view();
        return data.length > 0 && data.every((row) => expanded.has(rowId(row)));
    });

    public template(column: TableColumn) {
        return column.content as TemplateRef<unknown>;
    }

    private readonly _el = inject<ElementRef<HTMLElement>>(ElementRef);
    private _hover_row = -1;
    private readonly _move_status =
        viewChild<ElementRef<HTMLElement>>('move_status');
    /** Keyboard move waiting for the parent to update the data */
    private _pending_move: { index: number; row: string } | null = null;

    constructor() {
        // One native listener for row hover. Template listeners on each cell
        // would schedule an app tick per event; this emits only on a new row.
        const el = this._el.nativeElement;
        const onEnter = (event: Event) => {
            const cell = (event.target as Element).closest?.('[data-row]');
            const row = cell ? +cell.getAttribute('data-row') : -1;
            if (
                row < 0 ||
                (event.type === 'mouseover' && row === this._hover_row)
            )
                return;
            this._hover_row = row;
            this.enter_row.emit(row);
        };
        const onLeave = () => (this._hover_row = -1);
        el.addEventListener('mouseover', onEnter);
        el.addEventListener('touchstart', onEnter, { passive: true });
        el.addEventListener('mouseleave', onLeave);
        inject(DestroyRef).onDestroy(() => {
            el.removeEventListener('mouseover', onEnter);
            el.removeEventListener('touchstart', onEnter);
            el.removeEventListener('mouseleave', onLeave);
        });
        // Track the table width only when a column can fold
        effect((onCleanup) => {
            if (!this._can_fold() || typeof ResizeObserver === 'undefined') {
                return;
            }
            const observer = new ResizeObserver(() =>
                this._width.set(el.clientWidth),
            );
            observer.observe(el);
            onCleanup(() => observer.disconnect());
        });
        // Flex layouts can gain their final height after the viewport is created.
        effect((onCleanup) => {
            const viewport = this._viewport();
            if (!viewport || typeof ResizeObserver === 'undefined') return;
            const observer = new ResizeObserver(() =>
                viewport.checkViewportSize(),
            );
            observer.observe(viewport.elementRef.nativeElement);
            onCleanup(() => observer.disconnect());
        });
        // After a keyboard move, focus the handle of the moved row. Skip it if
        // the move did not happen (e.g. the user cancelled it), or if the user
        // has moved focus out of the table since.
        const injector = inject(Injector);
        effect(() => {
            const rows = this.data_view();
            const move = this._pending_move;
            if (!move) return;
            this._pending_move = null;
            if (JSON.stringify(rows[move.index]) !== move.row) return;
            // Keep each move independent of success toasts. Replace the text node
            // so two moves to the same position both update the live region.
            this._move_status()?.nativeElement.replaceChildren(
                i18n('COMMON.ROW_MOVED', {
                    position: move.index + 1,
                    count: rows.length,
                }),
            );
            afterNextRender(
                () => {
                    const active = document.activeElement;
                    if (active && active !== document.body) {
                        if (!el.contains(active)) return;
                    }
                    el.querySelector<HTMLElement>(
                        `[data-reorder="${move.index}"]`,
                    )?.focus();
                },
                { injector },
            );
        });
        // Handle signal, subscribable, or array data input.
        effect((onCleanup) => {
            const data = this.data();
            if (Array.isArray(data)) {
                this._data.set(data);
            } else if (typeof data === 'function') {
                this._data.set(data() || []);
            } else if (
                data &&
                typeof data === 'object' &&
                'subscribe' in data
            ) {
                const sub = data.subscribe((value) => {
                    this._data.set(value || []);
                });
                onCleanup(() => {
                    if (typeof sub === 'function') {
                        sub();
                    } else {
                        sub.unsubscribe();
                    }
                });
            } else {
                this._data.set([]);
            }
        });

        // A new sort changes which row sits at each index, so go back to the top
        effect(() => {
            this.sort();
            untracked(() => this._viewport()?.scrollToIndex(0));
        });
    }

    // Computed column template
    public readonly column_template = computed(() => {
        const template = this.visible_columns().map(
            (_) =>
                _.size ||
                (this.virtual_enabled() ? 'minmax(10rem, 1fr)' : 'auto'),
        );
        return [...this._lead(), ...template].join(' ');
    });

    public readonly can_sort = computed(
        () => !this.can_reorder() && this.sortable(),
    );

    /** Parts of a value with a middle cut, for the template */
    public readonly splitMiddle = splitMiddle;
    public readonly isEmptyValue = isEmptyValue;

    public column(key: string) {
        return this.active_columns().find((_) => _.key === key);
    }

    public columnType(column: TableColumn) {
        return column.content instanceof TemplateRef ? 'template' : 'raw';
    }

    public gridSquare(row: number, column: number) {
        return `${row} / ${column} / ${row + 1} / ${column + 1}`;
    }

    /** Grid column of the cell at a zero based column position */
    public gridColumn(position: number) {
        return `${position + 1} / ${position + 2}`;
    }

    /** Whether a row shows its folded columns */
    public isOpen(row: T) {
        return this.expanded().has(rowId(row));
    }

    /** Show or hide the folded columns of a row */
    public toggleDetails(row: T) {
        const key = rowId(row);
        const expanded = new Set(this.expanded());
        if (!expanded.delete(key)) expanded.add(key);
        this.expanded.set(expanded);
    }

    /** Show or hide the folded columns of every row */
    public toggleAllDetails() {
        this.expanded.set(
            this.all_open() ? new Set() : new Set(this.data_view().map(rowId)),
        );
    }

    /**
     * Show the full text of a cut-off cell as a native tooltip. The cut can
     * be on the element or on a `.truncate` part of it, e.g. a middle cut.
     */
    public titleIfTruncated(event: MouseEvent) {
        const element = event.currentTarget as HTMLElement;
        const parts = [
            element,
            ...Array.from(element.querySelectorAll<HTMLElement>('.truncate')),
        ];
        const cut = parts.some((_) => _.scrollWidth > _.clientWidth);
        element.title = cut ? element.textContent.trim() : '';
    }

    /** A cancelled or failed confirmation leaves the data unchanged. */
    public cancelMove() {
        this._pending_move = null;
    }

    /** Move a row up or down with the keyboard, like a drag and drop */
    public moveRow(index: number, offset: 1 | -1, event: Event) {
        event.preventDefault();
        const target = index + offset;
        if (target < 0 || target >= this.data_length()) return;
        this._pending_move = {
            index: target,
            row: JSON.stringify(this.data_view()[index]),
        };
        this.ondrop.emit([index, target]);
    }

    public setSort(key: string) {
        const current_sort = this.sort();
        if (!current_sort || current_sort.key !== key) {
            this.sort.set({ key, reverse: false });
        } else if (!current_sort.reverse) {
            this.sort.set({ key, reverse: true });
        } else {
            this.sort.set(null);
        }
    }
}

/** Key of a row for its open state: its `id`, or the row itself */
function rowId(row: unknown): unknown {
    return (row as { id?: unknown } | null)?.id ?? row;
}
