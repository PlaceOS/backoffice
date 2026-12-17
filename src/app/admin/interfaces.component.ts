import { Component, OnInit, signal } from '@angular/core';
import { repositories } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';

import { describeError } from '../common/errors';
import { notifyError } from '../common/notifications';
import { ProgressBarComponent } from '../ui/controls/progress-bar.component';
import { SimpleTableComponent } from '../ui/simple-table.component';
import { TranslatePipe } from '../ui/translate.pipe';

@Component({
    selector: 'app-interfaces',
    template: `
        <div class="px-4">
            <div class="my-4 flex flex-wrap items-center justify-between gap-2">
                <h2 class="page-heading">PlaceOS Interfaces</h2>
            </div>
            <app-progress-bar
                mode="indeterminate"
                class="w-full"
                [class.invisible]="!loading()"
            />
            <simple-table
                class="block overflow-auto text-sm"
                [data]="interfaces()"
                [columns]="[
                    {
                        key: 'id',
                        name: 'REPOS.SINGULAR' | translate,
                        size: 'minmax(12rem, 1fr)',
                    },
                    {
                        key: 'name',
                        name: 'COMMON.GIT_COMMIT' | translate,
                        content: name_template,
                        size: 'minmax(10rem, 24rem)',
                    },
                ]"
                [sortable]="true"
                empty_message="No interfaces"
            />
            <div class="h-12 w-full"></div>
            <ng-template #name_template let-row="row">
                <div class="px-4 py-3">
                    @if (row.name) {
                        <div class="font-mono text-xs wrap-anywhere">
                            {{ row.name }}
                        </div>
                    }
                    @if (!row.name) {
                        <span class="text-xs opacity-60">
                            {{ 'ADMIN.INTERFACES_COMMIT_EMPTY' | translate }}
                        </span>
                    }
                </div>
            </ng-template>
        </div>
    `,
    styles: [
        `
            :host {
                width: 100%;
                height: 100%;
            }
        `,
    ],
    imports: [ProgressBarComponent, SimpleTableComponent, TranslatePipe],
})
export class AdminInterfacesComponent implements OnInit {
    /** List of interfaces */
    public readonly loading = signal(false);
    public readonly interfaces = signal<{ id: string; name: string }[]>([]);

    public ngOnInit() {
        this.loadInterfaces();
    }

    public async loadInterfaces() {
        this.loading.set(true);
        try {
            const mapping = await repositories.loadedInterfaces().then(orThrow);
            const list = Object.keys(mapping).map((id) => ({
                id,
                name: mapping[id],
            }));
            list.sort((a, b) => `${a.id}`?.localeCompare(`${b.id}`));
            this.interfaces.set(list);
        } catch (err) {
            notifyError(
                `Failed to load interfaces. Error: ${describeError(err)}`,
            );
        } finally {
            this.loading.set(false);
        }
    }
}
