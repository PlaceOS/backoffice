import { Dialog } from '@angular/cdk/dialog';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { reconciliation, type ReconciliationFinding } from '@placeos/ts-client';
import { mockPage } from '@placeos/ts-client/compat';
import { expect, it, vi } from 'vitest';
import { ReconciliationStateService } from '../../app/admin/reconciliation/reconciliation-state.service';
import { ReconciliationComponent } from '../../app/admin/reconciliation/reconciliation.component';

vi.mock('@placeos/ts-client', async (importOriginal) => ({
    ...(await importOriginal<typeof import('@placeos/ts-client')>()),
    reconciliation: { query: vi.fn() },
}));

function finding(
    resource_id: string,
    reason: string,
    resource_type = 'zone',
): ReconciliationFinding {
    return {
        resource_type,
        resource_id,
        organisation_id: null,
        reason,
        related_type: null,
        related_id: null,
        related_organisation_id: null,
    };
}

it('selects only the findings that show and can be planned, and keeps the others', async () => {
    const zone_1 = finding('zone-1', 'unknown_owner');
    const zone_2 = finding('zone-2', 'missing_reference');
    // A domain with no organisation cannot be planned
    const domain = finding('auth-1', 'missing_reference', 'authority');
    vi.mocked(reconciliation.query).mockResolvedValue(
        mockPage({ data: [zone_1, zone_2, domain], total: 3 }),
    );
    TestBed.configureTestingModule({
        providers: [
            { provide: Dialog, useValue: {} },
            { provide: Router, useValue: {} },
        ],
    });
    const state = TestBed.inject(ReconciliationStateService);
    const view = TestBed.runInInjectionContext(
        () => new ReconciliationComponent(),
    );
    await state.loadFindings(0);
    const selected = () => [...view.selected()].sort();

    view.toggle(zone_1);
    await state.setFilters({ reason: 'missing_reference' });
    view.toggleAll();
    expect(selected()).toEqual([view.key(zone_1), view.key(zone_2)].sort());
    view.toggleAll();
    expect(selected()).toEqual([view.key(zone_1)]);
    // The hidden selection does not count, and is not planned
    expect(view.visible_selection()).toEqual([]);
});
