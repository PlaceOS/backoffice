import { Component, computed, inject, signal } from '@angular/core';
import {
    type System,
    systems,
    type Trigger,
    TriggerActionsEmail,
    TriggerActionsFunction,
    TriggerConditionsComparison,
    TriggerConditionsTimeDependent,
} from '@placeos/ts-client';
import { orThrowPage } from '@placeos/ts-client/compat';

import { AsyncPipe, JsonPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TooltipDirective } from '../ui/controls/tooltip.directive';
import { ItemSearchFieldComponent } from '../ui/custom-fields/item-search-field.component';
import { IconComponent } from '../ui/icon.component';
import { ItemTimestampsComponent } from '../ui/item-timestamps.component';
import { MarkdownPipe } from '../ui/pipes/markdown.pipe';
import { SimpleTableComponent } from '../ui/simple-table.component';
import { TranslatePipe } from '../ui/translate.pipe';
import { TriggerStateService } from './trigger-state.service';

@Component({
    selector: 'trigger-about',
    template: `
        <div class="h-full w-full overflow-auto p-4">
            <section class="mb-4 flex space-x-2">
                <dl
                    class="record-fields flex-1"
                    item-timestamps
                    [created_at]="item.created_at"
                    [updated_at]="item.updated_at"
                ></dl>
            </section>
            @if (item?.description) {
                <hr class="text-base-300 my-4" />
                <div class="border-divider w-full rounded-lg border">
                    <h3 class="section-heading px-4 pt-4">
                        {{ 'COMMON.FIELD_DESCRIPTION' | translate }}
                    </h3>
                    <div
                        class="markdown selectable w-full overflow-auto p-4 text-sm"
                        [innerHTML]="item.description | markdown | async"
                    ></div>
                </div>
            }
            <hr class="my-4" />
            <div class="flex flex-col">
                <label
                    for="reference-system"
                    id="reference-system-label"
                    class="max-w-[50%]"
                    [appTooltip]="'TRIGGERS.REFERENCE_SYSTEM_MSG' | translate"
                >
                    {{ 'TRIGGERS.REFERENCE_SYSTEM' | translate }}
                </label>
                <item-search-field
                    id="reference-system"
                    role="group"
                    aria-labelledby="reference-system-label"
                    [placeholder]="'SYSTEMS.SEARCH' | translate"
                    class="w-full"
                    [query_fn]="query_fn"
                    [(ngModel)]="template_system"
                />
            </div>
            <header class="my-4 flex items-center">
                <div class="flex-1 text-lg font-medium">
                    {{ 'TRIGGERS.CONDITIONS' | translate }}
                </div>
                <button
                    icon
                    default
                    ripple
                    [disabled]="!template_system()"
                    (click)="editCondition()"
                    [appTooltip]="'TRIGGERS.CONDITION_ADD' | translate"
                    appTooltipPosition="left"
                >
                    <icon>add</icon>
                </button>
            </header>
            <section>
                <simple-table
                    class="mb-4 block w-full overflow-auto text-sm"
                    [data]="comparisons()"
                    [columns]="[
                        {
                            key: 'operator',
                            name: 'TRIGGERS.FIELD_VAR_COMPARE' | translate,
                            content: comparison_template,
                        },
                        {
                            key: 'actions',
                            name: 'COMMON.ACTIONS' | translate,
                            hide_name: true,
                            action_count: 2,
                            sortable: false,
                            content: actions_template,
                        },
                    ]"
                    [sortable]="true"
                    [empty_message]="
                        'TRIGGERS.CONDITION_COMPARE_EMPTY' | translate
                    "
                />
                <simple-table
                    class="block w-full overflow-auto text-sm"
                    [data]="time_dependents()"
                    [columns]="[
                        {
                            key: 'time',
                            name: 'TRIGGERS.FIELD_TIME_DEPS' | translate,
                            content: time_dep_template,
                        },
                        {
                            key: 'actions',
                            name: 'COMMON.ACTIONS' | translate,
                            hide_name: true,
                            action_count: 2,
                            sortable: false,
                            content: actions_template,
                        },
                    ]"
                    [sortable]="true"
                    [empty_message]="
                        'TRIGGERS.CONDITION_TIME_EMPTY' | translate
                    "
                />
                <ng-template #time_dep_template let-row="row">
                    <div class="flex items-center gap-2 px-4 py-3 select-text">
                        <span tag>
                            {{ row.type === 'at' ? 'At time' : 'CRON' }}
                        </span>
                        <span class="mono text-xs">
                            {{ row.type === 'at' ? row.time : row.cron }}
                        </span>
                    </div>
                </ng-template>
                <ng-template #comparison_template let-row="row">
                    <div
                        class="mono flex flex-wrap items-center gap-4 px-4 py-3 text-xs"
                    >
                        <pre
                            class="wrap-anywhere whitespace-pre-wrap select-text"
                            >{{ row.left | json }}</pre
                        >
                        <!-- A span, as the global code style would cancel the tag -->
                        <span tag="success" class="font-mono select-text">
                            {{ row.operator }}
                        </span>
                        <pre
                            class="wrap-anywhere whitespace-pre-wrap select-text"
                            >{{ row.right | json }}</pre
                        >
                    </div>
                </ng-template>
                <ng-template #actions_template let-row="row">
                    <div class="mx-auto flex items-center gap-1 px-2 py-1">
                        <button
                            icon
                            default
                            ripple
                            [disabled]="!template_system()"
                            (click)="editCondition(row)"
                            [attr.aria-label]="'COMMON.EDIT' | translate"
                        >
                            <icon>edit</icon>
                        </button>
                        <button
                            icon
                            default
                            error
                            ripple
                            (click)="removeCondition(row)"
                            [attr.aria-label]="'COMMON.DELETE' | translate"
                        >
                            <icon>delete</icon>
                        </button>
                    </div>
                </ng-template>
            </section>
            <header class="my-4 flex items-center space-x-2">
                <div class="flex-1 text-lg font-medium">
                    {{ 'TRIGGERS.ACTIONS' | translate }}
                </div>
                <button
                    icon
                    default
                    ripple
                    [disabled]="!template_system()"
                    (click)="editAction()"
                    [appTooltip]="'TRIGGERS.ACTION_ADD' | translate"
                    appTooltipPosition="left"
                >
                    <icon>add</icon>
                </button>
            </header>
            <section>
                <simple-table
                    class="mb-4 block w-full overflow-auto text-sm"
                    #function_table
                    [data]="functions()"
                    [columns]="[
                        {
                            key: 'time',
                            name: 'TRIGGERS.FIELD_ACTION_FN_CALL' | translate,
                            content: function_call_template,
                        },
                        {
                            key: 'actions',
                            name: 'COMMON.ACTIONS' | translate,
                            hide_name: true,
                            action_count: 2,
                            sortable: false,
                            content: fn_actions_template,
                        },
                    ]"
                    [can_reorder]="true"
                    (ondrop)="confirmReorder('function', $event, function_table)"
                    [empty_message]="'TRIGGERS.ACTION_FN_EMPTY' | translate"
                />
                <simple-table
                    class="mb-4 block w-full overflow-auto text-sm"
                    #mailer_table
                    [data]="mailers()"
                    [columns]="[
                        {
                            key: 'time',
                            name: 'TRIGGERS.FIELD_ACTION_EMAIL' | translate,
                            content: email_call_template,
                        },
                        {
                            key: 'actions',
                            name: 'COMMON.ACTIONS' | translate,
                            hide_name: true,
                            action_count: 2,
                            sortable: false,
                            content: fn_actions_template,
                        },
                    ]"
                    [can_reorder]="true"
                    (ondrop)="confirmReorder('mailer', $event, mailer_table)"
                    [empty_message]="'TRIGGERS.ACTION_EMAIL_EMPTY' | translate"
                />
                <ng-template #function_call_template let-row="row">
                    <div
                        class="mono flex flex-wrap gap-2 px-4 py-3 text-xs wrap-anywhere"
                    >
                        <div>
                            <code class="select-text">{{ row.mod }}</code>
                        </div>
                        <pre
                            class="wrap-anywhere whitespace-pre-wrap select-text"
                            >{{ row.method }}({{ row.args | json }})</pre
                        >
                    </div>
                </ng-template>
                <ng-template #email_call_template let-row="row">
                    <div class="flex items-center gap-2 px-4 py-3 select-text">
                        <span
                            [appTooltip]="
                                row.emails.join(
                                    '
'
                                )
                            "
                            >{{ row.emails.length }} Address(es)</span
                        >&nbsp; | Body Length: {{ row.content.length }}
                    </div>
                </ng-template>
                <ng-template #fn_actions_template let-row="row">
                    <div class="mx-auto flex items-center gap-1 px-2 py-1">
                        <button
                            icon
                            default
                            ripple
                            [disabled]="!template_system()"
                            (click)="editAction(row)"
                            [attr.aria-label]="'COMMON.EDIT' | translate"
                        >
                            <icon>edit</icon>
                        </button>
                        <button
                            icon
                            default
                            error
                            ripple
                            (click)="removeAction(row)"
                            [attr.aria-label]="'COMMON.DELETE' | translate"
                        >
                            <icon>delete</icon>
                        </button>
                    </div>
                </ng-template>
            </section>
        </div>
    `,
    styles: [
        `
            :host {
                height: 100%;
                width: 100%;
            }
        `,
    ],
    imports: [
        TooltipDirective,
        ItemTimestampsComponent,
        TranslatePipe,
        IconComponent,
        SimpleTableComponent,
        ItemSearchFieldComponent,
        FormsModule,
        MarkdownPipe,
        AsyncPipe,
        JsonPipe,
    ],
})
export class TriggerAboutComponent {
    private _service = inject(TriggerStateService);

    /** System to use for conditions with systen variables and functions */
    public readonly template_system = signal<System | undefined>(undefined);
    private readonly _item = this._service.item;
    public get item(): Trigger {
        return this._item();
    }
    /** List of variable comparison trigger conditions */
    public readonly comparisons = computed(
        () =>
            this.item.conditions?.comparisons ||
            ([] as TriggerConditionsComparison[]),
    );
    /** List of time dependent trigger conditions */
    public readonly time_dependents = computed(
        () =>
            this.item.conditions?.time_dependents ||
            ([] as TriggerConditionsTimeDependent[]),
    );
    /** List of function call trigger actions */
    public readonly functions = computed(
        () => this.item.actions?.functions || ([] as TriggerActionsFunction[]),
    );
    /** List of email trigger actions */
    public readonly mailers = computed(
        () => this.item.actions?.mailers || ([] as TriggerActionsEmail[]),
    );
    /** Query function for systems */
    public readonly query_fn = (q: string, signal?: AbortSignal) =>
        systems
            .query({ q }, { signal })
            .then(orThrowPage)
            .then((resp) => resp.data as System[]);

    public readonly editCondition = (
        c?: TriggerConditionsComparison | TriggerConditionsTimeDependent,
    ) => this._service.editCondition(c, this.template_system());
    public readonly removeCondition = (
        c: TriggerConditionsComparison | TriggerConditionsTimeDependent,
    ) => this._service.removeCondition(c);
    public readonly editAction = (
        a?: TriggerActionsFunction | TriggerActionsEmail,
    ) => this._service.editAction(a, this.template_system());
    public readonly removeAction = (
        a: TriggerActionsFunction | TriggerActionsEmail,
    ) => this._service.removeAction(a);

    public async confirmReorder<T>(
        type: 'function' | 'mailer',
        [previous, current]: [number, number],
        table: SimpleTableComponent<T>,
    ) {
        if (previous === current) return;
        const saved = await this._service.reorderAction(type, previous, current);
        if (!saved) table.cancelMove();
    }
}
