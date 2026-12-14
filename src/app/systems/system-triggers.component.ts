import { Component, computed, inject, model } from '@angular/core';
import { copyText } from '../common/clipboard';
import { unique } from '../common/general';

import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { i18n } from '../common/locale.service';
import { HashMap } from '../common/types';
import { BindingDirective } from '../ui/binding.directive';
import { FormFieldComponent } from '../ui/controls/form-field.component';
import { ProgressBarComponent } from '../ui/controls/progress-bar.component';
import { TooltipDirective } from '../ui/controls/tooltip.directive';
import { IconComponent } from '../ui/icon.component';
import { DateFromPipe } from '../ui/pipes/date-from.pipe';
import { SimpleTableComponent } from '../ui/simple-table.component';
import { TranslatePipe } from '../ui/translate.pipe';
import { SystemStateService } from './system-state.service';

export interface TriggerInstanceState {
    triggered: boolean;
    trigger_count: number;
    action_errors: number;
    comparison_errors: number;
    conditions: HashMap<boolean>;
}

@Component({
    selector: 'system-triggers',
    template: `
        <div class="flex h-full flex-col">
            <section class="flex items-center space-x-2 p-4">
                <app-form-field class="h-12 flex-1">
                    <div class="prefix" prefix>
                        <icon class="relative -left-0.5 text-2xl">
                            search
                        </icon>
                    </div>
                    <input
                        [(ngModel)]="filter"
                        [attr.aria-label]="'SYSTEMS.TRIGGER_SEARCH' | translate"
                        [placeholder]="'SYSTEMS.TRIGGER_SEARCH' | translate"
                        class="rounded-none"
                    />
                </app-form-field>
                <button btn ripple class="w-32" (click)="selectTrigger()">
                    {{ 'SYSTEMS.TRIGGER_ADD' | translate }}
                </button>
            </section>
            <section class="h-1/2 max-w-full flex-1 overflow-auto px-4">
                <app-progress-bar
                    mode="indeterminate"
                    class="w-full"
                    [class.invisible]="!loading().triggers"
                />
                <simple-table
                    class="block text-sm"
                    [data]="triggers()"
                    [columns]="[
                        {
                            key: 'status',
                            name: 'SYSTEMS.MODULE_FIELD_STATE' | translate,
                            hide_name: true,
                            size: '8.5rem',
                            content: status_template,
                        },
                        {
                            key: 'name',
                            name: 'SYSTEMS.TRIGGER_FIELD_NAME' | translate,
                            content: name_template,
                        },
                        {
                            key: 'count',
                            priority: 2,
                            align: 'end',
                            name: 'SYSTEMS.TRIGGER_FIELD_COUNT' | translate,
                            content: count_template,
                        },
                        {
                            key: 'errors',
                            priority: 1,
                            align: 'end',
                            name: 'SYSTEMS.TRIGGER_FIELD_ERRORS' | translate,
                            content: errors_template,
                        },
                        {
                            key: 'added',
                            priority: 3,
                            name: 'SYSTEMS.TRIGGER_FIELD_ADDED' | translate,
                            content: added_template,
                        },
                        {
                            key: 'actions',
                            priority: 0,
                            sticky: 'end',
                            name: 'COMMON.ACTIONS' | translate,
                            hide_name: true,
                            content: actions_template,
                            size: '8.75rem',
                            sortable: false,
                        },
                    ]"
                    [empty_message]="'SYSTEMS.TRIGGERS_EMPTY' | translate"
                />
                <ng-template #status_template let-row="row">
                    <i
                        hidden
                        binding
                        [sys]="item.id"
                        mod="_TRIGGER__1"
                        [bind]="row.id"
                        [(model)]="trigger_state[row.id]"
                        (modelChange)="updateComparisons(row.id)"
                    ></i>
                    <!-- Colour alone does not show the state, so name it -->
                    <span
                        class="ml-4"
                        [attr.status-pill]="
                            trigger_state[row.id]?.triggered ? 'success' : ''
                        "
                    >
                        {{
                            (trigger_state[row.id]?.triggered
                                ? 'SYSTEMS.TRIGGER_TRIGGERED'
                                : 'SYSTEMS.TRIGGER_NOT_TRIGGERED'
                            ) | translate
                        }}
                    </span>
                </ng-template>
                <ng-template #name_template let-row="row">
                    <div
                        class="flex max-w-full flex-col items-start overflow-hidden px-4 py-2 leading-snug"
                    >
                        <a
                            class="max-w-full font-medium wrap-anywhere underline"
                            [routerLink]="['/triggers', row.trigger_id]"
                        >
                            {{ row.name }}
                        </a>
                        <div
                            class="max-w-full font-mono text-xs wrap-anywhere opacity-75"
                        >
                            {{ row.trigger_id }}
                        </div>
                    </div>
                </ng-template>
                <ng-template #count_template let-row="row">
                    <div class="px-4 py-3">
                        {{ trigger_state[row.id]?.trigger_count }}
                    </div>
                </ng-template>
                <ng-template #errors_template let-row="row">
                    <div class="px-4 py-3">
                        {{
                            trigger_state[row.id]?.action_errors +
                                trigger_state[row.id]?.comparison_errors || '0'
                        }}
                    </div>
                </ng-template>
                <ng-template #added_template let-row="row">
                    <div class="px-4 py-3">
                        {{ +row.created_at * 1000 | dateFrom }}
                    </div>
                </ng-template>
                <ng-template #actions_template let-row="row">
                    <div class="flex items-center gap-1 px-2 py-1">
                        <button
                            icon
                            default
                            ripple
                            [appTooltip]="'SYSTEMS.COPY_WEBHOOK' | translate"
                            [attr.aria-label]="
                                ('SYSTEMS.COPY_WEBHOOK' | translate) +
                                ': ' +
                                row.name
                            "
                            (click)="copyWebhookURL(row)"
                        >
                            <icon>link</icon>
                        </button>
                        <button
                            icon
                            default
                            ripple
                            [appTooltip]="'SYSTEMS.TRIGGER_EDIT' | translate"
                            [attr.aria-label]="
                                ('SYSTEMS.TRIGGER_EDIT' | translate) +
                                ': ' +
                                row.name
                            "
                            (click)="editTrigger(row)"
                        >
                            <icon>edit</icon>
                        </button>
                        <button
                            icon
                            default
                            error
                            ripple
                            [appTooltip]="'SYSTEMS.TRIGGER_REMOVE' | translate"
                            [attr.aria-label]="
                                ('SYSTEMS.TRIGGER_REMOVE' | translate) +
                                ': ' +
                                row.name
                            "
                            (click)="deleteTrigger(row)"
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

            [flex] {
                min-width: 8rem;
            }

            [role='table'] > div {
                width: 100%;
                min-width: 36rem;
            }
        `,
    ],
    imports: [
        ProgressBarComponent,
        TooltipDirective,
        FormFieldComponent,
        IconComponent,
        TranslatePipe,
        DateFromPipe,
        FormsModule,
        SimpleTableComponent,
        RouterModule,
        BindingDirective,
    ],
})
export class SystemTriggersComponent {
    private _service = inject(SystemStateService);

    public readonly filter = model('');

    public readonly loading = this._service.loading;

    public readonly service_triggers = this._service.triggers;

    public readonly trigger_state: HashMap<TriggerInstanceState> = {};

    public readonly comparisons: HashMap<string> = {};

    public readonly triggers = computed(() => {
        const filter = this.filter().toLowerCase();
        const list = unique([...this.service_triggers()], 'id');
        return filter
            ? list.filter((t) => (t.name || '').toLowerCase().includes(filter))
            : list;
    });

    public readonly copyWebhookURL = (t) => {
        void copyText(
            `${location.origin}/api/engine/v2/webhook/${t.id}/notify?secret=${t.webhook_secret}`,
            i18n('SYSTEMS.COPIED_WEBHOOK'),
        );
    };
    // The service reloads the trigger list after each change
    public readonly editTrigger = (t) => this._service.editTrigger(t);
    public readonly deleteTrigger = (t) => this._service.removeTrigger(t);
    public readonly selectTrigger = () => this._service.selectTrigger();

    public get item() {
        return this._service.active_item;
    }

    public updateComparisons(id: string): void {
        this.comparisons[id] = '';
        if (this.trigger_state[id]) {
            for (const key in this.trigger_state[id].conditions) {
                if (
                    Object.prototype.hasOwnProperty.call(
                        this.trigger_state[id].conditions,
                        key,
                    )
                ) {
                    if (this.comparisons[id]) {
                        this.comparisons[id] += '\n';
                    }
                    this.comparisons[id] +=
                        `${key}: ${this.trigger_state[id].conditions[key]}`;
                }
            }
        }
    }
}
