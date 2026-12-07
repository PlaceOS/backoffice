import { TestBed } from '@angular/core/testing';
import {
    type JsonValue,
    reconciliation,
    type ReconciliationFinding,
    type UtilsReconciliationPreview,
} from '@placeos/ts-client';
import { mockPage, mockReply } from '@placeos/ts-client/compat';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
    canPlanFinding,
    groupFindings,
    MAX_OPERATION_IDS,
    operationForFindings,
    operationProblem,
    readReceipt,
    type ReconciliationOperation,
    ReconciliationStateService,
} from '../../app/admin/reconciliation/reconciliation-state.service';

vi.mock('@placeos/ts-client', async (importOriginal) => {
    const actual = await importOriginal<typeof import('@placeos/ts-client')>();
    return {
        ...actual,
        reconciliation: {
            query: vi.fn(),
            preview: vi.fn(),
            apply: vi.fn(),
            show: vi.fn(),
        },
    };
});
const api = vi.mocked(reconciliation);

function finding(
    details: Partial<ReconciliationFinding> = {},
): ReconciliationFinding {
    return {
        resource_type: 'zone',
        resource_id: 'zone-1',
        organisation_id: null,
        reason: 'unknown_owner',
        related_type: null,
        related_id: null,
        related_organisation_id: null,
        ...details,
    };
}

function preview(
    details: Partial<UtilsReconciliationPreview> = {},
): UtilsReconciliationPreview {
    return {
        digest: 'digest-1',
        operations: [],
        changes: [
            {
                resource_type: 'zone',
                resource_id: 'zone-1',
                source_organisation_id: null,
                target_organisation_id: 'org-a',
            },
        ],
        blockers: [],
        retained_organisations: [],
        access_changes: [],
        grant_changes: [],
        warnings: [],
        target_grant_effects: [],
        ...details,
    };
}

/** The result of a request that the API refused with `status` */
function failure(status: number, body: JsonValue = null) {
    return {
        ok: false as const,
        error: {
            kind: 'http' as const,
            status,
            message: null,
            body,
            text: null,
        },
    };
}

const CLAIM: ReconciliationOperation = {
    kind: 'claim',
    resource_type: 'zone',
    resource_ids: ['zone-1'],
    target_organisation_id: 'org-a',
};

describe('reconciliation operations', () => {
    it('claims unowned findings and reassigns owned ones', () => {
        expect(operationForFindings([finding()], 'org-a')).toEqual(CLAIM);
        expect(
            operationForFindings(
                [finding({ resource_type: 'sys', organisation_id: 'org-b' })],
                'org-a',
            ),
        ).toMatchObject({
            kind: 'reassign',
            resource_type: 'sys',
            source_organisation_id: 'org-b',
        });
        expect(
            operationForFindings(
                [finding({ organisation_id: 'org-b' })],
                'org-a',
            ).kind,
        ).toBe('move_zone_tree');
        expect(
            operationForFindings(
                [
                    finding({
                        resource_type: 'authority',
                        organisation_id: 'org-b',
                    }),
                ],
                'org-a',
            ).kind,
        ).toBe('move_domain');
    });

    it('groups findings by type and owner, once per resource, in chunks of 500', () => {
        const many = Array.from({ length: MAX_OPERATION_IDS + 1 }, (_, i) =>
            finding({ resource_id: `zone-${i}` }),
        );
        const groups = groupFindings([
            ...many,
            finding({ resource_id: 'zone-0', reason: 'missing_reference' }),
            finding({ resource_type: 'sys', resource_id: 'sys-1' }),
            finding({ resource_id: 'zone-x', organisation_id: 'org-b' }),
        ]);
        expect(groups.map((group) => group.length)).toEqual([500, 1, 1, 1]);
    });

    it('cannot plan a domain with no organisation', () => {
        // A domain move needs the current organisation
        expect(canPlanFinding(finding({ resource_type: 'authority' }))).toBe(
            false,
        );
        expect(
            canPlanFinding(
                finding({
                    resource_type: 'authority',
                    organisation_id: 'org-b',
                }),
            ),
        ).toBe(true);
        expect(canPlanFinding(finding())).toBe(true);
    });

    it('reports invalid operations', () => {
        expect(operationProblem(CLAIM)).toBe('');
        expect(operationProblem({ ...CLAIM, target_organisation_id: '' })).toBe(
            'RECONCILIATION.PROBLEM_TARGET',
        );
        expect(
            operationProblem({ ...CLAIM, source_organisation_id: 'org-b' }),
        ).toBe('RECONCILIATION.PROBLEM_CLAIM_SOURCE');
        expect(operationProblem({ ...CLAIM, kind: 'reassign' })).toBe(
            'RECONCILIATION.PROBLEM_SOURCE',
        );
        expect(
            operationProblem({
                ...CLAIM,
                kind: 'reassign',
                source_organisation_id: 'org-a',
            }),
        ).toBe('RECONCILIATION.PROBLEM_SAME_OWNER');
        expect(operationProblem({ ...CLAIM, resource_type: 'authority' })).toBe(
            'RECONCILIATION.PROBLEM_TYPE',
        );
        expect(operationProblem({ ...CLAIM, resource_ids: [] })).toBe(
            'RECONCILIATION.PROBLEM_IDS',
        );
        expect(
            operationProblem({
                kind: 'merge_organisations',
                source_organisation_id: 'org-b',
                target_organisation_id: 'org-a',
            }),
        ).toBe('');
    });
});

describe('ReconciliationStateService', () => {
    let state: ReconciliationStateService;

    beforeEach(() => {
        vi.resetAllMocks();
        localStorage.clear();
        TestBed.resetTestingModule();
        state = TestBed.inject(ReconciliationStateService);
        api.query.mockResolvedValue(mockPage({ data: [finding()], total: 1 }));
    });

    it('loads a page of findings with the filters', async () => {
        await state.setFilters({ resource_type: 'zone', resource_id: ' z ' });
        expect(api.query).toHaveBeenLastCalledWith({
            resource_type: 'zone',
            resource_id: 'z',
            limit: 100,
            offset: 0,
        });
        await state.loadFindings(2);
        expect(api.query.mock.lastCall[0].offset).toBe(200);
        expect(state.findings()).toHaveLength(1);
        expect(state.total()).toBe(1);
    });

    it('filters the loaded page by reason without a request', async () => {
        await state.loadFindings();
        const calls = api.query.mock.calls.length;
        await state.setFilters({ reason: 'ownership_mismatch' });
        expect(api.query).toHaveBeenCalledTimes(calls);
        expect(state.findings()).toHaveLength(0);
    });

    it('shows that the caller is not a cluster administrator', async () => {
        api.query.mockResolvedValue(failure(403));
        await state.loadFindings();
        expect(state.forbidden()).toBe(true);
        expect(state.error()).toBe('');
    });

    it('discards the preview when the plan changes', async () => {
        api.preview.mockResolvedValue(mockReply(preview()));
        state.addOperations([CLAIM]);
        await state.runPreview();
        expect(state.can_apply()).toBe(true);
        state.addOperations([{ ...CLAIM, resource_ids: ['zone-2'] }]);
        expect(state.preview()).toBeNull();
        expect(state.can_apply()).toBe(false);
    });

    it('does not preview an invalid plan', async () => {
        state.addOperations([{ ...CLAIM, target_organisation_id: '' }]);
        expect(state.can_preview()).toBe(false);
        expect(await state.runPreview()).toBeNull();
        expect(api.preview).not.toHaveBeenCalled();
    });

    it('cannot apply a preview with blockers', async () => {
        api.preview.mockResolvedValue(
            mockReply(
                preview({
                    blockers: [
                        {
                            code: 'name_collision',
                            resource_type: 'zone',
                            resource_id: 'zone-1',
                            message: 'name in use',
                        },
                    ],
                }),
            ),
        );
        state.addOperations([CLAIM]);
        await state.runPreview();
        expect(state.can_apply()).toBe(false);
        expect(await state.apply()).toBe('');
        expect(api.apply).not.toHaveBeenCalled();
    });

    it('applies once with the same key on retry and remembers the receipt', async () => {
        api.preview.mockResolvedValue(mockReply(preview()));
        api.apply
            .mockResolvedValueOnce({
                ok: false,
                error: { kind: 'network', message: 'Failed to fetch' },
            })
            .mockResolvedValueOnce(mockReply({ id: 'receipt-1' }));
        state.addOperations([CLAIM]);
        await state.runPreview();
        expect(await state.apply()).toBe('');
        expect(await state.apply()).toBe('receipt-1');
        const [first, second] = api.apply.mock.calls;
        expect(first[0].body.idempotency_key).toBeTruthy();
        expect(second[0]).toEqual(first[0]);
        expect(second[0].body).toMatchObject({
            operations: [CLAIM],
            digest: 'digest-1',
        });
        expect(state.operations()).toEqual([]);
        expect(state.recent_receipts()).toEqual(['receipt-1']);
        expect(
            JSON.parse(
                localStorage.getItem('BACKOFFICE.reconciliation.receipts')!,
            ),
        ).toEqual(['receipt-1']);
    });

    it('keeps the plan unchanged while it applies', async () => {
        api.preview.mockResolvedValue(mockReply(preview()));
        let reply: (value: Awaited<ReturnType<typeof api.apply>>) => void;
        api.apply.mockReturnValue(new Promise((resolve) => (reply = resolve)));
        state.addOperations([CLAIM]);
        await state.runPreview();
        const applying = state.apply();
        expect(state.plan_locked()).toBe(true);
        // A findings load, also a failed one, leaves the apply alone
        api.query.mockResolvedValue(failure(502));
        await state.loadFindings();
        expect(state.findings_error()).toBeTruthy();
        expect(state.error()).toBe('');
        expect(state.plan_locked()).toBe(true);
        expect(await state.apply()).toBe('');
        expect(api.apply).toHaveBeenCalledTimes(1);
        state.addOperations([{ ...CLAIM, resource_ids: ['zone-2'] }]);
        state.removeOperation(0);
        state.clearPlan();
        expect(state.operations()).toEqual([CLAIM]);
        expect(state.preview()).not.toBeNull();
        reply!(mockReply({ id: 'receipt-1' }));
        expect(await applying).toBe('receipt-1');
        expect(state.plan_locked()).toBe(false);
    });

    it('enables Apply for a preview that only moves grants', async () => {
        api.preview.mockResolvedValue(
            mockReply(
                preview({
                    changes: [],
                    grant_changes: [
                        {
                            grant_id: 'grant-1',
                            user_id: 'user-1',
                            source_scope_id: 'zone-b',
                            target_scope_id: 'zone-a',
                            permissions: 1,
                            expires_at: null,
                        },
                    ],
                }),
            ),
        );
        state.addOperations([CLAIM]);
        await state.runPreview();
        expect(state.can_apply()).toBe(true);
    });

    it('keeps the plan when the apply response has no receipt ID', async () => {
        api.preview.mockResolvedValue(mockReply(preview()));
        api.apply.mockResolvedValue(mockReply({}));
        state.addOperations([CLAIM]);
        await state.runPreview();
        expect(await state.apply()).toBe('');
        expect(state.operations()).toEqual([CLAIM]);
        expect(state.error()).toBeTruthy();
    });

    it('asks for a new preview when ownership changed', async () => {
        api.preview.mockResolvedValue(mockReply(preview()));
        api.apply.mockResolvedValue(failure(409));
        state.addOperations([CLAIM]);
        await state.runPreview();
        await state.apply();
        expect(state.preview()).toBeNull();
        expect(state.error()).toBe('RECONCILIATION.ERROR_CONFLICT');
    });

    it('asks to split a plan that is too large', async () => {
        api.preview.mockResolvedValue(
            failure(400, { error: 'too large', code: 'plan_too_large' }),
        );
        state.addOperations([CLAIM]);
        await state.runPreview();
        expect(state.error()).toBe('RECONCILIATION.ERROR_TOO_LARGE');
    });

    it('limits a plan to 50 operations', () => {
        expect(
            state.addOperations(Array.from({ length: 51 }, () => CLAIM)),
        ).toBe(false);
        expect(state.operations()).toHaveLength(0);
        expect(state.error()).toBe('RECONCILIATION.PROBLEM_TOO_MANY');
    });

    it('reports a missing receipt', async () => {
        api.show.mockResolvedValue(failure(404));
        expect(await state.loadReceipt('nope')).toBeNull();
        expect(state.error()).toBe('RECONCILIATION.RECEIPT_NOT_FOUND');
    });

    it('reads a receipt, and fills the change lists that a result leaves out', async () => {
        const { changes } = preview();
        api.show.mockResolvedValue(
            mockReply({
                id: 'receipt-1',
                actor_id: 'user-1',
                authority_id: 'auth-1',
                api_key_id: null,
                digest: 'digest-1',
                created_at: '2026-12-07T01:00:00Z',
                result: { id: 'receipt-1', digest: 'digest-1', changes },
            }),
        );
        const receipt = await state.loadReceipt('receipt-1');
        expect(receipt).toMatchObject({
            id: 'receipt-1',
            api_key_id: null,
            created_at: '2026-12-07T01:00:00Z',
        });
        expect(receipt.result.changes).toEqual(changes);
        expect(receipt.result.blockers).toEqual([]);
        expect(state.recent_receipts()).toEqual(['receipt-1']);
    });

    it('refuses a receipt whose result is not a change set', () => {
        expect(() => readReceipt({ id: 'receipt-1', result: 'done' })).toThrow(
            /Receipt is invalid/,
        );
    });
});
