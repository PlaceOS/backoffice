import { Dialog } from '@angular/cdk/dialog';
import { AsyncPipe } from '@angular/common';
import {
    Component,
    computed,
    ElementRef,
    inject,
    Injector,
    OnInit,
    signal,
    viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { type ReconciliationFinding } from '@placeos/ts-client';
import { refocusIfLost } from '../../common/focus';
import { i18n } from '../../common/locale.service';
import { organisations } from '../../common/organisation-access';
import { openConfirmModal } from '../../overlays/confirm-modal.component';
import { FormFieldComponent } from '../../ui/controls/form-field.component';
import { OptionComponent } from '../../ui/controls/option.component';
import { ProgressBarComponent } from '../../ui/controls/progress-bar.component';
import { SelectComponent } from '../../ui/controls/select.component';
import { TooltipDirective } from '../../ui/controls/tooltip.directive';
import { IconComponent } from '../../ui/icon.component';
import { TranslatePipe } from '../../ui/translate.pipe';
import { TenancyStatusComponent } from '../tenancy-status.component';
import { ReconciliationChangesComponent } from './reconciliation-changes.component';
import {
    canPlanFinding,
    ESTATE_TYPES,
    FINDINGS_PAGE_SIZE,
    MAX_OPERATIONS,
    operationRules,
    type OwnedResourceType,
    type ReconciliationKind,
    ReconciliationStateService,
} from './reconciliation-state.service';
import {
    ownerName,
    resourceRoute,
    resourceTypeKey,
} from './reconciliation-utilities';
import { ResourceNamePipe } from '../../ui/pipes/resource-name.pipe';

const REASONS = [
    'unknown_owner',
    'missing_reference',
    'unknown_reference',
    'ownership_mismatch',
    'shared_reference',
    'duplicate_domain',
    'quarantined_domain',
];

const KINDS: readonly ReconciliationKind[] = [
    'claim',
    'reassign',
    'move_zone_tree',
    'move_domain',
    'merge_organisations',
];

/** Key of a finding. A resource can have several findings */
function findingKey(item: ReconciliationFinding) {
    return `${item.resource_type}|${item.resource_id}|${item.reason}|${item.related_type}|${item.related_id}`;
}

@Component({
    selector: 'admin-reconciliation',
    imports: [
        AsyncPipe,
        FormsModule,
        FormFieldComponent,
        IconComponent,
        OptionComponent,
        ProgressBarComponent,
        ReconciliationChangesComponent,
        ResourceNamePipe,
        RouterModule,
        SelectComponent,
        TenancyStatusComponent,
        TooltipDirective,
        TranslatePipe,
    ],
    template: `
        <div class="flex h-full w-full flex-col gap-4 p-4">
            <div class="flex items-center justify-between gap-2">
                <h2 class="text-2xl">
                    {{ 'RECONCILIATION.TITLE' | translate }}
                </h2>
                <button
                    icon
                    default
                    ripple
                    class="text-xl"
                    [disabled]="findings_loading()"
                    [appTooltip]="'RECONCILIATION.REFRESH' | translate"
                    [attr.aria-label]="'RECONCILIATION.REFRESH' | translate"
                    (click)="state.loadFindings()"
                >
                    <icon>refresh</icon>
                </button>
            </div>
            <p class="text-sm opacity-80">
                {{ 'RECONCILIATION.DESCRIPTION' | translate }}
            </p>
            <app-tenancy-status />
            @if (forbidden()) {
                <p
                    data-testid="reconciliation-forbidden"
                    class="bg-warning/20 flex items-center gap-2 rounded-sm p-4"
                >
                    <icon>lock</icon>
                    {{ 'RECONCILIATION.FORBIDDEN' | translate }}
                </p>
            } @else {
                <!-- Findings -->
                <section class="border-base-200 rounded-sm border">
                    <h3
                        id="findings-heading"
                        class="bg-base-200 flex items-center justify-between px-4 py-2 text-lg font-medium"
                    >
                        {{
                            'RECONCILIATION.FINDINGS'
                                | translate: { count: total() }
                        }}
                    </h3>
                    <div class="flex flex-wrap items-end gap-2 p-2">
                        <app-form-field class="no-subscript w-48">
                            <app-select
                                name="resource-type"
                                [ngModel]="filters().resource_type"
                                (ngModelChange)="
                                    state.setFilters({ resource_type: $event })
                                "
                                [placeholder]="
                                    'RECONCILIATION.ALL_TYPES' | translate
                                "
                            >
                                <app-option [value]="''">{{
                                    'RECONCILIATION.ALL_TYPES' | translate
                                }}</app-option>
                                @for (type of all_types; track type) {
                                    <app-option [value]="type">{{
                                        type_key(type) | translate
                                    }}</app-option>
                                }
                            </app-select>
                        </app-form-field>
                        <div class="flex flex-col gap-1">
                            <span
                                aria-hidden="true"
                                class="text-xs opacity-60"
                                >{{
                                    'RECONCILIATION.REASON_ON_PAGE' | translate
                                }}</span
                            >
                            <app-form-field class="no-subscript w-48">
                                <app-select
                                    name="reason"
                                    [ngModel]="filters().reason"
                                    (ngModelChange)="
                                        state.setFilters({ reason: $event })
                                    "
                                    [attr.aria-label]="
                                        'RECONCILIATION.REASON_ON_PAGE'
                                            | translate
                                    "
                                    [placeholder]="
                                        'RECONCILIATION.ALL_REASONS' | translate
                                    "
                                >
                                    <app-option [value]="''">{{
                                        'RECONCILIATION.ALL_REASONS' | translate
                                    }}</app-option>
                                    @for (reason of reasons; track reason) {
                                        <app-option [value]="reason">{{
                                            reason_key(reason) | translate
                                        }}</app-option>
                                    }
                                </app-select>
                            </app-form-field>
                        </div>
                        <app-form-field class="no-subscript w-56">
                            <input
                                name="resource-id"
                                [attr.aria-label]="
                                    'RECONCILIATION.RESOURCE_ID' | translate
                                "
                                [placeholder]="
                                    'RECONCILIATION.RESOURCE_ID' | translate
                                "
                                #id_input
                                [value]="filters().resource_id"
                                (keyup.enter)="
                                    state.setFilters({
                                        resource_id: id_input.value,
                                    })
                                "
                            />
                        </app-form-field>
                    </div>
                    @if (findings_error(); as findings_error) {
                        <p
                            role="alert"
                            class="bg-error/10 m-2 flex items-center gap-2 rounded-sm p-3 text-sm text-(--error-text)"
                        >
                            <icon>error</icon>{{ findings_error | translate }}
                        </p>
                    }
                    <!-- Announces the rows that a filter or page change shows -->
                    <p role="status" class="sr-only">
                        @if (!findings_loading() && !findings_error()) {
                            {{
                                'RECONCILIATION.FINDINGS_SHOWN'
                                    | translate
                                        : { count: findings().length }
                                        : findings().length
                            }}
                            @if (filters().reason; as reason) {
                                ({{ reason_key(reason) | translate }})
                            }
                        }
                    </p>
                    <app-progress-bar
                        mode="indeterminate"
                        class="w-full"
                        [class.invisible]="!findings_loading()"
                    />
                    <!-- Keyboard users can focus the area to scroll it -->
                    <div
                        role="region"
                        aria-labelledby="findings-heading"
                        tabindex="0"
                        class="max-h-[50vh] overflow-auto"
                    >
                        <table
                            findings-table
                            aria-labelledby="findings-heading"
                            class="w-full text-left text-sm"
                        >
                            <thead class="sticky top-0">
                                <tr>
                                    <th
                                        scope="col"
                                        class="w-10 py-2.5 pr-0 pl-4"
                                    >
                                        <input
                                            type="checkbox"
                                            [attr.aria-label]="
                                                'RECONCILIATION.SELECT_ALL'
                                                    | translate
                                            "
                                            [disabled]="!plannable().length"
                                            [checked]="all_selected()"
                                            (change)="toggleAll()"
                                        />
                                    </th>
                                    <th
                                        scope="col"
                                        class="px-4 py-2.5 text-xs font-medium tracking-wider whitespace-nowrap uppercase"
                                    >
                                        {{
                                            'RECONCILIATION.RESOURCE'
                                                | translate
                                        }}
                                    </th>
                                    <th
                                        scope="col"
                                        class="px-4 py-2.5 text-xs font-medium tracking-wider whitespace-nowrap uppercase"
                                    >
                                        {{
                                            'RECONCILIATION.REASON' | translate
                                        }}
                                    </th>
                                    <th
                                        scope="col"
                                        class="px-4 py-2.5 text-xs font-medium tracking-wider whitespace-nowrap uppercase"
                                    >
                                        {{ 'RECONCILIATION.OWNER' | translate }}
                                    </th>
                                    <th
                                        scope="col"
                                        class="px-4 py-2.5 text-xs font-medium tracking-wider whitespace-nowrap uppercase"
                                    >
                                        {{
                                            'RECONCILIATION.RELATED' | translate
                                        }}
                                    </th>
                                </tr>
                            </thead>
                            <tbody data-testid="findings">
                                @for (item of findings(); track key(item)) {
                                    @let name =
                                        (item.resource_id
                                            | resourceName
                                                : item.resource_type
                                                : item.organisation_id
                                            | async) || item.resource_id;
                                    @let related_name =
                                        (item.related_id
                                            | resourceName
                                                : item.related_type
                                                : item.related_organisation_id
                                            | async) || item.related_id;
                                    <tr class="border-base-200 border-t">
                                        <td class="py-2 pr-0 pl-4">
                                            <input
                                                type="checkbox"
                                                [attr.aria-label]="
                                                    name +
                                                    ', ' +
                                                    (reason_key(item.reason)
                                                        | translate) +
                                                    (related_name
                                                        ? ', ' + related_name
                                                        : '')
                                                "
                                                [disabled]="!can_plan(item)"
                                                [checked]="
                                                    selected().has(key(item))
                                                "
                                                (change)="toggle(item)"
                                            />
                                        </td>
                                        <td class="px-4 py-2 whitespace-nowrap">
                                            @if (
                                                route(
                                                    item.resource_type,
                                                    item.resource_id
                                                );
                                                as link
                                            ) {
                                                <a
                                                    class="underline"
                                                    [routerLink]="link"
                                                    >{{ name }}</a
                                                >
                                            } @else {
                                                {{ name }}
                                            }
                                        </td>
                                        <td class="px-4 py-2">
                                            {{
                                                reason_key(item.reason)
                                                    | translate
                                            }}
                                            @if (!can_plan(item)) {
                                                <span
                                                    class="block text-xs opacity-60"
                                                    >{{
                                                        'RECONCILIATION.DOMAIN_UNOWNED'
                                                            | translate
                                                    }}</span
                                                >
                                            }
                                        </td>
                                        <td class="px-4 py-2">
                                            {{
                                                owner(item.organisation_id) ||
                                                    ('RECONCILIATION.NO_OWNER'
                                                        | translate)
                                            }}
                                        </td>
                                        <td class="px-4 py-2 whitespace-nowrap">
                                            @if (item.related_id) {
                                                <span
                                                    class="block text-xs opacity-60"
                                                    >{{
                                                        type_key(
                                                            item.related_type
                                                        ) | translate
                                                    }}
                                                    ·
                                                    {{
                                                        owner(
                                                            item.related_organisation_id
                                                        ) ||
                                                            ('RECONCILIATION.NO_OWNER'
                                                                | translate)
                                                    }}</span
                                                >
                                                @if (
                                                    route(
                                                        item.related_type,
                                                        item.related_id
                                                    );
                                                    as link
                                                ) {
                                                    <a
                                                        class="underline"
                                                        [routerLink]="link"
                                                        >{{ related_name }}</a
                                                    >
                                                } @else {
                                                    {{ related_name }}
                                                }
                                            }
                                        </td>
                                    </tr>
                                } @empty {
                                    @if (!findings_error()) {
                                        <tr>
                                            <td
                                                colspan="5"
                                                class="p-4 text-center opacity-60"
                                            >
                                                {{
                                                    (findings_loading()
                                                        ? 'RECONCILIATION.LOADING'
                                                        : filters().reason
                                                          ? 'RECONCILIATION.NO_REASON_ON_PAGE'
                                                          : 'RECONCILIATION.NO_FINDINGS'
                                                    ) | translate
                                                }}
                                            </td>
                                        </tr>
                                    }
                                }
                            </tbody>
                        </table>
                    </div>
                    <div
                        class="border-base-200 flex flex-wrap items-center justify-between gap-2 border-t p-2"
                    >
                        <div class="flex items-center gap-2 text-sm">
                            <button
                                icon
                                ripple
                                [disabled]="page() === 0 || findings_loading()"
                                [attr.aria-label]="
                                    'RECONCILIATION.PREVIOUS_PAGE' | translate
                                "
                                (click)="state.loadFindings(page() - 1)"
                            >
                                <icon>chevron_left</icon>
                            </button>
                            {{
                                'RECONCILIATION.PAGE'
                                    | translate
                                        : {
                                              page: page() + 1,
                                              pages: page_count(),
                                          }
                            }}
                            <button
                                icon
                                ripple
                                [disabled]="
                                    page() + 1 >= page_count() ||
                                    findings_loading()
                                "
                                [attr.aria-label]="
                                    'RECONCILIATION.NEXT_PAGE' | translate
                                "
                                (click)="state.loadFindings(page() + 1)"
                            >
                                <icon>chevron_right</icon>
                            </button>
                        </div>
                        <div class="flex flex-wrap items-center gap-2">
                            <app-form-field class="no-subscript w-56">
                                <app-select
                                    name="finding-target"
                                    [(ngModel)]="finding_target"
                                    [placeholder]="
                                        'RECONCILIATION.TARGET' | translate
                                    "
                                >
                                    @for (
                                        org of organisation_list();
                                        track org.id
                                    ) {
                                        <app-option [value]="org.id">{{
                                            org.name
                                        }}</app-option>
                                    }
                                </app-select>
                            </app-form-field>
                            <button
                                btn
                                ripple
                                class="inverse"
                                data-testid="plan-selected"
                                [disabled]="
                                    !visible_selection().length ||
                                    !finding_target ||
                                    plan_locked()
                                "
                                (click)="planSelected()"
                            >
                                {{
                                    'RECONCILIATION.PLAN_SELECTED'
                                        | translate
                                            : {
                                                  count: visible_selection()
                                                      .length,
                                              }
                                }}
                            </button>
                        </div>
                    </div>
                </section>

                <!-- Plan -->
                <section class="border-base-200 rounded-sm border">
                    <h3
                        class="bg-base-200 flex items-center justify-between px-4 py-2 text-lg font-medium"
                    >
                        {{
                            'RECONCILIATION.PLAN'
                                | translate
                                    : {
                                          count: operations().length,
                                          max: max_operations,
                                      }
                        }}
                        @if (operations().length) {
                            <button
                                class="text-sm underline"
                                [disabled]="plan_locked()"
                                (click)="state.clearPlan()"
                            >
                                {{ 'RECONCILIATION.CLEAR_PLAN' | translate }}
                            </button>
                        }
                    </h3>
                    <ul
                        data-testid="plan"
                        aria-live="polite"
                        class="divide-base-200 divide-y text-sm"
                    >
                        @for (op of operations(); track $index) {
                            <li class="flex items-center gap-2 px-4 py-2">
                                <div class="min-w-0 flex-1">
                                    <div class="font-medium">
                                        {{ kind_key(op.kind) | translate }}
                                        @if (op.resource_type) {
                                            ·
                                            {{
                                                type_key(op.resource_type)
                                                    | translate
                                            }}
                                            ({{ op.resource_ids?.length || 0 }})
                                        }
                                    </div>
                                    <div class="truncate opacity-60">
                                        @if (op.source_organisation_id) {
                                            {{
                                                owner(op.source_organisation_id)
                                            }}
                                            →
                                        }
                                        {{ owner(op.target_organisation_id) }}
                                        @if (op.resource_ids?.length) {
                                            · {{ op.resource_ids.join(', ') }}
                                        }
                                    </div>
                                    @if (plan_problems()[$index]; as problem) {
                                        <div class="text-(--error-text)">
                                            {{ problem | translate }}
                                        </div>
                                    }
                                </div>
                                <button
                                    icon
                                    ripple
                                    [disabled]="plan_locked()"
                                    [attr.aria-label]="
                                        'RECONCILIATION.REMOVE_OPERATION'
                                            | translate
                                    "
                                    (click)="state.removeOperation($index)"
                                >
                                    <icon>delete</icon>
                                </button>
                            </li>
                        } @empty {
                            <li class="px-4 py-3 opacity-60">
                                {{ 'RECONCILIATION.PLAN_EMPTY' | translate }}
                            </li>
                        }
                    </ul>
                    <details class="border-base-200 group border-t">
                        <summary
                            class="flex cursor-pointer list-none items-center gap-1 px-4 py-2 text-sm [&::-webkit-details-marker]:hidden"
                        >
                            <icon
                                class="text-xl group-open:rotate-90 motion-safe:transition-transform"
                                >chevron_right</icon
                            >
                            {{ 'RECONCILIATION.ADD_OPERATION' | translate }}
                        </summary>
                        <div class="flex flex-wrap items-end gap-2 p-2">
                            <app-form-field class="no-subscript w-48">
                                <app-select
                                    name="kind"
                                    [attr.aria-label]="
                                        'RECONCILIATION.KIND' | translate
                                    "
                                    [ngModel]="form_kind()"
                                    (ngModelChange)="setKind($event)"
                                >
                                    @for (kind of kinds; track kind) {
                                        <app-option [value]="kind">{{
                                            kind_key(kind) | translate
                                        }}</app-option>
                                    }
                                </app-select>
                            </app-form-field>
                            @if (form_rules().needs_ids) {
                                <app-form-field class="no-subscript w-40">
                                    <app-select
                                        name="type"
                                        [(ngModel)]="form_type"
                                        [placeholder]="
                                            'RECONCILIATION.RESOURCE'
                                                | translate
                                        "
                                    >
                                        @for (
                                            type of form_rules().types;
                                            track type
                                        ) {
                                            <app-option [value]="type">{{
                                                type_key(type) | translate
                                            }}</app-option>
                                        }
                                    </app-select>
                                </app-form-field>
                                <app-form-field
                                    class="no-subscript min-w-64 flex-1"
                                >
                                    <input
                                        name="ids"
                                        [attr.aria-label]="
                                            'RECONCILIATION.RESOURCE_IDS'
                                                | translate
                                        "
                                        [placeholder]="
                                            'RECONCILIATION.RESOURCE_IDS'
                                                | translate
                                        "
                                        [(ngModel)]="form_ids"
                                    />
                                </app-form-field>
                            }
                            @if (form_rules().needs_source) {
                                <app-form-field class="no-subscript w-56">
                                    <app-select
                                        name="source"
                                        [(ngModel)]="form_source"
                                        [placeholder]="
                                            'RECONCILIATION.SOURCE' | translate
                                        "
                                    >
                                        @for (
                                            org of organisation_list();
                                            track org.id
                                        ) {
                                            <app-option [value]="org.id">{{
                                                org.name
                                            }}</app-option>
                                        }
                                    </app-select>
                                </app-form-field>
                            }
                            <app-form-field class="no-subscript w-56">
                                <app-select
                                    name="target"
                                    [(ngModel)]="form_target"
                                    [placeholder]="
                                        'RECONCILIATION.TARGET' | translate
                                    "
                                >
                                    @for (
                                        org of organisation_list();
                                        track org.id
                                    ) {
                                        <app-option [value]="org.id">{{
                                            org.name
                                        }}</app-option>
                                    }
                                </app-select>
                            </app-form-field>
                            <button
                                btn
                                ripple
                                class="inverse"
                                [disabled]="plan_locked()"
                                (click)="addOperation()"
                            >
                                {{ 'RECONCILIATION.ADD' | translate }}
                            </button>
                        </div>
                    </details>
                    <div
                        class="border-base-200 flex justify-end gap-2 border-t p-2"
                    >
                        <button
                            btn
                            ripple
                            class="inverse"
                            data-testid="preview"
                            [disabled]="!can_preview()"
                            (click)="runPreview()"
                        >
                            {{
                                (loading() === 'preview'
                                    ? 'RECONCILIATION.PREVIEWING'
                                    : 'RECONCILIATION.PREVIEW'
                                ) | translate
                            }}
                        </button>
                    </div>
                </section>

                <!-- Preview -->
                @if (preview(); as preview) {
                    <section
                        data-testid="preview-result"
                        class="border-base-200 rounded-sm border"
                    >
                        <h3
                            #preview_heading
                            tabindex="-1"
                            class="bg-base-200 px-4 py-2 text-lg font-medium"
                        >
                            {{ 'RECONCILIATION.PREVIEW_TITLE' | translate }}
                        </h3>
                        <div class="p-4">
                            <app-reconciliation-changes [data]="preview" />
                            <p class="mb-2 text-xs opacity-60">
                                {{ 'RECONCILIATION.DIGEST' | translate }}:
                                <code>{{ preview.digest }}</code>
                            </p>
                            <div class="flex justify-end">
                                <button
                                    btn
                                    ripple
                                    data-testid="apply"
                                    [disabled]="!can_apply()"
                                    (click)="apply()"
                                >
                                    {{
                                        (loading() === 'apply'
                                            ? 'RECONCILIATION.APPLYING'
                                            : 'RECONCILIATION.APPLY'
                                        ) | translate
                                    }}
                                </button>
                            </div>
                        </div>
                    </section>
                }

                <!-- Plan, preview and apply failures, just after the Preview or Apply button -->
                @if (error(); as error) {
                    <p
                        role="alert"
                        data-testid="reconciliation-error"
                        class="bg-error/10 flex items-center gap-2 rounded-sm p-3 text-sm text-(--error-text)"
                    >
                        <icon>error</icon>{{ error | translate }}
                    </p>
                }

                <!-- Receipts -->
                <section class="border-base-200 rounded-sm border">
                    <h3 class="bg-base-200 px-4 py-2 text-lg font-medium">
                        {{ 'RECONCILIATION.RECEIPTS' | translate }}
                    </h3>
                    <div class="flex flex-wrap items-end gap-2 p-2">
                        <app-form-field class="no-subscript min-w-64 flex-1">
                            <input
                                name="receipt-id"
                                #receipt_input
                                [attr.aria-label]="
                                    'RECONCILIATION.RECEIPT_ID' | translate
                                "
                                [placeholder]="
                                    'RECONCILIATION.RECEIPT_ID' | translate
                                "
                                (keyup.enter)="openReceipt(receipt_input.value)"
                            />
                        </app-form-field>
                        <button
                            btn
                            ripple
                            class="inverse"
                            (click)="openReceipt(receipt_input.value)"
                        >
                            {{ 'RECONCILIATION.OPEN_RECEIPT' | translate }}
                        </button>
                    </div>
                    <p class="px-4 text-xs opacity-60">
                        {{ 'RECONCILIATION.RECEIPTS_LOCAL' | translate }}
                    </p>
                    <ul class="p-2 text-sm">
                        @for (id of recent_receipts(); track id) {
                            <li>
                                <a
                                    class="underline"
                                    [routerLink]="['/admin/reconciliation', id]"
                                    >{{ id }}</a
                                >
                            </li>
                        }
                    </ul>
                </section>
            }
        </div>
    `,
    styles: [
        `
            /* The quiet header and row tint of simple-table */
            [findings-table] th {
                color: color-mix(in srgb, var(--base-content) 65%, transparent);
                background-color: color-mix(
                    in srgb,
                    var(--base-content) 4%,
                    var(--base-100)
                );
            }
            [findings-table] tbody tr:hover > td {
                background-color: color-mix(
                    in srgb,
                    var(--base-content) 4%,
                    transparent
                );
            }
        `,
    ],
})
export class ReconciliationComponent implements OnInit {
    private _dialog = inject(Dialog);
    private _router = inject(Router);
    private _injector = inject(Injector);
    private readonly _preview_heading =
        viewChild<ElementRef<HTMLElement>>('preview_heading');
    public readonly state = inject(ReconciliationStateService);

    public readonly findings = this.state.findings;
    public readonly total = this.state.total;
    public readonly page = this.state.page;
    public readonly page_count = this.state.page_count;
    public readonly filters = this.state.filters;
    public readonly operations = this.state.operations;
    public readonly plan_problems = this.state.plan_problems;
    public readonly preview = this.state.preview;
    public readonly loading = this.state.loading;
    public readonly findings_loading = this.state.findings_loading;
    public readonly plan_locked = this.state.plan_locked;
    public readonly forbidden = this.state.forbidden;
    public readonly error = this.state.error;
    public readonly findings_error = this.state.findings_error;
    public readonly can_preview = this.state.can_preview;
    public readonly can_apply = this.state.can_apply;
    public readonly recent_receipts = this.state.recent_receipts;
    public readonly organisation_list = organisations;

    public readonly all_types: readonly OwnedResourceType[] = [
        'authority',
        ...ESTATE_TYPES,
    ];
    public readonly reasons = REASONS;
    public readonly kinds = KINDS;
    public readonly max_operations = MAX_OPERATIONS;
    public readonly page_size = FINDINGS_PAGE_SIZE;

    public readonly selected = signal(new Set<string>());
    /** Findings that show and that a plan can repair */
    public readonly plannable = computed(() =>
        this.findings().filter(canPlanFinding),
    );
    /** Selected findings that show. Paging and the reason filter hide others */
    public readonly visible_selection = computed(() =>
        this.plannable().filter((item) =>
            this.selected().has(findingKey(item)),
        ),
    );
    public readonly all_selected = computed(
        () =>
            this.plannable().length > 0 &&
            this.visible_selection().length === this.plannable().length,
    );

    public finding_target = '';
    public readonly form_kind = signal<ReconciliationKind>('claim');
    public readonly form_rules = computed(() =>
        operationRules(this.form_kind()),
    );
    public form_type: OwnedResourceType | '' = 'zone';
    public form_ids = '';
    public form_source = '';
    public form_target = '';

    public readonly key = findingKey;
    public readonly can_plan = canPlanFinding;
    public readonly owner = ownerName;
    public readonly route = resourceRoute;
    public readonly type_key = resourceTypeKey;

    public reason_key(reason: string) {
        return `RECONCILIATION.REASON_${reason.toUpperCase()}`;
    }

    public kind_key(kind: string) {
        return `RECONCILIATION.KIND_${kind.toUpperCase()}`;
    }

    public ngOnInit() {
        this.state.loadFindings(0);
    }

    public toggle(item: ReconciliationFinding) {
        const key = findingKey(item);
        this.selected.update((set) => {
            const next = new Set(set);
            if (next.has(key)) next.delete(key);
            else next.add(key);
            return next;
        });
    }

    /** Select or clear the findings that show. Selections on other pages stay */
    public toggleAll() {
        const all = this.all_selected();
        const keys = this.plannable().map(findingKey);
        this.selected.update((set) => {
            const next = new Set(set);
            for (const key of keys) {
                if (all) next.delete(key);
                else next.add(key);
            }
            return next;
        });
    }

    /** Add the selected findings that show, and keep the other selections */
    public planSelected() {
        const chosen = this.visible_selection();
        if (this.state.planFindings(chosen, this.finding_target)) {
            const added = new Set(chosen.map(findingKey));
            this.selected.update(
                (set) => new Set([...set].filter((key) => !added.has(key))),
            );
        }
    }

    /** Preview the plan. The disabled Preview button loses focus, so move it to the result */
    public async runPreview() {
        if (await this.state.runPreview()) {
            refocusIfLost(
                this._injector,
                () => this._preview_heading()?.nativeElement,
            );
        }
    }

    public setKind(kind: ReconciliationKind) {
        this.form_kind.set(kind);
        const types = operationRules(kind).types;
        if (!types.some((type) => type === this.form_type)) {
            this.form_type = types[0] || '';
        }
    }

    public addOperation() {
        const rules = this.form_rules();
        const ids = this.form_ids
            .split(/[\s,]+/)
            .map((id) => id.trim())
            .filter((id) => id);
        const added = this.state.addOperations([
            {
                kind: this.form_kind(),
                // A merge has no resources, but the API needs the list
                resource_ids: rules.needs_ids ? [...new Set(ids)] : [],
                ...(rules.needs_ids && this.form_type
                    ? { resource_type: this.form_type }
                    : {}),
                ...(rules.needs_source && this.form_source
                    ? { source_organisation_id: this.form_source }
                    : {}),
                target_organisation_id: this.form_target,
            },
        ]);
        if (added) this.form_ids = '';
    }

    public async apply() {
        const preview = this.preview();
        if (!preview) return;
        const details = await openConfirmModal(
            {
                title: i18n('RECONCILIATION.APPLY_TITLE'),
                content: i18n('RECONCILIATION.APPLY_MSG', {
                    changes: preview.changes.length,
                    domains: preview.access_changes.length,
                    grants: preview.grant_changes.length,
                }),
                confirm_text: i18n('RECONCILIATION.APPLY'),
                icon: { type: 'icon', content: 'rule' },
            },
            this._dialog,
        );
        if (details.reason !== 'done') return;
        details.close();
        const id = await this.state.apply();
        if (id) this._router.navigate(['/admin/reconciliation', id]);
    }

    public openReceipt(id: string) {
        const value = id.trim();
        if (value) this._router.navigate(['/admin/reconciliation', value]);
    }
}
