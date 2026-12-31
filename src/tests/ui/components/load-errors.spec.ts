import { DIALOG_DATA } from '@angular/cdk/dialog';
import { TestBed } from '@angular/core/testing';
import { Module, modules, root } from '@placeos/ts-client';
import { CallFailed, mockReply } from '@placeos/ts-client/compat';
import { beforeEach, expect, it, vi } from 'vitest';

import { PlaceDetailsComponent } from '../../../app/admin/details.component';
import { LocaleService } from '../../../app/common/locale.service';
import { newItem } from '../../../app/common/placeos';
import { ModuleRuntimeErrorsModalComponent } from '../../../app/ui/module-runtime-errors-modal.component';

vi.mock('@placeos/ts-client', { spy: true });

beforeEach(() => {
    TestBed.configureTestingModule({
        providers: [
            { provide: DIALOG_DATA, useValue: 'mod-1' },
            { provide: LocaleService, useValue: { get: (key: string) => key } },
        ],
    });
});

it('shows an empty log for a missing log but lets the user retry a failed request', async () => {
    vi.mocked(modules.show).mockResolvedValue(
        mockReply(newItem(Module, { id: 'mod-1' })),
    );
    vi.mocked(modules.showError)
        .mockRejectedValueOnce(new Error('Offline'))
        .mockRejectedValueOnce(
            new CallFailed({
                kind: 'http',
                status: 404,
                message: null,
                body: null,
                text: null,
            }),
        );
    const fixture = TestBed.createComponent(ModuleRuntimeErrorsModalComponent);
    const view: HTMLElement = fixture.nativeElement;
    await vi.waitFor(() => {
        fixture.detectChanges();
        expect(view.querySelector('[role="alert"]')).toBeTruthy();
    });
    expect(view.textContent).not.toContain('MODULES.RUNTIME_ERRORS_NO');
    view.querySelector<HTMLButtonElement>('[role="alert"] button').click();
    await vi.waitFor(() => {
        fixture.detectChanges();
        expect(view.textContent).toContain('MODULES.RUNTIME_ERRORS_NO');
        expect(document.activeElement).toBe(
            view.querySelector('header button'),
        );
    });
});

it('shows empty backend services only after a successful request', async () => {
    vi.mocked(root.clusterVersion)
        .mockRejectedValueOnce(new Error('Offline'))
        .mockResolvedValueOnce(mockReply([]));
    const fixture = TestBed.createComponent(PlaceDetailsComponent);
    vi.spyOn(
        fixture.componentInstance,
        'loadPlatformDetails',
    ).mockResolvedValue();
    const view: HTMLElement = fixture.nativeElement;
    fixture.detectChanges();
    expect(view.querySelector('[role="progressbar"]')).toBeTruthy();
    await fixture.whenStable();
    expect(view.textContent).not.toContain('ADMIN.BACKEND_SERVICES_EMPTY');
    view.querySelector<HTMLButtonElement>('[role="alert"] button').click();
    await fixture.whenStable();
    expect(view.textContent).toContain('ADMIN.BACKEND_SERVICES_EMPTY');
    expect(document.activeElement?.textContent).toContain(
        'ADMIN.BACKEND_SERVICES',
    );
});
