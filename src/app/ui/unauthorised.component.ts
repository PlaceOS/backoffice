import { Component } from '@angular/core';
import { TranslatePipe } from './translate.pipe';

@Component({
    selector: 'app-unauthorised',
    template: `
        <main
            class="bg-canvas grid h-full place-items-center overflow-auto p-4"
        >
            <section
                class="bg-surface border-divider w-full max-w-md rounded-lg border p-6 text-center"
            >
                <span status-pill="error">403</span>
                <h1 class="font-heading mt-3">
                    {{ 'COMMON.FORBIDDEN' | translate }}
                </h1>
                <p class="my-3">
                    {{ 'COMMON.INVALID_PAGE_PERMISSIONS' | translate }}
                </p>
                <p class="text-muted">
                    {{ 'COMMON.CONTACT_ADMIN' | translate }}
                </p>
            </section>
        </main>
    `,
    imports: [TranslatePipe],
})
export class UnauthorisedComponent {}
