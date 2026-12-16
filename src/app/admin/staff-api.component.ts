import { Dialog } from '@angular/cdk/dialog';
import { DatePipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { orThrow } from '@placeos/ts-client/compat';
import {
    tenants as tenants_v7,
    type TenantResponder,
} from '@placeos/ts-client/staff';
import { escapeHtml } from '../common/general';
import { reportLoadError } from '../common/load-error';
import { confirmAndRun } from '../overlays/confirm-modal.component';
import { ProgressBarComponent } from '../ui/controls/progress-bar.component';
import { TooltipDirective } from '../ui/controls/tooltip.directive';
import { IconComponent } from '../ui/icon.component';
import { SimpleTableComponent } from '../ui/simple-table.component';
import { TranslatePipe } from '../ui/translate.pipe';
import { AdminDataService } from './admin-data.service';
import { AdminDomainSelectComponent } from './admin-domain-select.component';
import { BookingLimitsModalComponent } from './booking-limits-modal.component';
import {
    formatMinutes,
    isSecretExpired,
    isSecretExpiring,
} from './staff-api.utilities';
import { StaffTenantModalComponent } from './staff-tenant-modal.component';

/**
 * A staff API tenant. `booking_period` maps a booking type to the longest
 * booking in minutes.
 */
export interface PlaceTenant extends TenantResponder {
    /**
     * Unix time in seconds. The staff API document does not have this field,
     * so the 7.x client removes it from responses.
     */
    readonly secret_expiry?: number | null;
}

@Component({
    selector: 'staff-api',
    template: `
        <div class="flex h-full w-full flex-col">
            <div class="my-4 flex flex-wrap items-center justify-between gap-2 px-4">
                <h2 class="page-heading">
                    {{ 'ADMIN.TENANTS_HEADER' | translate }}
                </h2>
                <div class="flex items-center space-x-2">
                    <admin-domain-select
                        key="staff-api"
                        (changed)="loadTenants()"
                    />
                    <button
                        icon
                        default
                        ripple
                        class="text-xl"
                        (click)="editTenant()"
                        [appTooltip]="'ADMIN.TENANTS_ADD' | translate"
                        [attr.aria-label]="'ADMIN.TENANTS_ADD' | translate"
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
                    [data]="tenants()"
                    [columns]="[
                        {
                            key: 'name',
                            sticky: 'start',
                            name: 'COMMON.FIELD_NAME' | translate,
                        },
                        {
                            key: 'platform',
                            priority: 2,
                            name: 'ADMIN.TENANTS_PLATFORM' | translate,
                        },
                        {
                            key: 'booking_period',
                            priority: 3,
                            name:
                                'ADMIN.TENANTS_BOOKING_PERIOD_COLUMN'
                                | translate,
                            content: period_template,
                            sortable: false,
                        },
                        {
                            key: 'secret_expiry',
                            priority: 1,
                            name: 'ADMIN.TENANTS_SECRET_EXPIRY' | translate,
                            content: expires_template,
                            size: '12rem',
                        },
                        {
                            key: 'actions',
                            sticky: 'end',
                            name: 'COMMON.ACTIONS' | translate,
                            hide_name: true,
                            content: actions_template,
                            sortable: false,
                            size: '8.75rem',
                        },
                    ]"
                    [sortable]="true"
                    [empty_message]="'ADMIN.TENANTS_EMPTY' | translate"
                />
            </div>
        </div>
        <ng-template #expires_template let-data="data" let-row="row">
            <!-- Tone shows how soon the secret expires; the date names it -->
            <span class="ml-4" [attr.status-pill]="expiryTone(row)">
                {{
                    !data
                        ? ('COMMON.NEVER' | translate)
                        : (data * 1000 | date: 'mediumDate') +
                          ' &ndash; ' +
                          (data * 1000 | date: 'shortTime')
                }}
            </span>
        </ng-template>
        <ng-template #period_template let-data="data">
            <div class="flex flex-col px-4 py-2" booking-period>
                @for (period of bookingPeriods(data); track period.type) {
                    <div>
                        <span class="opacity-60">{{ period.type }}:</span>
                        {{ period.length }}
                    </div>
                }
            </div>
        </ng-template>
        <ng-template #actions_template let-row="row">
            <div class="flex items-center gap-1 px-2 py-1">
                <button
                    icon
                    default
                    ripple
                    [appTooltip]="
                        'ADMIN.TENANTS_EDIT_BOOKING_LIMITS' | translate
                    "
                    [attr.aria-label]="
                        ('ADMIN.TENANTS_EDIT_BOOKING_LIMITS' | translate) +
                        ': ' +
                        row.name
                    "
                    (click)="editLimits(row)"
                >
                    <icon>app_registration</icon>
                </button>
                <button
                    icon
                    default
                    ripple
                    [appTooltip]="'ADMIN.TENANTS_EDIT' | translate"
                    [attr.aria-label]="
                        ('ADMIN.TENANTS_EDIT' | translate) + ': ' + row.name
                    "
                    (click)="editTenant(row)"
                >
                    <icon>edit</icon>
                </button>
                <button
                    icon
                    default
                    error
                    ripple
                    [appTooltip]="'ADMIN.TENANTS_REMOVE' | translate"
                    [attr.aria-label]="
                        ('ADMIN.TENANTS_REMOVE' | translate) + ': ' + row.name
                    "
                    (click)="removeTenant(row)"
                >
                    <icon>delete</icon>
                </button>
            </div>
        </ng-template>
    `,
    styles: [
        `
            :host {
                position: relative;
                height: 100%;
                width: 100%;
            }
        `,
    ],
    imports: [
        ProgressBarComponent,
        TooltipDirective,
        AdminDomainSelectComponent,
        IconComponent,
        TranslatePipe,
        SimpleTableComponent,
        DatePipe,
    ],
})
export class PlaceStaffAPIComponent implements OnInit {
    private _dialog = inject(Dialog);
    private _admin_data = inject(AdminDataService);

    /** Loading state */
    public readonly loading = signal('');
    /** List of available domains */
    /** Currently active domain */
    public readonly domain = this._admin_data.selectedDomain('staff-api');
    public readonly tenants = signal<PlaceTenant[]>([]);

    /** Status pill tone of a tenant's secret expiry. Neutral when it never expires */
    public expiryTone(
        tenant: PlaceTenant,
    ): 'success' | 'warning' | 'error' | '' {
        if (!tenant.secret_expiry) return '';
        if (isSecretExpired(tenant)) return 'error';
        return isSecretExpiring(tenant) ? 'warning' : 'success';
    }

    public bookingPeriods(periods?: Record<string, number>) {
        return Object.entries(periods || {}).map(([type, minutes]) => ({
            type,
            length: formatMinutes(minutes),
        }));
    }

    public async ngOnInit() {
        this.loading.set('Loading domains...');
        const domain = await this._admin_data.selectDefaultDomain('staff-api');
        if (!domain) {
            this.loading.set('');
            return;
        }
        await this.loadTenants();
        this.loading.set('');
    }

    public editTenant(tenant?: PlaceTenant) {
        const ref = this._dialog.open(StaffTenantModalComponent, {
            data: { tenant, domain: this.domain() },
        });
        ref.closed.subscribe((__) => this.loadTenants());
    }

    public editLimits(tenant: PlaceTenant) {
        const ref = this._dialog.open(BookingLimitsModalComponent, {
            data: { tenant, domain: this.domain() },
        });
        ref.closed.subscribe((__) => this.loadTenants());
    }

    public async removeTenant(tenant: PlaceTenant) {
        const removed = await confirmAndRun(
            this._dialog,
            {
                title: 'Remove tenant?',
                content: `Remove <strong>${escapeHtml(tenant.name)}</strong> from this domain?<br>
                <p style="text-align: left; width: 100%;">This will remove all related:</p><br>
                <ul style="list-style: disc;text-align: left;padding-left: 2rem">
                <li>bookings (such as desk bookings)</li>
                <li>event metadata (such as catering)</li>
                <li>guest information</li>
                <li>survey data</li>
                </ul>`,
                icon: { type: 'icon', content: 'delete' },
                confirm_text: 'Delete',
            },
            {
                loading: 'Removing tenant from domain...',
                action: () =>
                    tenants_v7.destroy({ id: tenant.id }).then(orThrow),
                error: (reason) =>
                    `Error removing tenant ${tenant.name}. Error: ${reason}`,
                success: 'Successfully removed tenant from domain.',
            },
        );
        if (removed) await this.loadTenants();
    }

    private async loadTenants() {
        if (!this.domain()) {
            this.tenants.set([]);
            return;
        }
        this.loading.set('Loading tenants for domain...');
        const tenants: readonly PlaceTenant[] = await tenants_v7
            .query({})
            .then(orThrow)
            .catch(reportLoadError([]));
        this.tenants.set(
            tenants.filter((t) => t.domain === this.domain()?.domain),
        );
        this.loading.set('');
    }
}
