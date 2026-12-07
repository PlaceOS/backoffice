import {
    type UtilsReconciliationOperation,
    type UtilsReconciliationPreview,
} from '@placeos/ts-client';
import { registerMockEndpoint } from '@placeos/ts-client/compat';
import { API, createMockStore, generateID, notFound } from '../common.mock';

/** Mock organisations: the management staff organisation and two customers */
export const MOCK_ORGANISATIONS = [
    {
        id: '0192f1c4-0000-7000-8000-000000000001',
        name: 'PlaceOS',
        partner_id: '0192f1c4-0000-7000-8000-0000000000a1',
        partner_staff: true,
    },
    {
        id: '0192f1c4-0000-7000-8000-000000000002',
        name: 'Acme Corporation',
        partner_id: '0192f1c4-0000-7000-8000-0000000000a1',
        partner_staff: false,
    },
    {
        id: '0192f1c4-0000-7000-8000-000000000003',
        name: 'Globex',
        partner_id: null,
        partner_staff: false,
    },
];

const [HOME] = MOCK_ORGANISATIONS;

function mockFlag(name: string) {
    try {
        return localStorage.getItem(`BACKOFFICE.mock.${name}`) === 'true';
    } catch {
        return false;
    }
}

/** Whether separation is enforced. Set `BACKOFFICE.mock.tenancy_enforced` to change */
const enforced = () => mockFlag('tenancy_enforced');

/** Act as an API without organisations. Set `BACKOFFICE.mock.tenancy_absent` */
const absent = () => mockFlag('tenancy_absent');

registerMockEndpoint({
    path: `${API}/organisations/current`,
    method: 'GET',
    callback: (request) => {
        if (absent()) notFound('Route');
        return currentReach(request.query_params['organisation_id']);
    },
});

function currentReach(selected?: string) {
    return {
        reach: 'cluster',
        enforcing: enforced(),
        organisation: HOME,
        partner: { id: HOME.partner_id, name: 'PlaceOS' },
        organisations: null,
        selection_required: false,
        selected_organisation_id: selected || HOME.id,
    };
}

registerMockEndpoint({
    path: `${API}/organisations`,
    method: 'GET',
    callback: () => MOCK_ORGANISATIONS,
    headers: () => ({ 'x-total-count': `${MOCK_ORGANISATIONS.length}` }),
});

registerMockEndpoint({
    path: `${API}/organisations/:id`,
    method: 'GET',
    callback: (request) =>
        MOCK_ORGANISATIONS.find(
            ({ id }) => id === request.route_params['id'],
        ) || notFound('Organisation'),
});

// ============ RECONCILIATION ============

const [, ACME] = MOCK_ORGANISATIONS;

const findings = createMockStore('reconciliation_findings', [
    {
        resource_type: 'zone',
        resource_id: 'zone-unowned-1',
        organisation_id: null,
        reason: 'unknown_owner',
        related_type: null,
        related_id: null,
        related_organisation_id: null,
    },
    {
        resource_type: 'sys',
        resource_id: 'sys-unowned-1',
        organisation_id: null,
        reason: 'unknown_owner',
        related_type: null,
        related_id: null,
        related_organisation_id: null,
    },
    {
        resource_type: 'mod',
        resource_id: 'mod-shared-1',
        organisation_id: ACME.id,
        reason: 'ownership_mismatch',
        related_type: 'sys',
        related_id: 'sys-globex-1',
        related_organisation_id: MOCK_ORGANISATIONS[2].id,
    },
]);

interface MockReceipt {
    id: string;
    idempotency_key: string;
    actor_id: string;
    authority_id: string;
    api_key_id: null;
    digest: string;
    plan: UtilsReconciliationPreview;
    result: Record<string, unknown>;
    created_at: string;
}

const receipts = createMockStore<Record<string, MockReceipt>>(
    'reconciliation_receipts',
    {},
);

/** Changes an operation makes to the mock findings */
function changesFor(operations: readonly UtilsReconciliationOperation[]) {
    return operations.flatMap((op) =>
        (op.resource_ids || []).map((id: string) => ({
            resource_type: op.resource_type,
            resource_id: id,
            source_organisation_id: op.source_organisation_id || null,
            target_organisation_id: op.target_organisation_id,
        })),
    );
}

function previewFor(
    operations: readonly UtilsReconciliationOperation[],
): UtilsReconciliationPreview {
    const changes = changesFor(operations);
    const blockers = operations
        .filter((op) => op.target_organisation_id === op.source_organisation_id)
        .map(() => ({
            code: 'same_owner',
            resource_type: 'organisations',
            resource_id: null,
            message: 'source and target must differ',
        }));
    return {
        digest: `mock-${JSON.stringify(operations).length}-${changes.length}`,
        operations,
        changes,
        blockers,
        retained_organisations: [],
        access_changes: [],
        grant_changes: [],
        warnings: [],
        target_grant_effects: [],
    };
}

function matchingFindings(query: Record<string, string>) {
    return findings().filter(
        (item) =>
            (!query['resource_type'] ||
                item.resource_type === query['resource_type']) &&
            (!query['resource_id'] ||
                item.resource_id === query['resource_id']),
    );
}

registerMockEndpoint({
    path: `${API}/reconciliation`,
    method: 'GET',
    callback: (request) => {
        const offset = +(request.query_params['offset'] || 0);
        const limit = +(request.query_params['limit'] || 100);
        return matchingFindings(request.query_params).slice(
            offset,
            offset + limit,
        );
    },
    headers: (request) => ({
        'x-total-count': `${matchingFindings(request.query_params).length}`,
    }),
});

registerMockEndpoint({
    path: `${API}/reconciliation/preview`,
    method: 'POST',
    callback: (request) => previewFor(request.body?.operations || []),
});

registerMockEndpoint({
    path: `${API}/reconciliation/apply`,
    method: 'POST',
    callback: (request) => {
        const { operations = [], digest, idempotency_key } = request.body || {};
        const existing = Object.values(receipts()).find(
            (item) => item.idempotency_key === idempotency_key,
        );
        if (existing) return existing.result;
        const plan = previewFor(operations);
        if (plan.digest !== digest || plan.blockers.length) {
            throw { status: 409, message: 'obtain a new preview' };
        }
        const id = `0192f1c4-${generateID(4)}-7000-8000-${generateID(12)}`;
        const result = {
            id,
            digest,
            changes: plan.changes,
            retained_organisations: [],
            access_changes: [],
            grant_changes: [],
            target_grant_effects: [],
        };
        const moved = new Set(
            plan.changes.map((c) => `${c.resource_type}|${c.resource_id}`),
        );
        findings.set(
            findings().filter(
                (item) =>
                    !moved.has(`${item.resource_type}|${item.resource_id}`),
            ),
        );
        receipts.set({
            ...receipts(),
            [id]: {
                id,
                idempotency_key,
                actor_id: 'user-mock',
                authority_id: 'auth-mock',
                api_key_id: null,
                digest,
                plan,
                result,
                created_at: new Date().toISOString(),
            },
        });
        return result;
    },
});

registerMockEndpoint({
    path: `${API}/reconciliation/:id`,
    method: 'GET',
    callback: (request) => {
        const receipt = receipts()[request.route_params['id']];
        if (!receipt) notFound('Receipt');
        const { idempotency_key: _, ...rest } = receipt;
        return rest;
    },
});
