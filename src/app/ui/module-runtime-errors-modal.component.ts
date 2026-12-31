import { DIALOG_DATA } from '@angular/cdk/dialog';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { type Module, modules } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';
import { httpError } from '../common/errors';
import { DialogCloseDirective } from './controls/dialog';
import { SpinnerComponent } from './controls/spinner.component';
import { SettingsFieldComponent } from './custom-fields/settings-field.component';
import { DialogTitleDirective } from './dialog-title.directive';
import { IconComponent } from './icon.component';
import { TranslatePipe } from './translate.pipe';

@Component({
    selector: 'module-runtime-errors-modal',
    template: `
        <header
            class="bg-surface border-divider sticky top-0 z-10 flex shrink-0 items-center justify-between gap-2 border-b px-4 py-3"
        >
            <h3
                appDialogTitle
                class="flex min-w-0 flex-wrap items-center gap-2"
            >
                <div>{{ 'MODULES.RUNTIME_ERRORS_VIEW' | translate }}</div>
                <div class="bg-inset mono rounded px-2 py-1 text-xs">
                    {{ module()?.custom_name || module()?.name }}
                </div>
            </h3>
            <button
                #close_button
                icon
                ripple
                appDialogClose
                [attr.aria-label]="'COMMON.CLOSE' | translate"
            >
                <icon>close</icon>
            </button>
        </header>
        @if (!loading()) {
            <main
                class="flex h-[calc(100dvh-6rem)] w-[80vw] flex-col space-y-2 overflow-auto p-4"
            >
                @if (failed()) {
                    <div role="alert" class="inline-alert error">
                        <div class="alert-icon"><icon>warning</icon></div>
                        <p class="alert-message">
                            {{ 'COMMON.LIST_LOAD_ERROR' | translate }}
                        </p>
                        <button
                            type="button"
                            (click)="close_button.focus(); loadData()"
                        >
                            {{ 'COMMON.RETRY' | translate }}
                        </button>
                    </div>
                } @else if (errors().length) {
                    <settings-form-field
                        class="min-h-0 flex-1"
                        [ngModel]="formatted_errors()"
                        [readonly]="true"
                        [fill]="true"
                        lang="json"
                    />
                } @else {
                    <div
                        class="text-muted flex flex-1 flex-col items-center justify-center space-y-2"
                    >
                        {{ 'MODULES.RUNTIME_ERRORS_NO' | translate }}
                    </div>
                }
            </main>
        } @else {
            <main
                class="flex h-[calc(100dvh-6rem)] w-[80vw] flex-col items-center justify-center"
            >
                <app-spinner diameter="32" />
                <div class="text-muted">
                    {{ 'MODULES.RUNTIME_ERRORS_LOADING' | translate }}
                </div>
            </main>
        }
    `,
    styles: [``],
    imports: [
        DialogCloseDirective,
        SpinnerComponent,
        DialogTitleDirective,
        TranslatePipe,
        IconComponent,
        FormsModule,
        SettingsFieldComponent,
    ],
})
export class ModuleRuntimeErrorsModalComponent {
    private _module_id = inject<string>(DIALOG_DATA);

    public readonly loading = signal(true);
    public readonly failed = signal(false);
    public readonly module = signal<Module | null>(null);
    public readonly errors = signal<readonly string[]>([]);

    public readonly formatted_errors = computed(() => {
        const errors = this.errors();
        const parsed_errors = errors.map((error) => {
            try {
                return JSON.parse(error);
            } catch {
                return error;
            }
        });
        return JSON.stringify(parsed_errors, undefined, 4);
    });

    constructor() {
        this.loadData();
    }

    public async loadData() {
        this.failed.set(false);
        this.loading.set(true);
        try {
            const module = await modules
                .show({ id: this._module_id })
                .then(orThrow);
            this.module.set(module);
            try {
                const errors = await modules
                    .showError({ id: module.id })
                    .then(orThrow);
                this.errors.set(errors);
            } catch (error) {
                // The error log endpoint returns 404 when the log is empty.
                if (httpError(error)?.status !== 404) throw error;
                this.errors.set([]);
            }
        } catch {
            this.failed.set(true);
        } finally {
            this.loading.set(false);
        }
    }
}
