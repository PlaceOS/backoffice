import { Dialog, DialogRef } from '@angular/cdk/dialog';
import {
    Component,
    Pipe,
    PipeTransform,
    provideZonelessChangeDetection,
    signal,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Subject } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { openConfirmModal } from '../../../app/overlays/confirm-modal.component';
import { ChipListComponent } from '../../../app/ui/controls/chip-list.component';
import { OptionComponent } from '../../../app/ui/controls/option.component';
import { SelectComponent } from '../../../app/ui/controls/select.component';
import { FullscreenModalShellComponent } from '../../../app/ui/fullscreen-modal-shell.component';
import { TranslatePipe } from '../../../app/ui/translate.pipe';

vi.mock('../../../app/overlays/confirm-modal.component', () => ({
    openConfirmModal: vi.fn(),
}));

@Pipe({ name: 'translate' })
class TestTranslatePipe implements PipeTransform {
    transform(value: string) {
        return value;
    }
}

@Component({
    imports: [
        OptionComponent,
        SelectComponent,
        FullscreenModalShellComponent,
        ChipListComponent,
    ],
    template: `
        <fullscreen-modal-shell [loading]="loading()">
            <div select-search><input type="search" /></div>
            <app-chip-list [value]="['Tag']" />
            <app-select value="a">
                <app-option value="a">A</app-option>
                <app-option value="b">B</app-option>
            </app-select>
        </fullscreen-modal-shell>
    `,
})
class TestFormComponent {
    public readonly loading = signal('');
}

describe('FullscreenModalShellComponent', () => {
    const escape = new Subject<KeyboardEvent>();
    const ref = {
        close: vi.fn(),
        disableClose: false,
        backdropClick: new Subject<MouseEvent>(),
        keydownEvents: escape,
    };

    function createForm() {
        TestBed.configureTestingModule({
            imports: [TestFormComponent],
            providers: [
                provideZonelessChangeDetection(),
                { provide: DialogRef, useValue: ref },
                { provide: Dialog, useValue: {} },
            ],
        }).overrideComponent(FullscreenModalShellComponent, {
            remove: { imports: [TranslatePipe] },
            add: { imports: [TestTranslatePipe] },
        });
        const fixture = TestBed.createComponent(TestFormComponent);
        fixture.detectChanges();
        const element: HTMLElement = fixture.nativeElement;
        const shell = fixture.debugElement.children[0]
            .componentInstance as FullscreenModalShellComponent;
        return { fixture, element, shell };
    }

    beforeEach(() => {
        vi.resetAllMocks();
        vi.mocked(openConfirmModal).mockResolvedValue({
            reason: undefined,
            loading: vi.fn(),
            close: vi.fn(),
        });
    });

    it('closes on Escape when nothing was edited', async () => {
        createForm();
        expect(ref.disableClose).toBe(true);
        escape.next(new KeyboardEvent('keydown', { key: 'Escape' }));
        await Promise.resolve();
        expect(openConfirmModal).not.toHaveBeenCalled();
        expect(ref.close).toHaveBeenCalled();
    });

    it('asks before closing once a field was typed in', async () => {
        const { element } = createForm();
        element
            .querySelector('main')
            .dispatchEvent(new Event('input', { bubbles: true }));
        escape.next(new KeyboardEvent('keydown', { key: 'Escape' }));
        await Promise.resolve();
        expect(openConfirmModal).toHaveBeenCalled();
        expect(ref.close).not.toHaveBeenCalled();
    });

    it('closes both dialogs once discarding is confirmed', async () => {
        const confirm = {
            reason: 'done' as const,
            loading: vi.fn(),
            close: vi.fn(),
        };
        vi.mocked(openConfirmModal).mockResolvedValue(confirm);
        const { element, shell } = createForm();
        element
            .querySelector('main')
            .dispatchEvent(new Event('input', { bubbles: true }));
        await shell.close();
        expect(confirm.close).toHaveBeenCalled();
        expect(ref.close).toHaveBeenCalled();
    });

    it('keeps the summary available while filtering the options', async () => {
        const { fixture, element, shell } = createForm();
        shell.validation.set('Check name');
        await fixture.whenStable();
        const filter = element.querySelector('[select-search] input');
        filter.dispatchEvent(new Event('input', { bubbles: true }));
        expect(shell.validation()).toBe('Check name');
        expect(
            element.querySelector<HTMLElement>('[role="alert"]').tabIndex,
        ).toBe(0);
    });

    it('asks before closing after a chip was removed', async () => {
        const { element, shell } = createForm();
        shell.validation.set('Check name');
        element.querySelector<HTMLElement>('.chip-action').click();
        expect(shell.validation()).toBe('');
        await shell.close();
        expect(openConfirmModal).toHaveBeenCalled();
        expect(ref.close).not.toHaveBeenCalled();
    });

    it('asks before closing after a select was changed by keyboard', async () => {
        const { element, shell } = createForm();
        const select = element.querySelector<HTMLElement>('app-select');
        shell.validation.set('Check name');
        select.focus();
        select.dispatchEvent(
            new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }),
        );
        expect(shell.validation()).toBe('Check name');
        await shell.close();
        expect(openConfirmModal).toHaveBeenCalled();
    });

    it('does not count moving between fields as an edit', async () => {
        const { element, shell } = createForm();
        element
            .querySelector('app-select')
            .dispatchEvent(
                new KeyboardEvent('keydown', { key: 'Tab', bubbles: true }),
            );
        await shell.close();
        expect(openConfirmModal).not.toHaveBeenCalled();
        expect(ref.close).toHaveBeenCalled();
    });

    it.each(['footer button:last-child', 'main input[type=search]'])(
        'blocks dismissal while saving and restores focus to %s if the form stays open',
        async (selector) => {
            const { fixture, shell, element } = createForm();
            const control = element.querySelector<HTMLElement>(selector);
            control.focus();
            fixture.componentInstance.loading.set('Saving...');
            await fixture.whenStable();
            await shell.close();
            expect(ref.close).not.toHaveBeenCalled();
            expect(document.activeElement).toBe(
                element.querySelector('[role="status"]'),
            );
            fixture.componentInstance.loading.set('');
            await fixture.whenStable();
            expect(document.activeElement).toBe(control);
        },
    );
});
