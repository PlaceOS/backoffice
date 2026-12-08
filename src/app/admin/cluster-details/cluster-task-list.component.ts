import {
    Component,
    computed,
    effect,
    inject,
    OnInit,
    signal,
} from '@angular/core';
import { cluster as cluster_v7 } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';

import { Dialog } from '@angular/cdk/dialog';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { AsyncHandler } from '../../common/async-handler.class';
import { describeError } from '../../common/errors';
import { reportLoadError } from '../../common/load-error';
import { i18n } from '../../common/locale.service';
import { notifyError } from '../../common/notifications';
import {
    CONFIRM_METADATA,
    ConfirmModalComponent,
} from '../../overlays/confirm-modal.component';
import { FormFieldComponent } from '../../ui/controls/form-field.component';
import { ProgressBarComponent } from '../../ui/controls/progress-bar.component';
import { TooltipDirective } from '../../ui/controls/tooltip.directive';
import { IconComponent } from '../../ui/icon.component';
import { SimpleTableComponent } from '../../ui/simple-table.component';
import { TranslatePipe } from '../../ui/translate.pipe';
import {
    clusterFromStatus,
    PlaceCluster,
    PlaceProcess,
    processFromStatus,
} from './cluster.utilities';

const task_details = {};

@Component({
    selector: 'engine-cluster-task-list',
    template: `
        <div class="h-full w-full overflow-auto">
            <div
                class="border-base-300 bg-base-200 sticky top-0 left-0 z-20 m-4 mb-4 flex w-[calc(100%-2rem)] items-center rounded-sm border p-2"
            >
                <a
                    icon
                    ripple
                    [routerLink]="['/admin', 'clusters']"
                    [attr.aria-label]="'COMMON.BACK' | translate"
                >
                    <icon>arrow_back</icon>
                </a>
                <h3 class="text-lg font-medium">
                    {{ 'ADMIN.CLUSTER' | translate }} -
                    {{ cluster()?.hostname }}
                </h3>
                <div class="flex-1"></div>
                <app-form-field class="no-subscript bg-base-100 rounded-sm">
                    <div class="prefix" prefix>
                        <icon class="relative -left-0.5 text-2xl">
                            search
                        </icon>
                    </div>
                    <input
                        [attr.aria-label]="
                            'ADMIN.CLUSTERS_SEARCH_PROCESSES' | translate
                        "
                        [(ngModel)]="filter"
                        [placeholder]="
                            'ADMIN.CLUSTERS_SEARCH_PROCESSES' | translate
                        "
                    />
                </app-form-field>
            </div>
            <div class="px-4">
                <app-progress-bar
                    mode="indeterminate"
                    class="w-full"
                    [class.invisible]="!loading()"
                />
            </div>
            <div class="mb-4 w-full overflow-auto px-4">
                <simple-table
                    class="block text-sm"
                    [data]="filtered_list()"
                    [columns]="[
                        {
                            key: 'id',
                            sticky: 'start',
                            name: 'COMMON.FIELD_NAME' | translate,
                            content: name_template,
                        },
                        {
                            key: 'cpu_usage',
                            align: 'end',
                            name: 'ADMIN.CLUSTERS_FIELD_CPU_USAGE' | translate,
                            content: cpu_template,
                            size: '6rem',
                        },
                        {
                            key: 'used_memory',
                            align: 'end',
                            name:
                                'ADMIN.CLUSTERS_FIELD_MEMORY_USAGE' | translate,
                            size: '7rem',
                            content: memory_template,
                        },
                        {
                            key: 'module_instances',
                            priority: 1,
                            align: 'end',
                            name: 'ADMIN.CLUSTERS_FIELD_INSTANCES' | translate,
                            size: '6rem',
                        },
                        {
                            key: 'actions',
                            sticky: 'end',
                            name: 'COMMON.ACTIONS' | translate,
                            hide_name: true,
                            content: actions_template,
                            size: '3.5rem',
                            sortable: false,
                        },
                    ]"
                    [sortable]="true"
                    [empty_message]="
                        'ADMIN.CLUSTER_PROCESSES_EMPTY' | translate
                    "
                />
            </div>
        </div>
        <ng-template #name_template let-row="row">
            @let details = taskDetails(row.id);
            <div class="flex min-w-0 flex-col gap-1 px-4 py-2">
                <div class="font-mono font-medium break-all">
                    {{ details.path }}
                </div>
                <div class="flex flex-wrap items-center gap-2">
                    <span tag="info">{{ details.type }}</span>
                    <span tag>{{ details.arch }}</span>
                    <span class="font-mono text-xs opacity-60">
                        {{ details.hash }}
                    </span>
                </div>
            </div>
        </ng-template>
        <ng-template #cpu_template let-row="row">
            <div class="w-full px-4 py-3 text-right">
                {{ row.cpu_usage.toFixed(2) }}%
            </div>
        </ng-template>
        <ng-template #memory_template let-usage="data">
            <div class="w-full px-4 py-3 text-right font-mono text-xs">
                {{ usage }}
            </div>
        </ng-template>
        <ng-template #actions_template let-row="row">
            <div class="mx-auto flex items-center gap-1 px-2 py-1">
                <button
                    icon
                    default
                    error
                    ripple
                    [appTooltip]="'ADMIN.CLUSTER_PROCESS_KILL' | translate"
                    [attr.aria-label]="
                        ('ADMIN.CLUSTER_PROCESS_KILL' | translate) +
                        ': ' +
                        row.id
                    "
                    (click)="confirmKillProcess(row)"
                >
                    <icon>delete</icon>
                </button>
            </div>
        </ng-template>
    `,
    styles: [
        `
            :host {
                display: flex;
                flex-direction: column;
                height: 100%;
                width: 100%;
            }
        `,
    ],
    imports: [
        ProgressBarComponent,
        TooltipDirective,
        FormFieldComponent,
        SimpleTableComponent,
        IconComponent,
        TranslatePipe,
        FormsModule,
        RouterModule,
    ],
})
export class PlaceClusterTaskListComponent
    extends AsyncHandler
    implements OnInit
{
    private _dialog = inject(Dialog);
    private _route = inject(ActivatedRoute);
    public readonly cluster = signal<PlaceCluster>(null);
    /** Whether the task list is updating */
    public readonly loading = signal(false);
    /** ID of the process being killed */
    public readonly killing = signal('');

    public readonly process_list = signal<PlaceProcess[]>([]);
    public readonly filter = signal('');
    private readonly _param_map = toSignal(this._route.paramMap, {
        initialValue: this._route.snapshot.paramMap,
    });
    private readonly _cluster_id = computed(() => this._param_map().get('id'));

    public readonly filtered_list = computed(() =>
        this.process_list().filter((item) =>
            item.id.toLowerCase().includes(this.filter().toLowerCase()),
        ),
    );
    public taskDetails(id: string) {
        if (task_details[id]) return task_details[id];
        const [type, ...path] = id.split('_');
        const arch = path.pop();
        const hash = path.pop();
        task_details[id] = {
            type,
            path: path.join('/'),
            hash,
            arch,
        };
        return task_details[id];
    }

    constructor() {
        super();
        effect(() => {
            const cluster_id = this._cluster_id();
            if (cluster_id) {
                void this.loadCluster(cluster_id);
            }
        });
    }

    public ngOnInit() {
        this.interval(
            'poll',
            () => {
                // Skip a tick while hidden or while the last request is in flight
                if (document.hidden || this.loading()) return;
                this.updateProcessList();
            },
            15 * 1000,
        );
        this.updateProcessList();
    }

    public confirmKillProcess(process: PlaceProcess): void {
        const ref = this._dialog.open(ConfirmModalComponent, {
            ...CONFIRM_METADATA,
            data: {
                title: i18n('ADMIN.CLUSTER_PROCESS_KILL'),
                content: i18n('ADMIN.CLUSTER_PROCESS_KILL_MSG', {
                    id: process.id,
                }),
                icon: { type: 'icon', content: 'delete' },
            },
        });
        this.subscription(
            'confirm_kill',
            ref.componentInstance.event.subscribe((event) => {
                if (event.reason === 'done') {
                    this.killing.set(process.id);
                    ref.componentInstance.loading.set(
                        i18n('ADMIN.CLUSTER_PROCESS_KILL_LOADING'),
                    );
                    this.killProcess(process).then(
                        () => {
                            this.killing.set(null);
                            ref.close();
                        },
                        (err) => {
                            ref.componentInstance?.loading.set('');
                            this.killing.set(null);
                            notifyError(
                                i18n('ADMIN.CLUSTER_PROCESS_KILL_ERROR', {
                                    error: describeError(err),
                                }),
                            );
                            ref.close();
                        },
                    );
                }
            }),
        );
    }

    public killProcess(process: PlaceProcess) {
        return cluster_v7
            .destroy({ id: this.cluster().id, driver: process.id })
            .then(orThrow);
    }

    public async loadCluster(id: string) {
        // Only the load is needed, for the hostname, so skip the status
        const clusters = await cluster_v7
            .nodes({ include_status: false })
            .then(orThrow)
            .then((nodes) => nodes.map(clusterFromStatus))
            .catch((err): PlaceCluster[] => {
                notifyError(
                    `Failed to load cluster. Error: ${describeError(err)}`,
                );
                return [];
            });
        // The API has no filter by id
        const match = clusters.find((_) => _.id === id) || null;
        this.cluster.set(match);
        if (!match) this.process_list.set([]);
        this.updateProcessList();
    }

    /** Whether the last process list load failed */
    private _load_failed = false;

    public async updateProcessList() {
        const cluster = this.cluster();
        if (!cluster) return;
        this.loading.set(true);
        // This polls, so only report the first failure in a row
        const list = await cluster_v7
            .show({ id: cluster.id, include_status: true })
            .then(orThrow)
            .then((drivers) =>
                drivers.map((driver) => processFromStatus(cluster.id, driver)),
            )
            .then((list) => {
                this._load_failed = false;
                return list;
            })
            .catch((error): Promise<PlaceProcess[]> | PlaceProcess[] => {
                if (this._load_failed) return [];
                this._load_failed = true;
                return reportLoadError([])(error);
            });
        // The page moved to another cluster while this was loading
        if (cluster !== this.cluster()) return;
        this.process_list.set(
            list.sort((a, b) => b.module_instances - a.module_instances),
        );
        this.loading.set(false);
    }
}
