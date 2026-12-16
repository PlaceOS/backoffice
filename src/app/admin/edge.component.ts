import { Dialog } from '@angular/cdk/dialog';
import { Component, inject, OnInit, signal } from '@angular/core';
import { type Edge, type EdgeKeyResponse, edges } from '@placeos/ts-client';
import { orThrow, orThrowPage } from '@placeos/ts-client/compat';
import { copyText } from '../common/clipboard';
import { describeError } from '../common/errors';
import { escapeHtml } from '../common/general';
import { notifyError } from '../common/notifications';
import { listShows, loadUntilShown } from '../common/search-index';
import { confirmAndRun } from '../overlays/confirm-modal.component';
import { ProgressBarComponent } from '../ui/controls/progress-bar.component';
import { TooltipDirective } from '../ui/controls/tooltip.directive';
import { IconComponent } from '../ui/icon.component';
import { RelativeTimeComponent } from '../ui/relative-time.component';
import { SimpleTableComponent } from '../ui/simple-table.component';
import { TranslatePipe } from '../ui/translate.pipe';
import { EdgeModalComponent } from './edge-modal.component';

@Component({
    selector: '[admin-edge]',
    template: `
        @if (last_change()?.x_api_key) {
            @let item = last_change();
            <button
                ripple
                [appTooltip]="'Copy API Key for ' + item.name"
                (click)="copyKey(item.x_api_key)"
                class="border-base-200 bg-base-100 absolute top-4 right-4 flex max-w-[calc(100%-11rem)] cursor-pointer items-center overflow-hidden rounded-sm border shadow-sm"
            >
                <div
                    class="border-base-200 flex h-full w-1/2 flex-1 items-center border-r p-2"
                >
                    <code class="flex-1 truncate">{{ item.x_api_key }}</code>
                </div>
                <div class="rounded-none">
                    <icon>content_copy</icon>
                </div>
            </button>
        }
        <div class="flex h-full w-full flex-col">
            <div class="my-4 flex flex-wrap items-center justify-between gap-2 px-4">
                <h2 class="page-heading">
                    {{ 'ADMIN.EDGE_HEADER' | translate }}
                </h2>
                <div class="flex items-center space-x-2">
                    <button
                        icon
                        default
                        ripple
                        class="text-xl"
                        (click)="edit()"
                        [appTooltip]="'ADMIN.EDGE_ADD' | translate"
                        [attr.aria-label]="'ADMIN.EDGE_ADD' | translate"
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
                    [data]="edge_list()"
                    [columns]="[
                        {
                            key: 'online',
                            name: 'COMMON.ONLINE' | translate,
                            hide_name: true,
                            content: bool_template,
                            size: '6.5rem',
                        },
                        {
                            key: 'id',
                            name: 'COMMON.FIELD_NAME' | translate,
                            content: name_template,
                        },
                        {
                            key: 'description',
                            priority: 2,
                            name: 'COMMON.FIELD_DESCRIPTION' | translate,
                            size: '36rem',
                            content: description_template,
                        },
                        {
                            key: 'last_seen',
                            priority: 1,
                            name: 'COMMON.LAST_SEEN' | translate,
                            content: time_template,
                        },
                        {
                            key: 'actions',
                            sticky: 'end',
                            name: 'COMMON.ACTIONS' | translate,
                            hide_name: true,
                            content: actions_template,
                            size: '6rem',
                            sortable: false,
                        },
                    ]"
                    [sortable]="true"
                    [empty_message]="'ADMIN.EDGE_LIST_EMPTY' | translate"
                />
            </div>
        </div>
        <ng-template #name_template let-row="row">
            <div class="flex flex-col px-4 py-2">
                <div>{{ row.name }}</div>
                <div class="font-mono text-xs opacity-60">{{ row.id }}</div>
            </div>
        </ng-template>
        <ng-template #time_template let-data="data">
            <div class="flex flex-col px-4 py-3">
                <!-- The time is in seconds. A new edge has no time -->
                @if (data) {
                    <app-relative-time [time]="+data * 1000" />
                } @else {
                    <div class="opacity-60">
                        {{ 'COMMON.NEVER' | translate }}
                    </div>
                }
            </div>
        </ng-template>
        <ng-template #bool_template let-data="data">
            <span class="ml-4" [attr.status-pill]="data ? 'success' : 'error'">
                {{ (data ? 'COMMON.ONLINE' : 'COMMON.OFFLINE') | translate }}
            </span>
        </ng-template>
        <ng-template #description_template let-data="data">
            <div class="w-full overflow-hidden px-4 py-2 text-xs select-text">
                {{ data }}
                @if (!data) {
                    <span class="opacity-60">
                        {{ 'COMMON.DESCRIPTION_EMPTY' | translate }}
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
                    [appTooltip]="'ADMIN.EDGE_EDIT' | translate"
                    [attr.aria-label]="
                        ('ADMIN.EDGE_EDIT' | translate) + ': ' + row.name
                    "
                    (click)="edit(row)"
                >
                    <icon>edit</icon>
                </button>
                <button
                    icon
                    default
                    error
                    ripple
                    [appTooltip]="'ADMIN.EDGE_REMOVE' | translate"
                    [attr.aria-label]="
                        ('ADMIN.EDGE_REMOVE' | translate) + ': ' + row.name
                    "
                    (click)="remove(row)"
                >
                    <icon>delete</icon>
                </button>
            </div>
        </ng-template>
    `,
    styles: [
        `
            :host {
                height: 100%;
                width: 100%;
                min-height: 10rem;
            }
        `,
    ],
    imports: [
        RelativeTimeComponent,
        ProgressBarComponent,
        TooltipDirective,
        IconComponent,
        TranslatePipe,
        SimpleTableComponent,
    ],
})
export class PlaceEdgeComponent implements OnInit {
    private _dialog = inject(Dialog);

    public readonly loading = signal('');
    public readonly edge_list = signal<Edge[]>([]);
    /** The last created edge, with its one-time API key */
    public readonly last_change = signal<EdgeKeyResponse>(null);

    public ngOnInit() {
        const edge_data = sessionStorage.getItem('BACKOFFICE.last_edge');
        try {
            this.last_change.set(JSON.parse(edge_data) || null);
        } catch {
            // Ignore JSON parse errors
        }
        this.loadEdges();
    }

    public async edit(edge?: Edge) {
        // A create gives the edge with its API key
        const ref = this._dialog.open<Edge | EdgeKeyResponse>(
            EdgeModalComponent,
            {
                data: { edge },
            },
        );
        ref.closed.subscribe((_) => {
            // Cancel keeps the last saved edge and its one-time API key
            if (!_) return;
            // Only creates return a key; edits must not hide the last one
            if ('x_api_key' in _ && _.x_api_key) {
                sessionStorage.setItem(
                    'BACKOFFICE.last_edge',
                    JSON.stringify(_),
                );
                this.last_change.set(_);
                // The create gives no edge ID. The key starts with the ID of
                // the edge's API key
                const key = _.x_api_key;
                void this.loadEdges((list) =>
                    list.some(
                        ({ api_key_id }) =>
                            !!api_key_id && key.startsWith(`${api_key_id}.`),
                    ),
                );
            } else {
                const change =
                    'id' in _ && _.id
                        ? { id: _.id, updated_at: _.updated_at }
                        : null;
                void this.loadEdges((list) => listShows(list, change));
            }
        });
    }

    public async remove(i: Edge) {
        const removed = await confirmAndRun(
            this._dialog,
            {
                title: 'Remove edge?',
                content: `Remove <strong>${escapeHtml(i.name)}</strong>?<br>You or your users may lose access to some data.`,
                icon: { type: 'icon', content: 'delete' },
            },
            {
                loading: 'Removing edge...',
                action: () => edges.destroy({ id: i.id }).then(orThrow),
                error: (reason) => `Error removing edge. Error: ${reason}`,
                success: 'Successfully removed Edge.',
            },
        );
        if (!removed) return;
        sessionStorage.removeItem('BACKOFFICE.last_edge');
        this.last_change.set(null);
        this.edge_list.update((list) => list.filter(({ id }) => id !== i.id));
    }

    public copyKey(key: string) {
        if (key) void copyText(key, 'Edge API Key copied to clipboard.');
    }

    /** Loads the edge list. `shows` is true for a list that shows the last save */
    public async loadEdges(
        shows: (list: readonly Edge[]) => boolean = () => true,
    ) {
        this.loading.set('Loading edge node list...');
        try {
            const { data } = await loadUntilShown(
                () => edges.query({}).then(orThrowPage),
                ({ data }) => shows(data),
            );
            this.edge_list.set(
                [...(data || [])].sort((a, b) => a.id?.localeCompare(b.id)),
            );
        } catch (err) {
            notifyError(
                `Failed to load edge nodes. Error: ${describeError(err)}`,
            );
        } finally {
            this.loading.set('');
        }
    }
}
