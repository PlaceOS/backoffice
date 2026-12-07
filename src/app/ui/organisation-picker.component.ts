import { Component, computed, signal } from '@angular/core';
import {
    canSelectAll,
    home_organisation,
    organisations,
    selected_organisation,
    tenancyEnforced,
} from '../common/organisation-access';
import { DialogCloseDirective } from './controls/dialog';
import { FormFieldComponent } from './controls/form-field.component';
import { DialogTitleDirective } from './dialog-title.directive';
import { IconComponent } from './icon.component';
import { TranslatePipe } from './translate.pipe';

/** Closes with the chosen organisation ID, `''` for all, or `undefined` */
@Component({
    selector: 'app-organisation-picker',
    imports: [
        DialogCloseDirective,
        DialogTitleDirective,
        FormFieldComponent,
        IconComponent,
        TranslatePipe,
    ],
    template: `
        <h2 appDialogTitle class="px-6 pt-6 pb-4 text-xl font-medium">
            {{ 'ORGANISATIONS.SWITCH' | translate }}
        </h2>
        <div class="max-h-[65vh] w-96 max-w-full overflow-auto px-6 pb-2">
            <label for="organisation-search">{{
                'ORGANISATIONS.SEARCH' | translate
            }}</label>
            <app-form-field class="w-full">
                <input
                    id="organisation-search"
                    #search_input
                    cdkFocusInitial
                    (input)="search.set(search_input.value)"
                />
            </app-form-field>
            <div class="flex flex-col gap-1" data-testid="organisations">
                @if (show_all() && !search()) {
                    <button
                        class="hover:bg-base-200 flex items-center gap-2 rounded p-3 text-left"
                        [appDialogClose]="''"
                        [attr.aria-current]="!selected_id() ? 'true' : null"
                    >
                        <icon>{{ !selected_id() ? 'check' : 'public' }}</icon>
                        {{ 'ORGANISATIONS.ALL' | translate }}
                    </button>
                }
                @for (item of list(); track item.id) {
                    <button
                        class="hover:bg-base-200 flex items-center gap-2 rounded p-3 text-left"
                        [appDialogClose]="item.id"
                        [attr.aria-current]="
                            selected_id() === item.id ? 'true' : null
                        "
                    >
                        <icon>{{
                            selected_id() === item.id
                                ? 'check'
                                : 'corporate_fare'
                        }}</icon>
                        <span class="min-w-0">
                            <span class="block truncate">{{ item.name }}</span>
                            @if (item.id === home_id()) {
                                <span class="block text-xs opacity-60">{{
                                    'ORGANISATIONS.HOME' | translate
                                }}</span>
                            }
                        </span>
                    </button>
                }
            </div>
            <!-- Stays in the page, so a screen reader announces the change -->
            <p role="status" class="opacity-60">
                @if (!list().length) {
                    <span class="block p-3">{{
                        'ORGANISATIONS.NO_MATCHES' | translate
                    }}</span>
                }
            </p>
        </div>
        <div class="flex items-center justify-between gap-2 p-2 pl-6">
            <p class="text-xs opacity-60" data-testid="tenancy-status">
                {{
                    (enforced()
                        ? 'ORGANISATIONS.ENFORCED'
                        : 'ORGANISATIONS.NOT_ENFORCED'
                    ) | translate
                }}
            </p>
            <button [appDialogClose]="undefined" class="rounded px-4 py-2">
                {{ 'COMMON.CANCEL' | translate }}
            </button>
        </div>
    `,
})
export class OrganisationPickerComponent {
    public readonly search = signal('');
    public readonly enforced = tenancyEnforced;
    public readonly show_all = canSelectAll;
    public readonly home_id = computed(() => home_organisation()?.id || '');
    public readonly selected_id = computed(
        () => selected_organisation()?.id || '',
    );
    public readonly list = computed(() => {
        const search = this.search().trim().toLowerCase();
        return organisations().filter(({ name }) =>
            name.toLowerCase().includes(search),
        );
    });
}
