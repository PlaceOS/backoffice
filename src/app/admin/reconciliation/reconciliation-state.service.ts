import { computed, Service, signal } from '@angular/core';
import {
    type JsonValue,
    parseResponse,
    reconciliation,
    type ReconciliationFinding,
    type UtilsReconciliationOperationInput,
    UtilsReconciliationPreview,
} from '@placeos/ts-client';
import { orThrow, orThrowPage } from '@placeos/ts-client/compat';
import { httpError, readError } from '../../common/errors';

/** Findings per page */
export const FINDINGS_PAGE_SIZE = 100;
/** Operations per plan, as the API allows */
export const MAX_OPERATIONS = 50;
/** Resource IDs per operation, as the API allows */
export const MAX_OPERATION_IDS = 500;
/** Receipt IDs kept for the receipt list */
const MAX_RECENT_RECEIPTS = 20;
const RECEIPTS_KEY = 'BACKOFFICE.reconciliation.receipts';

/** Resource types that an organisation owns, as the API names them */
export type OwnedResourceType =
    | 'authority'
    | 'zone'
    | 'sys'
    | 'mod'
    | 'trigger'
    | 'edge'
    | 'broker';

/** Operation kinds of a plan */
export type ReconciliationKind =
    | 'claim'
    | 'reassign'
    | 'move_zone_tree'
    | 'move_domain'
    | 'merge_organisations';

/** An operation of a plan. The API types `kind` as text */
export interface ReconciliationOperation
    extends UtilsReconciliationOperationInput {
    readonly kind: ReconciliationKind;
}

/** A receipt of an applied plan. The API gives it as untyped JSON */
export interface ReconciliationReceipt {
    readonly id: string;
    readonly actor_id: string;
    readonly authority_id: string;
    readonly api_key_id: string | null;
    readonly digest: string;
    /** ISO 8601 time of the apply */
    readonly created_at: string;
    /** What the apply changed. It has no blockers, warnings or operations */
    readonly result: UtilsReconciliationPreview;
}

/** Estate types that `claim`, `reassign` and `move_zone_tree` accept */
export const ESTATE_TYPES: readonly OwnedResourceType[] = [
    'zone',
    'sys',
    'mod',
    'trigger',
    'edge',
    'broker',
];

/** Which resource types and organisations an operation kind needs */
export function operationRules(kind: ReconciliationKind) {
    const types: readonly OwnedResourceType[] =
        kind === 'move_domain'
            ? ['authority']
            : kind === 'move_zone_tree'
              ? ['zone']
              : kind === 'merge_organisations'
                ? []
                : ESTATE_TYPES;
    return {
        types,
        needs_ids: kind !== 'merge_organisations',
        needs_source: kind !== 'claim',
    };
}

/**
 * Why an operation is not valid, as a translation key, or `''`.
 * The API checks the same rules and more; this stops obvious mistakes early.
 */
export function operationProblem(operation: ReconciliationOperation) {
    const rules = operationRules(operation.kind);
    const ids = operation.resource_ids || [];
    if (!operation.target_organisation_id)
        return 'RECONCILIATION.PROBLEM_TARGET';
    if (rules.needs_source && !operation.source_organisation_id)
        return 'RECONCILIATION.PROBLEM_SOURCE';
    if (!rules.needs_source && operation.source_organisation_id)
        return 'RECONCILIATION.PROBLEM_CLAIM_SOURCE';
    if (operation.source_organisation_id === operation.target_organisation_id)
        return 'RECONCILIATION.PROBLEM_SAME_OWNER';
    if (rules.needs_ids) {
        if (
            !operation.resource_type ||
            !rules.types.some((type) => type === operation.resource_type)
        )
            return 'RECONCILIATION.PROBLEM_TYPE';
        if (!ids.length || ids.length > MAX_OPERATION_IDS)
            return 'RECONCILIATION.PROBLEM_IDS';
    }
    return '';
}

/**
 * Whether a plan can repair the finding. The API moves a domain only from
 * its current organisation, and a claim refuses domains, so a plan cannot
 * give an unowned domain an organisation.
 */
export function canPlanFinding(finding: ReconciliationFinding) {
    return finding.resource_type !== 'authority' || !!finding.organisation_id;
}

/**
 * The operation that repairs a set of findings of one resource type and one
 * current owner. Unowned resources are claimed; owned ones are reassigned.
 */
export function operationForFindings(
    findings: readonly ReconciliationFinding[],
    target_organisation_id: string,
): ReconciliationOperation {
    const [first] = findings;
    const source = first?.organisation_id || undefined;
    const type = first?.resource_type;
    const kind: ReconciliationKind =
        type === 'authority'
            ? 'move_domain'
            : !source
              ? 'claim'
              : type === 'zone'
                ? 'move_zone_tree'
                : 'reassign';
    return {
        kind,
        resource_type: type,
        resource_ids: [...new Set(findings.map((item) => item.resource_id))],
        target_organisation_id,
        ...(source ? { source_organisation_id: source } : {}),
    };
}

/** Group findings so that each group becomes one operation */
export function groupFindings(findings: readonly ReconciliationFinding[]) {
    const groups = new Map<string, ReconciliationFinding[]>();
    for (const item of findings) {
        const key = `${item.resource_type}|${item.organisation_id || ''}`;
        groups.set(key, [...(groups.get(key) || []), item]);
    }
    return [...groups.values()].flatMap((group) => {
        const chunks: ReconciliationFinding[][] = [];
        const unique = [
            ...new Map(group.map((item) => [item.resource_id, item])).values(),
        ];
        for (let i = 0; i < unique.length; i += MAX_OPERATION_IDS) {
            chunks.push(unique.slice(i, i + MAX_OPERATION_IDS));
        }
        return chunks;
    });
}

/** Status of a failed request, or 0 */
function statusOf(error: unknown) {
    return httpError(error)?.status ?? 0;
}

/** Fields of a JSON object, or `{}` */
function jsonFields(value: JsonValue | undefined) {
    return value && typeof value === 'object' && !Array.isArray(value)
        ? value
        : {};
}

/** Text of a JSON value, or `''` */
function jsonText(value: JsonValue | undefined) {
    return typeof value === 'string' ? value : '';
}

/** Error code in a JSON error body, e.g. `plan_too_large`, or `''` */
function codeOf(error: unknown) {
    return jsonText(jsonFields(httpError(error)?.body)['code']);
}

/**
 * The receipt in a response of `reconciliation.show`.
 * Throws when its result is not a change set.
 */
export function readReceipt(data: JsonValue): ReconciliationReceipt {
    const item = jsonFields(data);
    // A result has the change lists of a preview, without the plan fields
    const result = parseResponse(UtilsReconciliationPreview, item['result'], {
        missing_fields: 'zero',
    });
    if (result.ok === false) {
        const { path, expected } = result.error;
        throw new Error(`Receipt is invalid at ${path}: expected ${expected}`);
    }
    return {
        id: jsonText(item['id']),
        actor_id: jsonText(item['actor_id']),
        authority_id: jsonText(item['authority_id']),
        api_key_id: jsonText(item['api_key_id']) || null,
        digest: jsonText(item['digest']),
        created_at: jsonText(item['created_at']),
        result: result.value,
    };
}

/** A new idempotency key; it must be at most 128 characters */
export function newIdempotencyKey() {
    try {
        return crypto.randomUUID();
    } catch {
        return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    }
}

export interface ReconciliationFilters {
    resource_type: OwnedResourceType | '';
    resource_id: string;
    /** Applied to the loaded page; the API cannot filter by reason */
    reason: string;
}

/** Findings, plan, preview and apply of the Reconciliation page */
@Service()
export class ReconciliationStateService {
    private _findings = signal<readonly ReconciliationFinding[]>([]);
    private _total = signal(0);
    private _page = signal(0);
    private _filters = signal<ReconciliationFilters>({
        resource_type: '',
        resource_id: '',
        reason: '',
    });
    private _operations = signal<readonly ReconciliationOperation[]>([]);
    private _preview = signal<UtilsReconciliationPreview | null>(null);
    /** The plan request in progress: `preview` or `apply`, or `''` */
    private _loading = signal<'' | 'preview' | 'apply'>('');
    private _findings_loading = signal(false);
    private _forbidden = signal(false);
    private _error = signal('');
    private _findings_error = signal('');
    private _receipts = signal<string[]>(this._readReceipts());
    /** Key reused when an apply is retried, so it applies once */
    private _idempotency_key = '';
    /** Id of the latest findings request, so stale pages are dropped */
    private _findings_request = 0;

    public readonly findings = computed(() => {
        const reason = this._filters().reason;
        return this._findings().filter(
            (item) => !reason || item.reason === reason,
        );
    });
    public readonly total = this._total.asReadonly();
    public readonly page = this._page.asReadonly();
    public readonly page_count = computed(() =>
        Math.max(1, Math.ceil(this._total() / FINDINGS_PAGE_SIZE)),
    );
    public readonly filters = this._filters.asReadonly();
    public readonly operations = this._operations.asReadonly();
    public readonly preview = this._preview.asReadonly();
    /** The plan request in progress: `preview` or `apply`, or `''` */
    public readonly loading = this._loading.asReadonly();
    public readonly findings_loading = this._findings_loading.asReadonly();
    /** The plan must not change while it applies */
    public readonly plan_locked = computed(() => this._loading() === 'apply');
    /** The API refused the caller: not a cluster administrator */
    public readonly forbidden = this._forbidden.asReadonly();
    /** Last plan or receipt failure, as a translation key or the API's message */
    public readonly error = this._error.asReadonly();
    /** Last findings failure. Apart from `error`, so a page load cannot hide a plan failure */
    public readonly findings_error = this._findings_error.asReadonly();
    public readonly recent_receipts = this._receipts.asReadonly();
    public readonly plan_problems = computed(() =>
        this._operations().map(operationProblem),
    );
    public readonly can_preview = computed(
        () =>
            this._operations().length > 0 &&
            this._operations().length <= MAX_OPERATIONS &&
            this.plan_problems().every((problem) => !problem) &&
            !this._loading(),
    );
    public readonly can_apply = computed(() => {
        const preview = this._preview();
        return (
            !!preview &&
            preview.blockers.length === 0 &&
            // A merge can move grants and no resources
            (preview.changes.length > 0 || preview.grant_changes.length > 0) &&
            !this._loading()
        );
    });

    /** Load a page of findings */
    public async loadFindings(page = this._page()) {
        const request = ++this._findings_request;
        const { resource_type, resource_id } = this._filters();
        this._findings_loading.set(true);
        this._findings_error.set('');
        try {
            const result = await reconciliation
                .query({
                    ...(resource_type ? { resource_type } : {}),
                    ...(resource_id.trim()
                        ? { resource_id: resource_id.trim() }
                        : {}),
                    limit: FINDINGS_PAGE_SIZE,
                    offset: page * FINDINGS_PAGE_SIZE,
                })
                .then(orThrowPage);
            if (request !== this._findings_request) return;
            this._forbidden.set(false);
            this._findings.set(result.data);
            this._total.set(result.total);
            this._page.set(page);
        } catch (error) {
            if (request !== this._findings_request) return;
            this._findings.set([]);
            this._total.set(0);
            if (statusOf(error) === 403) this._forbidden.set(true);
            else this._findings_error.set(await readError(error));
        } finally {
            if (request === this._findings_request)
                this._findings_loading.set(false);
        }
    }

    /** Change the filters. Type and ID reload the findings */
    public setFilters(filters: Partial<ReconciliationFilters>) {
        const previous = this._filters();
        const next = { ...previous, ...filters };
        this._filters.set(next);
        if (
            next.resource_type !== previous.resource_type ||
            next.resource_id !== previous.resource_id
        ) {
            return this.loadFindings(0);
        }
        return Promise.resolve();
    }

    /** Add operations to the plan. Any change discards the preview */
    public addOperations(operations: readonly ReconciliationOperation[]) {
        if (this.plan_locked()) return false;
        if (this._operations().length + operations.length > MAX_OPERATIONS) {
            this._error.set('RECONCILIATION.PROBLEM_TOO_MANY');
            return false;
        }
        this._operations.update((list) => [...list, ...operations]);
        this._discardPreview();
        return true;
    }

    /** Turn findings into operations that move them to the target */
    public planFindings(
        findings: readonly ReconciliationFinding[],
        target_organisation_id: string,
    ) {
        return this.addOperations(
            groupFindings(findings).map((group) =>
                operationForFindings(group, target_organisation_id),
            ),
        );
    }

    public removeOperation(index: number) {
        if (this.plan_locked()) return;
        this._operations.update((list) => list.filter((_, i) => i !== index));
        this._discardPreview();
    }

    public clearPlan() {
        if (this.plan_locked()) return;
        this._operations.set([]);
        this._discardPreview();
    }

    /** Work out the changes of the plan. Writes nothing */
    public async runPreview() {
        if (!this.can_preview()) return null;
        const operations = this._operations();
        this._loading.set('preview');
        this._error.set('');
        try {
            const preview = await reconciliation
                .preview({ body: { operations } })
                .then(orThrow);
            // The plan may have changed while the preview was made
            if (operations !== this._operations()) return null;
            this._preview.set(preview);
            this._idempotency_key = newIdempotencyKey();
            return preview;
        } catch (error) {
            this._preview.set(null);
            await this._setFailure(error);
            return null;
        } finally {
            this._loading.set('');
        }
    }

    /**
     * Apply the previewed plan once.
     * @returns The receipt ID, or `''` when it failed
     */
    public async apply() {
        const preview = this._preview();
        if (!preview || !this.can_apply()) return '';
        this._loading.set('apply');
        this._error.set('');
        try {
            const result = await reconciliation
                .apply({
                    body: {
                        operations: this._operations(),
                        digest: preview.digest,
                        idempotency_key: this._idempotency_key,
                    },
                })
                .then(orThrow);
            const id = jsonText(jsonFields(result)['id']);
            // Keep the plan and its key, so a retry gets the same result
            if (!id) throw new Error('The apply response has no receipt ID');
            this._rememberReceipt(id);
            this._operations.set([]);
            this._discardPreview();
            // The findings load again when the page opens after the receipt
            return id;
        } catch (error) {
            if (statusOf(error) === 409) {
                // Ownership changed, or the key belongs to another plan
                this._preview.set(null);
            }
            await this._setFailure(error);
            return '';
        } finally {
            this._loading.set('');
        }
    }

    /** Get a receipt, and remember its ID */
    public async loadReceipt(
        id: string,
    ): Promise<ReconciliationReceipt | null> {
        this._error.set('');
        try {
            const receipt = await reconciliation
                .show({ id })
                .then(orThrow)
                .then(readReceipt);
            this._rememberReceipt(receipt.id);
            return receipt;
        } catch (error) {
            if (statusOf(error) === 403) this._forbidden.set(true);
            else if (statusOf(error) === 404)
                this._error.set('RECONCILIATION.RECEIPT_NOT_FOUND');
            else this._error.set(await readError(error));
            return null;
        }
    }

    private _discardPreview() {
        this._preview.set(null);
        this._idempotency_key = '';
    }

    private async _setFailure(error: unknown) {
        const status = statusOf(error);
        if (status === 403) {
            this._forbidden.set(true);
        } else if (status === 409) {
            this._error.set('RECONCILIATION.ERROR_CONFLICT');
        } else if (codeOf(error) === 'plan_too_large') {
            this._error.set('RECONCILIATION.ERROR_TOO_LARGE');
        } else {
            this._error.set(await readError(error));
        }
    }

    private _readReceipts(): string[] {
        try {
            const list = JSON.parse(localStorage.getItem(RECEIPTS_KEY) || '[]');
            return Array.isArray(list)
                ? list.filter((id) => typeof id === 'string')
                : [];
        } catch {
            return [];
        }
    }

    private _rememberReceipt(id: string) {
        if (!id) return;
        const list = [
            id,
            ...this._receipts().filter((item) => item !== id),
        ].slice(0, MAX_RECENT_RECEIPTS);
        this._receipts.set(list);
        try {
            localStorage.setItem(RECEIPTS_KEY, JSON.stringify(list));
        } catch {
            /* Storage is optional. */
        }
    }
}
