import { AsyncPipe, DatePipe } from '@angular/common';
import {
    Component,
    DestroyRef,
    ElementRef,
    inject,
    Injector,
    OnInit,
    signal,
    viewChild,
} from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { refocusIfLost } from '../../common/focus';
import { IconComponent } from '../../ui/icon.component';
import { ResourceNamePipe } from '../../ui/pipes/resource-name.pipe';
import { TranslatePipe } from '../../ui/translate.pipe';
import { ReconciliationChangesComponent } from './reconciliation-changes.component';
import {
    type ReconciliationReceipt,
    ReconciliationStateService,
} from './reconciliation-state.service';

@Component({
    selector: 'admin-reconciliation-receipt',
    imports: [
        AsyncPipe,
        DatePipe,
        IconComponent,
        ReconciliationChangesComponent,
        RouterModule,
        ResourceNamePipe,
        TranslatePipe,
    ],
    template: `
        <div class="flex h-full w-full flex-col gap-4 p-4">
            <div class="flex items-center gap-2">
                <a
                    icon
                    ripple
                    [routerLink]="['/admin/reconciliation']"
                    [attr.aria-label]="'RECONCILIATION.BACK' | translate"
                >
                    <icon>arrow_back</icon>
                </a>
                <h2 #heading tabindex="-1" class="page-heading">
                    {{ 'RECONCILIATION.RECEIPT' | translate }}
                </h2>
            </div>
            @if (forbidden()) {
                <p class="bg-warning/20 flex items-center gap-2 rounded-sm p-4">
                    <icon>lock</icon>
                    {{ 'RECONCILIATION.FORBIDDEN' | translate }}
                </p>
            } @else if (receipt(); as receipt) {
                <section
                    data-testid="receipt"
                    class="border-base-200 inline-grid gap-2 rounded-sm border p-4 text-sm"
                    [style.gridTemplateColumns]="'8rem auto'"
                >
                    <div class="font-medium">ID</div>
                    <code>{{ receipt.id }}</code>
                    <div class="font-medium">
                        {{ 'RECONCILIATION.APPLIED_AT' | translate }}
                    </div>
                    <div>{{ receipt.created_at | date: 'medium' }}</div>
                    <div class="font-medium">
                        {{ 'RECONCILIATION.APPLIED_BY' | translate }}
                    </div>
                    <a
                        class="underline"
                        [routerLink]="['/users', receipt.actor_id]"
                        >{{
                            (receipt.actor_id
                                | resourceName: 'user' : null
                                | async) || receipt.actor_id
                        }}</a
                    >
                    <div class="font-medium">
                        {{ 'RECONCILIATION.DOMAIN' | translate }}
                    </div>
                    <div>{{ receipt.authority_id }}</div>
                    @if (receipt.api_key_id) {
                        <div class="font-medium">
                            {{ 'RECONCILIATION.API_KEY' | translate }}
                        </div>
                        <div>{{ receipt.api_key_id }}</div>
                    }
                    <div class="font-medium">
                        {{ 'RECONCILIATION.DIGEST' | translate }}
                    </div>
                    <code class="break-all">{{ receipt.digest }}</code>
                </section>
                <section class="border-divider rounded-lg border p-4">
                    <app-reconciliation-changes
                        [data]="receipt.result"
                        [applied]="true"
                    />
                </section>
            } @else if (error(); as error) {
                <p role="alert" class="bg-error/10 text-error rounded-sm p-3">
                    {{ error | translate }}
                </p>
            } @else {
                <p class="opacity-60">
                    {{ 'RECONCILIATION.LOADING' | translate }}
                </p>
            }
        </div>
    `,
})
export class ReconciliationReceiptComponent implements OnInit {
    private _state = inject(ReconciliationStateService);
    private _route = inject(ActivatedRoute);
    private _destroy = inject(DestroyRef);
    private _injector = inject(Injector);
    private readonly _heading = viewChild<ElementRef<HTMLElement>>('heading');
    /** Receipt that is shown or loading */
    private _id = '';

    public readonly receipt = signal<ReconciliationReceipt | null>(null);
    public readonly forbidden = this._state.forbidden;
    public readonly error = this._state.error;

    public ngOnInit() {
        const subscription = this._route.paramMap.subscribe((params) =>
            this.load(params.get('id') || ''),
        );
        this._destroy.onDestroy(() => subscription.unsubscribe());
    }

    public async load(id: string) {
        this._id = id;
        this.receipt.set(null);
        if (!id) return;
        const receipt = await this._state.loadReceipt(id);
        if (id !== this._id) return;
        this.receipt.set(receipt);
        // After an apply the page with the Apply button is gone
        refocusIfLost(this._injector, () => this._heading()?.nativeElement);
    }
}
