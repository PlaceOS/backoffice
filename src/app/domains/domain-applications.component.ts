import { Component, inject, signal } from '@angular/core';
import { type Application } from '@placeos/ts-client';

import { copyToClipboard } from '../common/general';
import { i18n } from '../common/locale.service';
import { notifySuccess } from '../common/notifications';
import { HashMap } from '../common/types';
import { ProgressBarComponent } from '../ui/controls/progress-bar.component';
import { TooltipDirective } from '../ui/controls/tooltip.directive';
import { IconComponent } from '../ui/icon.component';
import { SimpleTableComponent } from '../ui/simple-table.component';
import { TranslatePipe } from '../ui/translate.pipe';
import { DomainStateService } from './domain-state.service';

@Component({
    selector: 'domain-applications',
    template: `
        <div class="flex h-full w-full flex-col">
            <div header class="px-4 pt-4">
                <button
                    btn
                    class="mb-4 w-full sm:w-40"
                    (click)="newApplication()"
                >
                    {{ 'DOMAINS.APPLICATION_NEW' | translate }}
                </button>
            </div>
            <div class="h-1/2 w-full flex-1 overflow-auto px-4 pb-4">
                <app-progress-bar
                    mode="indeterminate"
                    class="w-full"
                    [class.invisible]="loading() !== true"
                />
                <simple-table
                    class="block text-sm"
                    [data]="applications"
                    [columns]="[
                        {
                            key: 'name',
                            sticky: 'start',
                            name: 'Name',
                            content: name_template,
                        },
                        {
                            key: 'redirect_uri',
                            priority: 3,
                            name: 'DOMAINS.FIELD_REDIRECT_URI' | translate,
                            content: redirect_template,
                            size: '20rem',
                        },
                        {
                            key: 'uid',
                            priority: 2,
                            name: 'DOMAINS.FIELD_CLIENT_ID' | translate,
                            content: client_id_template,
                            size: '17rem',
                        },
                        {
                            key: 'secret',
                            priority: 5,
                            name: 'DOMAINS.FIELD_CLIENT_SECRET' | translate,
                            content: secret_template,
                        },
                        {
                            key: 'scopes',
                            priority: 4,
                            name: 'Scopes',
                            content: scopes_template,
                        },
                        {
                            key: 'subsystems',
                            priority: 6,
                            name: 'DOMAINS.APP_SUBSYSTEMS' | translate,
                            content: subsystems_template,
                        },
                        {
                            key: 'actions',
                            sticky: 'end',
                            name: 'COMMON.ACTIONS' | translate,
                            hide_name: true,
                            size: '6rem',
                            sortable: false,
                            content: actions_template,
                        },
                    ]"
                    [sortable]="true"
                    [empty_message]="'DOMAINS.APPLICATIONS_EMPTY' | translate"
                />
            </div>
        </div>
        <ng-template #name_template let-row="row">
            <div class="px-4 py-3 font-medium">{{ row.name }}</div>
        </ng-template>
        <ng-template #redirect_template let-row="row">
            <a
                [href]="row.redirect_uri"
                target="_blank"
                class="block max-w-full truncate px-4 py-3 font-mono text-xs underline"
            >
                {{ row.redirect_uri }}
            </a>
        </ng-template>
        <ng-template #client_id_template let-row="row">
            <div class="px-4 py-3 font-mono text-xs">{{ row.uid }}</div>
        </ng-template>
        <ng-template #secret_template let-row="row">
            <div class="flex items-center gap-2 px-2 py-1">
                <button
                    icon
                    default
                    ripple
                    (click)="copySecret(row)"
                    [appTooltip]="'DOMAINS.COPY_SECRET' | translate"
                >
                    <icon>content_copy</icon>
                </button>
                <button
                    icon
                    default
                    ripple
                    (mousedown)="setShowSecret(row.id, true)"
                    (touchstart)="setShowSecret(row.id, true)"
                    (window:mouseup)="setShowSecret(row.id, false)"
                    (window:touchend)="setShowSecret(row.id, false)"
                    [appTooltip]="'DOMAINS.VIEW_SECRET' | translate"
                >
                    <icon>visibility</icon>
                </button>
                <div class="font-mono text-xs">
                    @if (!show_secret()[row.id]) {
                        <span class="bg-base-200 rounded-sm p-2">{{
                            'DOMAINS.SECRET_HIDDEN' | translate
                        }}</span>
                    }
                    @if (show_secret()[row.id]) {
                        <span>{{ row.secret }}</span>
                    }
                </div>
            </div>
        </ng-template>
        <ng-template #subsystems_template let-row="row">
            <div
                class="flex max-w-80 flex-wrap gap-1 px-4 py-3"
                role="list"
                aria-label="Subsystems"
            >
                @for (subsystem of row.subsystems || []; track subsystem) {
                    <span tag role="listitem">{{ subsystem }}</span>
                }
            </div>
        </ng-template>
        <ng-template #scopes_template let-row="row">
            <div
                class="flex max-w-80 flex-wrap gap-1 px-4 py-3"
                role="list"
                aria-label="Scopes"
            >
                @for (scope of scopeList(row); track scope) {
                    <span tag role="listitem">{{ scope }}</span>
                }
            </div>
        </ng-template>
        <ng-template #actions_template let-row="row">
            <div class="mx-auto flex items-center gap-1 px-2 py-1">
                <button
                    icon
                    default
                    ripple
                    [appTooltip]="'DOMAINS.APPLICATION_EDIT' | translate"
                    (click)="editApplication(row)"
                >
                    <icon>edit</icon>
                </button>
                <button
                    icon
                    default
                    error
                    ripple
                    [appTooltip]="'DOMAINS.APPLICATION_REMOVE' | translate"
                    (click)="removeApplication(row)"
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
            }

            [role='table'] > div {
                min-width: 56rem;
            }
        `,
    ],
    imports: [
        ProgressBarComponent,
        TooltipDirective,
        SimpleTableComponent,
        IconComponent,
        TranslatePipe,
    ],
})
export class DomainApplicationsComponent {
    private _service = inject(DomainStateService);

    /** List of applications associated with the active domain */
    public readonly applications = this._service.applications;
    public readonly loading = this._service.loading;

    public readonly show_secret = signal<HashMap<boolean>>({});

    public readonly newApplication = () => this._service.editApplication();
    public readonly editApplication = (item) =>
        this._service.editApplication(item);
    public readonly removeApplication = (item) =>
        this._service.deleteApplication(item);

    public readonly scopeList = (item: Application): string[] =>
        `${item.scopes || ''}`.split(/\s+/).filter((_) => !!_);

    public get item() {
        return this._service.active_item;
    }

    public copySecret(item: Application) {
        this.setShowSecret(item.id, false);
        copyToClipboard(item.secret);
        notifySuccess(i18n('DOMAINS.COPIED_SECRET'));
    }

    public setShowSecret(id: number, value: boolean): void {
        // Every row listens for window mouseup, so skip rows with no change
        if (!!this.show_secret()[id] === value) return;
        this.show_secret.update((state) => ({ ...state, [id]: value }));
    }
}
