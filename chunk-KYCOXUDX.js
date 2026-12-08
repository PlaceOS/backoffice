import {
  home_organisation,
  home_partner,
  reach,
  selected_organisation,
  selectionRequired,
  tenancyAvailable,
  tenancyEnforced
} from "./chunk-7N2XFDVP.js";
import {
  TranslatePipe
} from "./chunk-2R5H2H5E.js";
import {
  IconComponent
} from "./chunk-QIIGN5M4.js";
import {
  Component,
  computed,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-T5QDWZ72.js";

// src/app/admin/tenancy-status.component.ts
function TenancyStatusComponent_Conditional_0_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 5);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "TENANCY.PARTNER"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx.name);
  }
}
function TenancyStatusComponent_Conditional_0_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "icon", 7);
    \u0275\u0275text(2, "warning");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 1, "ORGANISATIONS.SELECTION_REQUIRED_DETAILS"), " ");
  }
}
function TenancyStatusComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 1)(1, "div", 2);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 3)(5, "icon");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 4);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 2);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 5);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 2);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 5);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(22, TenancyStatusComponent_Conditional_0_Conditional_22_Template, 5, 4);
    \u0275\u0275elementStart(23, "div", 2);
    \u0275\u0275text(24);
    \u0275\u0275pipe(25, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 5);
    \u0275\u0275text(27);
    \u0275\u0275pipe(28, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(29, TenancyStatusComponent_Conditional_0_Conditional_29_Template, 5, 3, "div", 6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_11_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("grid-template-columns", "10rem auto");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 17, "TENANCY.ENFORCEMENT"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275classProp("text-success", ctx_r0.enforced())("text-warning", !ctx_r0.enforced());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.enforced() ? "verified_user" : "shield");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 19, ctx_r0.enforced() ? "TENANCY.ENFORCED" : "TENANCY.NOT_ENFORCED"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 21, "TENANCY.REACH"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(15, 23, ctx_r0.reach_key()));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 25, "TENANCY.HOME_ORGANISATION"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.home()?.name || \u0275\u0275pipeBind1(21, 27, "TENANCY.NONE"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_11_0 = ctx_r0.partner()) ? 22 : -1, tmp_11_0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(25, 29, "TENANCY.SELECTED_ORGANISATION"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.selected()?.name || \u0275\u0275pipeBind1(28, 31, "ORGANISATIONS.ALL"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.selection_required() ? 29 : -1);
  }
}
var TenancyStatusComponent = class _TenancyStatusComponent {
  available = tenancyAvailable;
  enforced = tenancyEnforced;
  home = home_organisation;
  partner = home_partner;
  selected = selected_organisation;
  selection_required = selectionRequired;
  reach_key = computed(
    () => `TENANCY.REACH_${(reach()?.reach || "").toUpperCase()}`,
    ...ngDevMode ? [{ debugName: "reach_key" }] : (
      /* istanbul ignore next */
      []
    )
  );
  static \u0275fac = function TenancyStatusComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TenancyStatusComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TenancyStatusComponent, selectors: [["app-tenancy-status"]], decls: 1, vars: 1, consts: [["data-testid", "tenancy-status", 1, "border-base-200", "inline-grid", "gap-2", "rounded-sm", "border", "p-4", 3, "gridTemplateColumns"], ["data-testid", "tenancy-status", 1, "border-base-200", "inline-grid", "gap-2", "rounded-sm", "border", "p-4"], [1, "text-sm", "font-medium"], [1, "flex", "items-center", "gap-2", "text-sm"], ["data-testid", "tenancy-enforcement"], [1, "text-sm"], [1, "col-span-2", "flex", "items-center", "gap-2", "text-sm"], [1, "text-warning"]], template: function TenancyStatusComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, TenancyStatusComponent_Conditional_0_Template, 30, 33, "section", 0);
    }
    if (rf & 2) {
      \u0275\u0275conditional(ctx.available() ? 0 : -1);
    }
  }, dependencies: [IconComponent, TranslatePipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TenancyStatusComponent, [{
    type: Component,
    args: [{
      selector: "app-tenancy-status",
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
                    <div class="col-span-2 flex items-center gap-2 text-sm">
                        <icon class="text-warning">warning</icon>
                        {{
                            'ORGANISATIONS.SELECTION_REQUIRED_DETAILS'
                                | translate
                        }}
                    </div>
                }
            </section>
        }
    `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TenancyStatusComponent, { className: "TenancyStatusComponent", filePath: "src/app/admin/tenancy-status.component.ts", lineNumber: 76 });
})();

export {
  TenancyStatusComponent
};
//# debugId=73dc4cb5-c3ab-55a3-b444-90a25b66eb2d
//# sourceMappingURL=chunk-KYCOXUDX.js.map
