import { Component, computed } from '@angular/core';
import {
    home_organisation,
    home_partner,
    reach,
    selected_organisation,
    selectionRequired,
    tenancyAvailable,
    tenancyEnforced,
} from '../common/organisation-access';
import { IconComponent } from '../ui/icon.component';
import { TranslatePipe } from '../ui/translate.pipe';

/** Whether the API keeps organisations separate, and the caller's reach */
@Component({
    selector: 'app-tenancy-status',
    imports: [IconComponent, TranslatePipe],
    template: `
        @if (available()) {
            <section
                data-testid="tenancy-status"
                class="border-base-200 inline-grid gap-2 rounded-sm border p-4"
                [style.gridTemplateColumns]="'10rem auto'"
            >
                <div class="text-sm font-medium">
                    {{ 'TENANCY.ENFORCEMENT' | translate }}
                </div>
                <div class="flex items-center gap-2 text-sm">
                    <icon
                        [class.text-success]="enforced()"
                        [class.text-warning]="!enforced()"
                        >{{ enforced() ? 'verified_user' : 'shield' }}</icon
                    >
                    <span data-testid="tenancy-enforcement">{{
                        (enforced()
                            ? 'TENANCY.ENFORCED'
                            : 'TENANCY.NOT_ENFORCED'
                        ) | translate
                    }}</span>
                </div>
                <div class="text-sm font-medium">
                    {{ 'TENANCY.REACH' | translate }}
                </div>
                <div class="text-sm">{{ reach_key() | translate }}</div>
                <div class="text-sm font-medium">
                    {{ 'TENANCY.HOME_ORGANISATION' | translate }}
                </div>
                <div class="text-sm">
                    {{ home()?.name || ('TENANCY.NONE' | translate) }}
                </div>
                @if (partner(); as partner) {
                    <div class="text-sm font-medium">
                        {{ 'TENANCY.PARTNER' | translate }}
                    </div>
                    <div class="text-sm">{{ partner.name }}</div>
                }
                <div class="text-sm font-medium">
                    {{ 'TENANCY.SELECTED_ORGANISATION' | translate }}
                </div>
                <div class="text-sm">
                    {{ selected()?.name || ('ORGANISATIONS.ALL' | translate) }}
                </div>
                @if (selection_required()) {
                    <div
                        class="text-warning col-span-2 flex items-center gap-2 text-sm"
                    >
                        <icon>warning</icon>
                        {{
                            'ORGANISATIONS.SELECTION_REQUIRED_DETAILS'
                                | translate
                        }}
                    </div>
                }
            </section>
        }
    `,
})
export class TenancyStatusComponent {
    public readonly available = tenancyAvailable;
    public readonly enforced = tenancyEnforced;
    public readonly home = home_organisation;
    public readonly partner = home_partner;
    public readonly selected = selected_organisation;
    public readonly selection_required = selectionRequired;
    public readonly reach_key = computed(
        () => `TENANCY.REACH_${(reach()?.reach || '').toUpperCase()}`,
    );
}
