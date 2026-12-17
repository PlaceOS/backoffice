import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { TestBed } from '@angular/core/testing';
import { expect, it, vi } from 'vitest';

import { LocaleService } from '../../../app/common/locale.service';
import {
    GroupBulkAddItem,
    GroupBulkAddModalComponent,
} from '../../../app/groups/group-bulk-add-modal.component';

it('keeps the selection while a failed group search is retried', async () => {
    const close = vi.fn();
    const query_fn = vi
        .fn<
            (query: string, signal: AbortSignal) => Promise<GroupBulkAddItem[]>
        >()
        .mockResolvedValueOnce([{ id: 'a', name: 'Alex' }])
        .mockRejectedValueOnce(new Error('Offline'))
        .mockResolvedValueOnce([{ id: 'b', name: 'Banksia' }])
        .mockResolvedValueOnce([])
        .mockResolvedValueOnce([{ id: 'a', name: 'Alex' }])
        .mockResolvedValueOnce([{ id: 'b', name: 'Banksia' }]);
    TestBed.configureTestingModule({
        providers: [
            { provide: DialogRef, useValue: { close } },
            {
                provide: DIALOG_DATA,
                useValue: { query_fn, empty_message: 'No matches' },
            },
            { provide: LocaleService, useValue: { get: (key: string) => key } },
        ],
    });
    const fixture = TestBed.createComponent(GroupBulkAddModalComponent);
    const view: HTMLElement = fixture.nativeElement;
    fixture.detectChanges();
    expect(view.querySelector('[role="progressbar"]')).toBeTruthy();
    expect(view.textContent).not.toContain('No matches');
    await fixture.whenStable();
    view.querySelector<HTMLElement>('li label span').click();
    const input = view.querySelector(
        'input[name="group-bulk-add-search"]',
    ) as HTMLInputElement;
    input.value = 'Bank';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(
        view.querySelector('input:checked').closest('label').textContent,
    ).toContain('Alex');
    view.querySelector<HTMLButtonElement>('[role="alert"] button').click();
    await fixture.whenStable();
    expect(query_fn).toHaveBeenLastCalledWith('Bank', expect.any(AbortSignal));
    expect(document.activeElement).toBe(input);
    expect(view.querySelector('[role="alert"]')).toBeNull();
    expect(view.querySelector('ul').textContent).not.toContain('Alex');
    expect(view.querySelector('ul').textContent).toContain('Banksia');
    view.querySelector<HTMLElement>('li label span').click();
    await fixture.whenStable();
    input.value = 'Missing';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(view.textContent).toContain('COMMON.NO_SEARCH_RESULTS');
    view.querySelector<HTMLButtonElement>('section button').click();
    await fixture.whenStable();
    expect(input.value).toBe('');
    expect(document.activeElement).toBe(input);
    expect(
        view.querySelector('input:checked').closest('label').textContent,
    ).toContain('Alex');
    expect(view.querySelectorAll('input:checked')).toHaveLength(2);
    input.value = 'Bank';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(view.querySelector('ul').textContent).not.toContain('Alex');
    view.querySelector<HTMLButtonElement>('footer button:last-child').click();
    expect(close).toHaveBeenCalledWith(
        expect.objectContaining({
            items: [
                { id: 'a', name: 'Alex' },
                { id: 'b', name: 'Banksia' },
            ],
        }),
    );
});
