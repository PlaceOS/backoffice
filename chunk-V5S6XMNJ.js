import {
  ReconciliationChangesComponent,
  ReconciliationStateService
} from "./chunk-GNAH7VXK.js";
import {
  ResourceNamePipe
} from "./chunk-4IWEALMV.js";
import {
  refocusIfLost
} from "./chunk-GB6SZWED.js";
import "./chunk-7N2XFDVP.js";
import "./chunk-TCQX5TOL.js";
import {
  ActivatedRoute,
  RouterLink,
  RouterModule
} from "./chunk-T3FLJUD4.js";
import "./chunk-YNFKVV43.js";
import "./chunk-LH7DXEKG.js";
import {
  TranslatePipe
} from "./chunk-CNGRJMBM.js";
import "./chunk-BLBVFKTN.js";
import "./chunk-SGELKTWT.js";
import "./chunk-WBNSBJJ6.js";
import "./chunk-RLM3T7XG.js";
import {
  IconComponent
} from "./chunk-QIIGN5M4.js";
import "./chunk-MPVATYYR.js";
import "./chunk-YKSJMJQR.js";
import "./chunk-MYWDYMDC.js";
import "./chunk-2566FKCY.js";
import {
  AsyncPipe,
  DatePipe
} from "./chunk-A5R57BAV.js";
import {
  Component,
  DestroyRef,
  Injector,
  ViewChild,
  inject,
  setClassMetadata,
  signal,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵpipeBind3,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵqueryAdvance,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuerySignal
} from "./chunk-T5QDWZ72.js";
import "./chunk-RQBZITXC.js";

// src/app/admin/reconciliation/reconciliation-receipt.component.ts
var _c0 = ["heading"];
var _c1 = () => ["/admin/reconciliation"];
var _c2 = (a0) => ["/users", a0];
function ReconciliationReceiptComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 5)(1, "icon");
    \u0275\u0275text(2, "lock");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 1, "RECONCILIATION.FORBIDDEN"), " ");
  }
}
function ReconciliationReceiptComponent_Conditional_11_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const receipt_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "RECONCILIATION.API_KEY"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(receipt_r1.api_key_id);
  }
}
function ReconciliationReceiptComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 8)(1, "div", 9);
    \u0275\u0275text(2, "ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "code");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 9);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div");
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 9);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "a", 10);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "resourceName");
    \u0275\u0275pipe(17, "async");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 9);
    \u0275\u0275text(19);
    \u0275\u0275pipe(20, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div");
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(23, ReconciliationReceiptComponent_Conditional_11_Conditional_23_Template, 5, 4);
    \u0275\u0275elementStart(24, "div", 9);
    \u0275\u0275text(25);
    \u0275\u0275pipe(26, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "code", 11);
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "section", 12);
    \u0275\u0275element(30, "app-reconciliation-changes", 13);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const receipt_r1 = ctx;
    \u0275\u0275styleProp("grid-template-columns", "8rem auto");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(receipt_r1.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 15, "RECONCILIATION.APPLIED_AT"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(10, 17, receipt_r1.created_at, "medium"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 20, "RECONCILIATION.APPLIED_BY"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(32, _c2, receipt_r1.actor_id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(17, 26, \u0275\u0275pipeBind3(16, 22, receipt_r1.actor_id, "user", null)) || receipt_r1.actor_id);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(20, 28, "RECONCILIATION.DOMAIN"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(receipt_r1.authority_id);
    \u0275\u0275advance();
    \u0275\u0275conditional(receipt_r1.api_key_id ? 23 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(26, 30, "RECONCILIATION.DIGEST"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(receipt_r1.digest);
    \u0275\u0275advance(2);
    \u0275\u0275property("data", receipt_r1.result)("applied", true);
  }
}
function ReconciliationReceiptComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 6);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, ctx), " ");
  }
}
function ReconciliationReceiptComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 7);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "RECONCILIATION.LOADING"), " ");
  }
}
var ReconciliationReceiptComponent = class _ReconciliationReceiptComponent {
  _state = inject(ReconciliationStateService);
  _route = inject(ActivatedRoute);
  _destroy = inject(DestroyRef);
  _injector = inject(Injector);
  _heading = viewChild(
    "heading",
    ...ngDevMode ? [{ debugName: "_heading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Receipt that is shown or loading */
  _id = "";
  receipt = signal(
    null,
    ...ngDevMode ? [{ debugName: "receipt" }] : (
      /* istanbul ignore next */
      []
    )
  );
  forbidden = this._state.forbidden;
  error = this._state.error;
  ngOnInit() {
    const subscription = this._route.paramMap.subscribe((params) => this.load(params.get("id") || ""));
    this._destroy.onDestroy(() => subscription.unsubscribe());
  }
  async load(id) {
    this._id = id;
    this.receipt.set(null);
    if (!id)
      return;
    const receipt = await this._state.loadReceipt(id);
    if (id !== this._id)
      return;
    this.receipt.set(receipt);
    refocusIfLost(this._injector, () => this._heading()?.nativeElement);
  }
  static \u0275fac = function ReconciliationReceiptComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ReconciliationReceiptComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ReconciliationReceiptComponent, selectors: [["admin-reconciliation-receipt"]], viewQuery: function ReconciliationReceiptComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx._heading, _c0, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance();
    }
  }, decls: 14, vars: 9, consts: [["heading", ""], [1, "flex", "h-full", "w-full", "flex-col", "gap-4", "p-4"], [1, "flex", "items-center", "gap-2"], ["icon", "", "ripple", "", 3, "routerLink"], ["tabindex", "-1", 1, "text-2xl"], [1, "bg-warning/20", "flex", "items-center", "gap-2", "rounded-sm", "p-4"], ["role", "alert", 1, "bg-error/10", "text-error", "rounded-sm", "p-3"], [1, "opacity-60"], ["data-testid", "receipt", 1, "border-base-200", "inline-grid", "gap-2", "rounded-sm", "border", "p-4", "text-sm"], [1, "font-medium"], [1, "underline", 3, "routerLink"], [1, "break-all"], [1, "border-base-200", "rounded-sm", "border", "p-4"], [3, "data", "applied"]], template: function ReconciliationReceiptComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "a", 3);
      \u0275\u0275pipe(3, "translate");
      \u0275\u0275elementStart(4, "icon");
      \u0275\u0275text(5, "arrow_back");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(6, "h2", 4, 0);
      \u0275\u0275text(8);
      \u0275\u0275pipe(9, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(10, ReconciliationReceiptComponent_Conditional_10_Template, 5, 3, "p", 5)(11, ReconciliationReceiptComponent_Conditional_11_Template, 31, 34)(12, ReconciliationReceiptComponent_Conditional_12_Template, 3, 3, "p", 6)(13, ReconciliationReceiptComponent_Conditional_13_Template, 3, 3, "p", 7);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_4_0;
      \u0275\u0275advance(2);
      \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(8, _c1));
      \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(3, 4, "RECONCILIATION.BACK"));
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 6, "RECONCILIATION.RECEIPT"), " ");
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.forbidden() ? 10 : (tmp_4_0 = ctx.receipt()) ? 11 : (tmp_4_0 = ctx.error()) ? 12 : 13, tmp_4_0);
    }
  }, dependencies: [
    IconComponent,
    ReconciliationChangesComponent,
    RouterModule,
    RouterLink,
    AsyncPipe,
    DatePipe,
    ResourceNamePipe,
    TranslatePipe
  ], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReconciliationReceiptComponent, [{
    type: Component,
    args: [{
      selector: "admin-reconciliation-receipt",
      imports: [
        AsyncPipe,
        DatePipe,
        IconComponent,
        ReconciliationChangesComponent,
        RouterModule,
        ResourceNamePipe,
        TranslatePipe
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
                <h2 #heading tabindex="-1" class="text-2xl">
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
                <section class="border-base-200 rounded-sm border p-4">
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
    `
    }]
  }], null, { _heading: [{ type: ViewChild, args: ["heading", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ReconciliationReceiptComponent, { className: "ReconciliationReceiptComponent", filePath: "src/app/admin/reconciliation/reconciliation-receipt.component.ts", lineNumber: 111 });
})();
export {
  ReconciliationReceiptComponent
};
//# debugId=1465b3c0-6bbf-5280-8ac2-45c336816dc7
//# sourceMappingURL=chunk-V5S6XMNJ.js.map
