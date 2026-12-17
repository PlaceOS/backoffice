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
            <dl data-testid="tenancy-status" class="record-fields">
                <dt>
                    {{ 'TENANCY.ENFORCEMENT' | translate }}
                </dt>
                <dd class="flex items-center gap-2 text-sm">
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
                </dd>
                <dt>
                    {{ 'TENANCY.REACH' | translate }}
                </dt>
                <dd class="text-sm">{{ reach_key() | translate }}</dd>
                <dt>
                    {{ 'TENANCY.HOME_ORGANISATION' | translate }}
                </dt>
                <dd class="text-sm">
                    {{ home()?.name || ('TENANCY.NONE' | translate) }}
                </dd>
                @if (partner(); as partner) {
                    <dt>
                        {{ 'TENANCY.PARTNER' | translate }}
                    </dt>
                    <dd class="text-sm">{{ partner.name }}</dd>
                }
                <dt>
                    {{ 'TENANCY.SELECTED_ORGANISATION' | translate }}
                </dt>
                <dd class="text-sm">
                    {{ selected()?.name || ('ORGANISATIONS.ALL' | translate) }}
                </dd>
            </dl>
            @if (selection_required()) {
                <div class="mt-2 flex items-center gap-2 text-sm">
                    <icon class="text-warning">warning</icon>
                    {{ 'ORGANISATIONS.SELECTION_REQUIRED_DETAILS' | translate }}
                </div>
            }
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
