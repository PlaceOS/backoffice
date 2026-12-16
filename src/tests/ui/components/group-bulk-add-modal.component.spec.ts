import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { TestBed } from '@angular/core/testing';
import { expect, it, vi } from 'vitest';

import { LocaleService } from '../../../app/common/locale.service';
import {
    GroupBulkAddItem,
    GroupBulkAddModalComponent,
} from '../../../app/groups/group-bulk-add-modal.component';

it('keeps the selection while a failed group search is retried', async () => {
    const query_fn = vi
        .fn<
            (query: string, signal: AbortSignal) => Promise<GroupBulkAddItem[]>
        >()
        .mockResolvedValueOnce([{ id: 'a', name: 'Alex' }])
        .mockRejectedValueOnce(new Error('Offline'))
        .mockResolvedValueOnce([{ id: 'b', name: 'Banksia' }]);
    TestBed.configureTestingModule({
        providers: [
            { provide: DialogRef, useValue: { close: vi.fn() } },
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
    view.querySelector<HTMLButtonElement>('[aria-pressed]').click();
    const input = view.querySelector('input');
    input.value = 'Bank';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(view.querySelector('[aria-pressed="true"]').textContent).toContain(
        'Alex',
    );
    view.querySelector<HTMLButtonElement>('[role="alert"] button').click();
    await fixture.whenStable();
    expect(query_fn).toHaveBeenLastCalledWith('Bank', expect.any(AbortSignal));
    expect(document.activeElement).toBe(input);
    expect(view.querySelector('[role="alert"]')).toBeNull();
    expect(view.querySelector('[aria-pressed="true"]').textContent).toContain(
        'Alex',
    );
    expect(view.querySelector('[aria-pressed="false"]').textContent).toContain(
        'Banksia',
    );
});
