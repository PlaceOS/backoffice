import { Dialog } from '@angular/cdk/dialog';
import {
    ApplicationRef,
    Pipe,
    PipeTransform,
    provideZonelessChangeDetection,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { OrganisationPickerComponent } from '../../../app/ui/organisation-picker.component';
import { TranslatePipe } from '../../../app/ui/translate.pipe';

const state = vi.hoisted(() => ({
    enforced: false,
    selected: null as { id: string } | null,
    list: [
        { id: 'org-home', name: 'Home' },
        { id: 'org-acme', name: 'Acme' },
    ],
}));
vi.mock('../../../app/common/organisation-access', () => ({
    canSelectAll: () => !state.enforced,
    tenancyEnforced: () => state.enforced,
    home_organisation: () => state.list[0],
    organisations: () => state.list,
    selected_organisation: () => state.selected,
}));

@Pipe({ name: 'translate' })
class TestTranslatePipe implements PipeTransform {
    transform(value: string) {
        return value;
    }
}

async function open() {
    const ref = TestBed.inject(Dialog).open(OrganisationPickerComponent);
    await TestBed.inject(ApplicationRef).whenStable();
    const closed = vi.fn();
    ref.closed.subscribe(closed);
    return closed;
}

function buttons() {
    return [
        ...document.querySelectorAll<HTMLButtonElement>(
            '[data-testid="organisations"] button',
        ),
    ];
}

describe('organisation picker', () => {
    beforeEach(() => {
        state.enforced = false;
        state.selected = null;
        TestBed.configureTestingModule({
            imports: [OrganisationPickerComponent],
            providers: [provideZonelessChangeDetection()],
        }).overrideComponent(OrganisationPickerComponent, {
            remove: { imports: [TranslatePipe] },
            add: { imports: [TestTranslatePipe] },
        });
    });
    afterEach(() => TestBed.inject(Dialog).closeAll());

    it('offers all organisations without enforcement', async () => {
        const closed = await open();
        expect(buttons().map((item) => item.textContent.trim())).toEqual([
            expect.stringContaining('ORGANISATIONS.ALL'),
            expect.stringContaining('Home'),
            expect.stringContaining('Acme'),
        ]);
        expect(
            document.querySelector('[aria-current="true"]')?.textContent,
        ).toContain('ORGANISATIONS.ALL');
        expect(
            document.querySelector('[data-testid="tenancy-status"]')
                ?.textContent,
        ).toContain('ORGANISATIONS.NOT_ENFORCED');
        buttons()[0].click();
        await TestBed.inject(ApplicationRef).whenStable();
        expect(closed).toHaveBeenCalledWith('');
    });

    it('marks the home organisation and returns the chosen one with enforcement', async () => {
        state.enforced = true;
        state.selected = state.list[0];
        const closed = await open();
        expect(buttons()).toHaveLength(2);
        expect(buttons()[0].textContent).toContain('ORGANISATIONS.HOME');
        expect(
            document.querySelector('[aria-current="true"]')?.textContent,
        ).toContain('Home');
        const input = document.querySelector<HTMLInputElement>(
            '#organisation-search',
        );
        input.value = 'ACM';
        input.dispatchEvent(new Event('input'));
        await TestBed.inject(ApplicationRef).whenStable();
        expect(buttons()).toHaveLength(1);
        buttons()[0].click();
        await TestBed.inject(ApplicationRef).whenStable();
        expect(closed).toHaveBeenCalledWith('org-acme');
    });
});
