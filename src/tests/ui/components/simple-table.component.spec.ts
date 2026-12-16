import { CdkVirtualScrollViewport } from '@angular/cdk/scrolling';
import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as locale from '../../../app/common/locale.service';
import {
    SimpleTableComponent,
    splitMiddle,
    TableColumn,
} from '../../../app/ui/simple-table.component';

describe('SimpleTableComponent', () => {
    let component: SimpleTableComponent<Record<string, unknown>>;
    let fixture: ComponentFixture<
        SimpleTableComponent<Record<string, unknown>>
    >;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [SimpleTableComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(SimpleTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    afterEach(() => vi.restoreAllMocks());

    it('renders a bounded window with full-list row indices', async () => {
        vi.spyOn(
            CdkVirtualScrollViewport.prototype,
            'scrollToIndex',
        ).mockImplementation(() => undefined);
        fixture.componentRef.setInput(
            'data',
            Array.from({ length: 1000 }, (_, i) => ({
                id: `user-${i}`,
                name: `User ${i}`,
            })),
        );
        fixture.componentRef.setInput('columns', [
            { key: 'name', name: 'Name' },
        ]);
        fixture.componentRef.setInput('virtual_row_height', 64);
        fixture.detectChanges();
        await fixture.whenStable();
        const viewport = fixture.debugElement.query(
            By.directive(CdkVirtualScrollViewport),
        ).componentInstance as CdkVirtualScrollViewport;
        viewport.setRenderedRange({ start: 500, end: 512 });
        fixture.detectChanges();
        await fixture.whenStable();
        const rows = fixture.nativeElement.querySelectorAll(
            'cdk-virtual-scroll-viewport [role="row"]',
        ) as NodeListOf<HTMLElement>;
        expect(rows.length).toBe(12);
        expect(rows[0].textContent).toContain('User 500');
        expect(rows[0].getAttribute('aria-rowindex')).toBe('502');
        component.setSort('name');
        fixture.detectChanges();
        await fixture.whenStable();
        expect(component.data_view()).toHaveLength(1000);
    });

    it('emits enter_row once per hovered row', async () => {
        fixture.componentRef.setInput('data', [
            { id: '1', name: 'Item 1', value: 1 },
            { id: '2', name: 'Item 2', value: 2 },
        ]);
        fixture.componentRef.setInput('columns', [
            { key: 'name', name: 'Name' },
            { key: 'value', name: 'Value' },
        ]);
        fixture.detectChanges();
        await fixture.whenStable();
        const rows: number[] = [];
        component.enter_row.subscribe((row) => rows.push(row));
        const cells = fixture.nativeElement.querySelectorAll(
            '[data-row]',
        ) as NodeListOf<HTMLElement>;
        const hover = (el: HTMLElement) =>
            el.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
        hover(cells[0]);
        hover(cells[1]);
        hover(cells[2]);
        expect(rows).toEqual([0, 1]);
    });

    it('groups cells into rows under column headers with sort state', async () => {
        fixture.componentRef.setInput('data', [
            { id: '1', name: 'Item 1', value: 1 },
            { id: '2', name: 'Item 2', value: 2 },
        ]);
        fixture.componentRef.setInput('columns', [
            { key: 'name', name: 'Name' },
            { key: 'value', name: 'Value', sortable: false },
        ]);
        fixture.componentRef.setInput('sortable', true);
        component.setSort('name');
        fixture.detectChanges();
        await fixture.whenStable();
        const table: HTMLElement =
            fixture.nativeElement.querySelector('[role="table"]');
        const rows = table.querySelectorAll(':scope > [role="row"]');
        expect(rows.length).toBe(3);
        const headers = rows[0].querySelectorAll('[role="columnheader"]');
        expect(headers[0].getAttribute('aria-sort')).toBe('ascending');
        // Only sortable columns get a button
        expect(headers[0].querySelector('button')).not.toBeNull();
        expect(headers[1].querySelector('button')).toBeNull();
        expect(rows[1].querySelectorAll('[role="cell"]').length).toBe(2);
    });

    it('moves rows with the arrow keys and keeps focus on the moved row', async () => {
        // Without ids, rows are tracked by index and their elements do not move
        const rows = [
            { name: 'Item 1' },
            { name: 'Item 2' },
            { name: 'Item 3' },
        ];
        fixture.componentRef.setInput('data', rows);
        fixture.componentRef.setInput('columns', [
            { key: 'name', name: 'Name' },
        ]);
        fixture.componentRef.setInput('can_reorder', true);
        fixture.detectChanges();
        await fixture.whenStable();
        document.body.appendChild(fixture.nativeElement);
        vi.spyOn(locale, 'i18n').mockImplementation(
            (key, { position, count }) =>
                key === 'COMMON.ROW_MOVED'
                    ? `Position ${position} of ${count}`
                    : key,
        );
        const status: HTMLElement =
            fixture.nativeElement.querySelector('[role="status"]');
        const moves: [number, number][] = [];
        component.ondrop.subscribe((move) => moves.push(move));
        const handle = (i: number) =>
            fixture.nativeElement.querySelector(
                `[data-reorder="${i}"]`,
            ) as HTMLElement;
        const press = (i: number, key: string) =>
            handle(i).dispatchEvent(new KeyboardEvent('keydown', { key }));

        press(0, 'ArrowUp');
        press(2, 'ArrowDown');
        expect(moves).toEqual([]);

        handle(0).focus();
        press(0, 'ArrowDown');
        expect(moves).toEqual([[0, 1]]);
        // The parent applies the move
        fixture.componentRef.setInput('data', [rows[1], rows[0], rows[2]]);
        fixture.detectChanges();
        await fixture.whenStable();
        expect(document.activeElement).toBe(handle(1));

        expect(status.textContent).toBe('Position 2 of 3');
        const first = status.firstChild;

        // The same destination must be announced again for a different row.
        press(2, 'ArrowUp');
        fixture.componentRef.setInput('data', [rows[1], rows[2], rows[0]]);
        fixture.detectChanges();
        await fixture.whenStable();
        expect(status.textContent).toBe('Position 2 of 3');
        expect(status.firstChild).not.toBe(first);
        const second = status.firstChild;

        // Cancel leaves the data untouched. Deleting the middle row later
        // puts the last row at the requested index without a keyboard move.
        press(2, 'ArrowUp');
        component.cancelMove();
        handle(0).focus();
        fixture.componentRef.setInput('data', [rows[1], rows[0]]);
        fixture.detectChanges();
        await fixture.whenStable();
        expect(document.activeElement).toBe(handle(0));
        expect(status.firstChild).toBe(second);
        fixture.nativeElement.remove();
    });

    describe('column folding', () => {
        /** Resize callback of the table's observer */
        let resize: () => void = () => undefined;
        /** Make the table this many pixels wide, as a layout would */
        function setWidth(width: number) {
            Object.defineProperty(fixture.nativeElement, 'clientWidth', {
                value: width,
                configurable: true,
            });
            resize();
        }
        beforeEach(() =>
            vi.stubGlobal(
                'ResizeObserver',
                class {
                    constructor(callback: () => void) {
                        resize = callback;
                    }
                    observe() {
                        resize();
                    }
                    disconnect() {
                        resize = () => undefined;
                    }
                },
            ),
        );
        afterEach(() => vi.unstubAllGlobals());

        const columns: TableColumn[] = [
            { key: 'name', name: 'Name', size: '12rem' },
            { key: 'email', name: 'Email', size: '12rem', priority: 1 },
            { key: 'notes', name: 'Notes', size: '12rem', priority: 2 },
        ];

        it('folds the highest priority columns into the row details', async () => {
            setWidth(500);
            fixture.componentRef.setInput('data', [
                { id: '1', name: 'Item 1', email: 'a@b.c', notes: 'Note 1' },
            ]);
            fixture.componentRef.setInput('columns', columns);
            fixture.detectChanges();
            await fixture.whenStable();
            expect(component.collapsed_columns().map((_) => _.key)).toEqual([
                'notes',
            ]);
            expect(component.column_template()).toBe('2.5rem 12rem 12rem');
            const el: HTMLElement = fixture.nativeElement;
            expect(el.textContent).not.toContain('Note 1');

            el.querySelector<HTMLElement>(
                '[role=cell] [aria-expanded]',
            ).click();
            fixture.detectChanges();
            await fixture.whenStable();
            const details = el.querySelector('[row-details]');
            expect(details.querySelector('dt').textContent).toContain('Notes');
            expect(details.querySelector('dd').textContent).toContain('Note 1');

            // Row menus use the hovered row, so the details must name theirs
            const rows: number[] = [];
            component.enter_row.subscribe((row) => rows.push(row));
            details
                .querySelector('dd')
                .dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
            expect(rows).toEqual([0]);
        });

        it('folds empty columns first and shows them when there is room', async () => {
            setWidth(500);
            fixture.componentRef.setInput('data', [
                { id: '1', name: 'Item 1', email: null, notes: 'Note 1' },
            ]);
            fixture.componentRef.setInput('columns', columns);
            fixture.detectChanges();
            await fixture.whenStable();
            expect(component.collapsed_columns().map((_) => _.key)).toEqual([
                'email',
            ]);

            setWidth(600);
            fixture.detectChanges();
            await fixture.whenStable();
            expect(component.collapsed_columns()).toEqual([]);
            // An empty value shows a dash, with a name for screen readers
            const cell = fixture.nativeElement.querySelectorAll(
                '[role="cell"]',
            )[1] as HTMLElement;
            expect(cell.textContent).toContain('—');
            expect(cell.querySelector('.sr-only')).not.toBeNull();
        });

        it('folds reorderable tables with the expander after the handle', async () => {
            setWidth(300);
            fixture.componentRef.setInput('data', [{ id: '1', name: 'A' }]);
            fixture.componentRef.setInput('columns', columns);
            fixture.componentRef.setInput('can_reorder', true);
            fixture.detectChanges();
            await fixture.whenStable();
            expect(component.collapsed_columns().map((_) => _.key)).toEqual([
                'email',
                'notes',
            ]);
            expect(component.column_template()).toBe('2.5rem 2.5rem 12rem');
            expect(component.expand_column()).toBe(1);
        });
    });

    it('pins columns to their edges with the widths of the columns before them', async () => {
        fixture.componentRef.setInput('data', [{ id: '1', name: 'Item 1' }]);
        fixture.componentRef.setInput('columns', [
            { key: 'name', name: 'Name', size: '10rem', sticky: 'start' },
            { key: 'notes', name: 'Notes' },
            { key: 'state', name: 'State', size: '4rem', sticky: 'end' },
            { key: 'actions', name: 'Actions', size: '6rem', sticky: 'end' },
        ]);
        fixture.detectChanges();
        await fixture.whenStable();
        expect(component.sticky().columns).toEqual([
            { side: 'start', offset: '0px', edge: true },
            { side: null, offset: '', edge: false },
            { side: 'end', offset: '6rem', edge: true },
            { side: 'end', offset: '0px', edge: false },
        ]);
        const cells = fixture.nativeElement.querySelectorAll(
            '[role="cell"]',
        ) as NodeListOf<HTMLElement>;
        expect(cells[0].classList).toContain('sticky-start');
        expect(cells[2].style.right).toBe('6rem');
    });

    it('cuts the middle of a long value and keeps its end', () => {
        expect(splitMiddle('mod-bld-01-045')).toEqual(['mod-bld-01', '-045']);
        expect(splitMiddle('abcdefghijklmnop')).toEqual([
            'abcdefghij',
            'klmnop',
        ]);
        expect(splitMiddle('abc')).toEqual(['abc', '']);
    });

    describe('default state', () => {
        it('should have undefined data by default', () => {
            expect(component.data()).toBeUndefined();
        });

        it('should have empty columns by default', () => {
            expect(component.columns()).toEqual([]);
        });

        it('should not be sortable by default', () => {
            expect(component.sortable()).toBe(false);
        });

        it('should have default empty message', () => {
            expect(component.empty_message()).toBe('No data to list');
        });

        it('should have null sort by default', () => {
            expect(component.sort()).toBeNull();
        });
    });

    describe('data handling', () => {
        const test_columns: TableColumn[] = [
            { key: 'name', name: 'Name' },
            { key: 'value', name: 'Value' },
        ];

        it('should handle array data input', async () => {
            const data = [
                { id: '1', name: 'Item 1', value: 10 },
                { id: '2', name: 'Item 2', value: 20 },
            ];
            fixture.componentRef.setInput('data', data);
            fixture.componentRef.setInput('columns', test_columns);
            fixture.detectChanges();
            await fixture.whenStable();

            expect(component.data_length()).toBe(2);
            expect(component.data_view()).toEqual(data);
        });

        it('should handle signal data input', async () => {
            const data = signal([{ id: '1', name: 'Item 1', value: 10 }]);
            fixture.componentRef.setInput('data', data);
            fixture.componentRef.setInput('columns', test_columns);
            fixture.detectChanges();
            await fixture.whenStable();

            expect(component.data_length()).toBe(1);

            data.set([
                { id: '1', name: 'Item 1', value: 10 },
                { id: '2', name: 'Item 2', value: 20 },
            ]);
            fixture.detectChanges();
            await fixture.whenStable();

            expect(component.data_length()).toBe(2);
        });

        it('should handle null/undefined data', async () => {
            fixture.componentRef.setInput('data', null);
            fixture.detectChanges();
            await fixture.whenStable();

            expect(component.data_length()).toBe(0);
        });
    });

    describe('columns', () => {
        it('should filter out columns with show:false', async () => {
            const columns: TableColumn[] = [
                { key: 'name', name: 'Name', show: true },
                { key: 'hidden', name: 'Hidden', show: false },
                { key: 'value', name: 'Value' },
            ];
            fixture.componentRef.setInput('columns', columns);
            fixture.detectChanges();
            await fixture.whenStable();

            expect(component.active_columns().length).toBe(2);
            expect(
                component.active_columns().find((c) => c.key === 'hidden'),
            ).toBeUndefined();
        });

        it('should include columns without explicit show property', async () => {
            const columns: TableColumn[] = [
                { key: 'name', name: 'Name' },
                { key: 'value', name: 'Value' },
            ];
            fixture.componentRef.setInput('columns', columns);
            fixture.detectChanges();
            await fixture.whenStable();

            expect(component.active_columns().length).toBe(2);
        });

        it('should find column by key', async () => {
            const columns: TableColumn[] = [
                { key: 'name', name: 'Name' },
                { key: 'value', name: 'Value' },
            ];
            fixture.componentRef.setInput('columns', columns);
            fixture.detectChanges();
            await fixture.whenStable();

            expect(component.column('name')).toEqual(columns[0]);
            expect(component.column('nonexistent')).toBeUndefined();
        });
    });

    describe('sorting', () => {
        const test_columns: TableColumn[] = [
            { key: 'name', name: 'Name' },
            { key: 'value', name: 'Value' },
        ];

        it('should set sort on first call', async () => {
            fixture.componentRef.setInput('sortable', true);
            fixture.detectChanges();

            component.setSort('name');

            expect(component.sort()).toEqual({ key: 'name', reverse: false });
        });

        it('should toggle reverse on second call with same key', async () => {
            fixture.componentRef.setInput('sortable', true);
            fixture.detectChanges();

            component.setSort('name');
            component.setSort('name');

            expect(component.sort()).toEqual({ key: 'name', reverse: true });
        });

        it('should clear sort on third call with same key', async () => {
            fixture.componentRef.setInput('sortable', true);
            fixture.detectChanges();

            component.setSort('name');
            component.setSort('name');
            component.setSort('name');

            expect(component.sort()).toBeNull();
        });

        it('should reset to new key when different key is selected', async () => {
            fixture.componentRef.setInput('sortable', true);
            fixture.detectChanges();

            component.setSort('name');
            component.setSort('value');

            expect(component.sort()).toEqual({ key: 'value', reverse: false });
        });

        it('should sort string data ascending', async () => {
            const data = [
                { id: '1', name: 'Banana', value: 2 },
                { id: '2', name: 'Apple', value: 1 },
                { id: '3', name: 'Cherry', value: 3 },
            ];
            fixture.componentRef.setInput('data', data);
            fixture.componentRef.setInput('columns', test_columns);
            fixture.componentRef.setInput('sortable', true);
            fixture.detectChanges();
            await fixture.whenStable();

            component.setSort('name');
            fixture.detectChanges();
            await fixture.whenStable();

            const names = component.data_view().map((d) => d.name);
            expect(names).toEqual(['Apple', 'Banana', 'Cherry']);
        });

        it('should sort number data ascending', async () => {
            const data = [
                { id: '1', name: 'B', value: 20 },
                { id: '2', name: 'A', value: 10 },
                { id: '3', name: 'C', value: 30 },
            ];
            fixture.componentRef.setInput('data', data);
            fixture.componentRef.setInput('columns', test_columns);
            fixture.componentRef.setInput('sortable', true);
            fixture.detectChanges();
            await fixture.whenStable();

            component.setSort('value');
            fixture.detectChanges();
            await fixture.whenStable();

            const values = component.data_view().map((d) => d.value);
            expect(values).toEqual([10, 20, 30]);
        });

        it('should sort descending when reverse is true', async () => {
            const data = [
                { id: '1', name: 'B', value: 20 },
                { id: '2', name: 'A', value: 10 },
                { id: '3', name: 'C', value: 30 },
            ];
            fixture.componentRef.setInput('data', data);
            fixture.componentRef.setInput('columns', test_columns);
            fixture.componentRef.setInput('sortable', true);
            fixture.detectChanges();
            await fixture.whenStable();

            component.setSort('value');
            component.setSort('value'); // toggle reverse
            fixture.detectChanges();
            await fixture.whenStable();

            const values = component.data_view().map((d) => d.value);
            expect(values).toEqual([30, 20, 10]);
        });

        it('should sort mixed values by their text form', async () => {
            const data = [
                { id: '1', name: 'b' },
                { id: '2', name: undefined },
                { id: '3', name: 'a' },
            ];
            fixture.componentRef.setInput('data', data);
            fixture.componentRef.setInput('columns', test_columns);
            fixture.componentRef.setInput('sortable', true);
            fixture.detectChanges();
            await fixture.whenStable();

            component.setSort('name');
            component.setSort('name');
            fixture.detectChanges();
            await fixture.whenStable();

            const ids = component.data_view().map((d) => d.id);
            expect(ids).toEqual(['1', '3', '2']);
            expect(data.map((d) => d.id)).toEqual(['1', '2', '3']);
        });

        it('should use custom sort function when provided', async () => {
            const columns_with_sort: TableColumn[] = [
                {
                    key: 'name',
                    name: 'Name',
                    sort_fn: (a, b) =>
                        (b as string).length - (a as string).length,
                },
            ];
            const data = [
                { id: '1', name: 'A' },
                { id: '2', name: 'ABCD' },
                { id: '3', name: 'AB' },
            ];
            fixture.componentRef.setInput('data', data);
            fixture.componentRef.setInput('columns', columns_with_sort);
            fixture.componentRef.setInput('sortable', true);
            fixture.detectChanges();
            await fixture.whenStable();

            component.setSort('name');
            fixture.detectChanges();
            await fixture.whenStable();

            const names = component.data_view().map((d) => d.name);
            expect(names).toEqual(['ABCD', 'AB', 'A']);
        });
    });

    describe('column template', () => {
        it('should generate grid template with column sizes', async () => {
            const columns: TableColumn[] = [
                { key: 'name', name: 'Name', size: '1fr' },
                { key: 'value', name: 'Value', size: '2fr' },
            ];
            fixture.componentRef.setInput('columns', columns);
            fixture.detectChanges();
            await fixture.whenStable();

            expect(component.column_template()).toBe('1fr 2fr');
        });

        it('should use auto for columns without size', async () => {
            const columns: TableColumn[] = [
                { key: 'name', name: 'Name' },
                { key: 'value', name: 'Value', size: '100px' },
            ];
            fixture.componentRef.setInput('columns', columns);
            fixture.detectChanges();
            await fixture.whenStable();

            expect(component.column_template()).toBe('auto 100px');
        });

        it('should prepend reorder column width', async () => {
            const columns: TableColumn[] = [{ key: 'name', name: 'Name' }];
            fixture.componentRef.setInput('columns', columns);
            fixture.componentRef.setInput('can_reorder', true);
            fixture.detectChanges();
            await fixture.whenStable();

            expect(component.column_template()).toBe('2.5rem auto');
        });
    });

    describe('can_sort computed', () => {
        it('should return true when sortable and not reorderable', async () => {
            fixture.componentRef.setInput('sortable', true);
            fixture.componentRef.setInput('can_reorder', false);
            fixture.detectChanges();

            expect(component.can_sort()).toBe(true);
        });

        it('should return false when reorderable', async () => {
            fixture.componentRef.setInput('sortable', true);
            fixture.componentRef.setInput('can_reorder', true);
            fixture.detectChanges();

            expect(component.can_sort()).toBe(false);
        });

        it('should return false when not sortable', async () => {
            fixture.componentRef.setInput('sortable', false);
            fixture.componentRef.setInput('can_reorder', false);
            fixture.detectChanges();

            expect(component.can_sort()).toBe(false);
        });
    });

    describe('gridSquare helper', () => {
        it('should return correct grid area string', () => {
            expect(component.gridSquare(1, 2)).toBe('1 / 2 / 2 / 3');
            expect(component.gridSquare(3, 4)).toBe('3 / 4 / 4 / 5');
        });
    });

    describe('column_count computed', () => {
        it('should return columns count', async () => {
            const columns: TableColumn[] = [
                { key: 'a', name: 'A' },
                { key: 'b', name: 'B' },
            ];
            fixture.componentRef.setInput('columns', columns);
            fixture.detectChanges();
            await fixture.whenStable();

            expect(component.column_count()).toBe(2);
        });
    });

    describe('columnType method', () => {
        it('should return raw for string content', () => {
            const column: TableColumn = { key: 'name', name: 'Name' };
            expect(component.columnType(column)).toBe('raw');
        });
    });

    describe('empty state', () => {
        it('should show empty message when no data', async () => {
            fixture.componentRef.setInput('data', []);
            fixture.componentRef.setInput('columns', [
                { key: 'name', name: 'Name' },
            ] as TableColumn[]);
            fixture.detectChanges();
            await fixture.whenStable();

            const empty_el =
                fixture.nativeElement.querySelector('[role="cell"]');
            expect(empty_el).toBeTruthy();
            expect(empty_el.textContent.trim()).toBe('No data to list');
        });

        it('should show custom empty message', async () => {
            fixture.componentRef.setInput('data', []);
            fixture.componentRef.setInput('columns', [
                { key: 'name', name: 'Name' },
            ] as TableColumn[]);
            fixture.componentRef.setInput('empty_message', 'No items found');
            fixture.detectChanges();
            await fixture.whenStable();

            const empty_el =
                fixture.nativeElement.querySelector('[role="cell"]');
            expect(empty_el.textContent.trim()).toBe('No items found');
        });
    });
});
