import { Component, inject, OnInit, signal } from '@angular/core';

import { JsonPipe } from '@angular/common';
import { Broker, brokers as brokers_v7 } from '@placeos/ts-client';
import { orThrow, orThrowPage } from '@placeos/ts-client/compat';

import { Dialog } from '@angular/cdk/dialog';
import { describeError } from '../common/errors';
import { escapeHtml } from '../common/general';
import { notifyError } from '../common/notifications';
import { newItem } from '../common/placeos';
import { confirmAndRun } from '../overlays/confirm-modal.component';
import { ProgressBarComponent } from '../ui/controls/progress-bar.component';
import { TooltipDirective } from '../ui/controls/tooltip.directive';
import { IconComponent } from '../ui/icon.component';
import { SimpleTableComponent } from '../ui/simple-table.component';
import { TranslatePipe } from '../ui/translate.pipe';
import { BrokerFormComponent } from './broker-form.component';

@Component({
    selector: 'app-brokers',
    template: `
        <div class="flex h-full w-full flex-col">
            <div class="my-4 flex flex-wrap items-center justify-between gap-2 px-4">
                <h2 class="page-heading">
                    {{ 'ADMIN.BROKERS_HEADER' | translate }}
                </h2>
                <div class="flex items-center space-x-2">
                    <button
                        icon
                        default
                        ripple
                        class="text-xl"
                        (click)="editBroker()"
                        [appTooltip]="'ADMIN.BROKERS_ADD' | translate"
                        [attr.aria-label]="'ADMIN.BROKERS_ADD' | translate"
                    >
                        <icon>add</icon>
                    </button>
                </div>
            </div>
            <div class="h-1/2 w-full flex-1 overflow-auto px-4">
                <app-progress-bar
                    mode="indeterminate"
                    class="w-full"
                    [class.invisible]="!loading()"
                />
                <simple-table
                    class="block text-sm"
                    [data]="brokers()"
                    [columns]="[
                        {
                            key: 'name',
                            sticky: 'start',
                            name: 'COMMON.FIELD_NAME' | translate,
                        },
                        {
                            key: 'auth_type',
                            priority: 3,
                            name: 'ADMIN.BROKERS_FIELD_AUTH_TYPE' | translate,
                            content: auth_type_template,
                        },
                        {
                            key: 'description',
                            priority: 5,
                            name: 'COMMON.FIELD_DESCRIPTION' | translate,
                        },
                        {
                            key: 'host',
                            name: 'ADMIN.BROKERS_FIELD_HOST' | translate,
                            content: mono_template,
                        },
                        {
                            key: 'port',
                            priority: 2,
                            align: 'end',
                            name: 'ADMIN.BROKERS_FIELD_PORT' | translate,
                            content: mono_template,
                            size: '6rem',
                        },
                        {
                            key: 'tls',
                            priority: 1,
                            name: 'ADMIN.BROKERS_FIELD_TLS' | translate,
                            content: tls_template,
                            size: '6rem',
                        },
                        {
                            key: 'filters',
                            priority: 4,
                            name: 'ADMIN.BROKERS_FIELD_FILTERS' | translate,
                            content: filters_template,
                        },
                        {
                            key: 'actions',
                            sticky: 'end',
                            name: 'COMMON.ACTIONS' | translate,
                            hide_name: true,
                            size: '6rem',
                            content: actions_template,
                            sortable: false,
                        },
                    ]"
                    [sortable]="true"
                    [empty_message]="'ADMIN.BROKER_LIST_EMPTY' | translate"
                />
            </div>
        </div>
        <ng-template #mono_template let-data="data">
            <div class="px-4 py-3 font-mono text-xs">{{ data }}</div>
        </ng-template>

        <ng-template #auth_type_template let-data="data">
            <div class="px-4">
                @switch (data) {
                    @case (0) {
                        <span tag>{{
                            'ADMIN.BROKERS_AUTH_TYPE_CERT' | translate
                        }}</span>
                    }
                    @case (2) {
                        <span tag>{{
                            'ADMIN.BROKERS_AUTH_TYPE_PASS' | translate
                        }}</span>
                    }
                    @default {
                        <span tag>{{
                            'ADMIN.BROKERS_AUTH_TYPE_NONE' | translate
                        }}</span>
                    }
                }
            </div>
        </ng-template>
        <ng-template #tls_template let-data="data">
            <span class="ml-4" [attr.status-pill]="data ? 'success' : 'error'">
                {{ (data ? 'COMMON.TLS' : 'COMMON.NO_TLS') | translate }}
            </span>
        </ng-template>
        <ng-template #filters_template let-data="data">
            <div class="px-4 py-3">
                @if (data) {
                    <code class="font-mono text-xs">{{ data | json }}</code>
                }
                @if (!data) {
                    <span class="text-xs opacity-60">
                        {{ 'ADMIN.BROKERS_FILTERS_EMPTY' | translate }}
                    </span>
                }
            </div>
        </ng-template>
        <ng-template #actions_template let-row="row">
            <div class="flex items-center gap-1 px-2 py-1">
                <button
                    icon
                    default
                    ripple
                    [appTooltip]="'ADMIN.BROKERS_EDIT' | translate"
                    [attr.aria-label]="
                        ('ADMIN.BROKERS_EDIT' | translate) + ': ' + row.name
                    "
                    (click)="editBroker(row)"
                >
                    <icon>edit</icon>
                </button>
                <button
                    icon
                    default
                    error
                    ripple
                    [appTooltip]="'ADMIN.BROKERS_REMOVE' | translate"
                    [attr.aria-label]="
                        ('ADMIN.BROKERS_REMOVE' | translate) + ': ' + row.name
                    "
                    (click)="deleteBroker(row)"
                >
                    <icon>delete</icon>
                </button>
            </div>
        </ng-template>
    `,
    styles: [
        `
            :host {
            }
        `,
    ],
    imports: [
        ProgressBarComponent,
        TooltipDirective,
        IconComponent,
        TranslatePipe,
        SimpleTableComponent,
        JsonPipe,
    ],
})
export class AdminBrokersComponent implements OnInit {
    private _dialog = inject(Dialog);

    public readonly loading = signal(false);

    public readonly brokers = signal<Broker[]>([]);

    public ngOnInit() {
        this.loadBrokers();
    }

    /** Open the broker form for a new or existing broker */
    public editBroker(item = newItem(Broker)): void {
        const ref = this._dialog.open(BrokerFormComponent, { data: { item } });
        ref.componentInstance.event.subscribe((event) => {
            if (event.reason === 'done') this.loadBrokers();
        });
    }

    public async deleteBroker(item: Broker): Promise<void> {
        if (item) {
            const removed = await confirmAndRun(
                this._dialog,
                {
                    title: `Delete MQTT Broker`,
                    content: `<p>Delete the broker <strong>${escapeHtml(item.name)}</strong>?</p><p>The broker is deleted <strong>immediately</strong>.</p>`,
                    icon: { type: 'icon', content: 'delete' },
                    destructive: true,
                },
                {
                    loading: 'Deleting broker...',
                    action: () =>
                        brokers_v7.destroy({ id: item.id }).then(orThrow),
                    error: (reason) =>
                        `Error deleting broker. Error: ${reason}`,
                    success: `Successfully deleted broker "${item.name}".`,
                },
            );
            if (removed) this.loadBrokers();
        }
    }

    public async loadBrokers() {
        this.loading.set(true);
        try {
            const brokers = await brokers_v7
                .collection({})
                .then(orThrowPage)
                .then((r) => [...r.data]);
            this.brokers.set(brokers);
        } catch (err) {
            notifyError(`Failed to load brokers. Error: ${describeError(err)}`);
        } finally {
            this.loading.set(false);
        }
    }
}
