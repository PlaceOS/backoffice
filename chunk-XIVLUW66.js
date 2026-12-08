import {
  TriggerStateService
} from "./chunk-EYMBUZGB.js";
import "./chunk-MV4B5O7J.js";
import "./chunk-Q37QOA54.js";
import {
  DateFromPipe
} from "./chunk-5IGG4OPE.js";
import "./chunk-S2SB26WJ.js";
import "./chunk-OQO6TASW.js";
import "./chunk-PW6PLWV5.js";
import "./chunk-EOOX537V.js";
import "./chunk-2LFYCWI6.js";
import "./chunk-NTUP2G5H.js";
import {
  SimpleTableComponent
} from "./chunk-WFDICN3M.js";
import "./chunk-BTZKDZA5.js";
import "./chunk-YOBTQSB5.js";
import "./chunk-XI4ZLZAC.js";
import "./chunk-NRO2XDNU.js";
import "./chunk-TPDHL3PI.js";
import "./chunk-VK2ICUOO.js";
import "./chunk-MDMOADGU.js";
import "./chunk-W7MHI7BI.js";
import "./chunk-2HJAZUDD.js";
import "./chunk-7JMJBIAY.js";
import "./chunk-T663CG3D.js";
import "./chunk-HDZTULXV.js";
import "./chunk-LPJP57CL.js";
import "./chunk-WKU6NAJG.js";
import "./chunk-45KSUBOM.js";
import "./chunk-Y2UOAXSI.js";
import "./chunk-3VENFHB7.js";
import "./chunk-NFYGG7JU.js";
import "./chunk-7UQESBNV.js";
import {
  ProgressBarComponent
} from "./chunk-RRL64MMP.js";
import "./chunk-M5UEXNZS.js";
import "./chunk-J7UIOKFA.js";
import "./chunk-J24VJC73.js";
import "./chunk-APPOM3BM.js";
import "./chunk-TCQX5TOL.js";
import {
  RouterLink,
  RouterModule
} from "./chunk-T3FLJUD4.js";
import "./chunk-HRDPZXMX.js";
import "./chunk-URKF6L47.js";
import "./chunk-WKC3ZP2Q.js";
import "./chunk-A6VGRDHN.js";
import "./chunk-SRTXX4K5.js";
import "./chunk-XNCZCMET.js";
import "./chunk-OTF7M54K.js";
import "./chunk-FUSOOTTD.js";
import "./chunk-L32UNL5T.js";
import "./chunk-FPML376G.js";
import "./chunk-UDLSWN6F.js";
import "./chunk-AY4XICOG.js";
import "./chunk-XTSGXPDQ.js";
import "./chunk-3NHYYNWQ.js";
import "./chunk-VVR274MA.js";
import {
  TranslatePipe
} from "./chunk-PZ5N3YI2.js";
import "./chunk-IW2GMH4L.js";
import "./chunk-SGELKTWT.js";
import "./chunk-WBNSBJJ6.js";
import "./chunk-RLM3T7XG.js";
import {
  IconComponent
} from "./chunk-QIIGN5M4.js";
import "./chunk-MPVATYYR.js";
import {
  TooltipDirective
} from "./chunk-YKSJMJQR.js";
import "./chunk-MYWDYMDC.js";
import "./chunk-2566FKCY.js";
import "./chunk-A5R57BAV.js";
import {
  Component,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction3,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-T5QDWZ72.js";
import "./chunk-RQBZITXC.js";

// src/app/triggers/trigger-instances.component.ts
var _c0 = (a0, a1) => ({ key: "state", name: a0, content: a1, size: "6.5rem", sortable: false });
var _c1 = (a0, a1) => ({ key: "name", name: a0, content: a1 });
var _c2 = (a0, a1) => ({ key: "actions", name: a0, hide_name: true, content: a1, size: "3.5rem", sortable: false });
var _c3 = (a0, a1, a2) => [a0, a1, a2];
var _c4 = (a0) => ["/zones", a0];
var _c5 = (a0) => ["/systems", a0];
function TriggerInstancesComponent_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 7);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r1 = ctx.row;
    \u0275\u0275attribute("status-pill", row_r1.enabled ? "success" : "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, row_r1.enabled ? "COMMON.ENABLED" : "COMMON.DISABLED"), " ");
  }
}
function TriggerInstancesComponent_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r2 = ctx.row;
    \u0275\u0275property("routerLink", row_r2.zone_id ? \u0275\u0275pureFunction1(3, _c4, row_r2.zone_id) : \u0275\u0275pureFunction1(5, _c5, row_r2.control_system_id))("appTooltip", row_r2.zone_id || row_r2.control_system_id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r2.name || row_r2.zone_id || row_r2.control_system_id, " ");
  }
}
function TriggerInstancesComponent_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "dateFrom");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r3 = ctx.row;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, +row_r3.created_at * 1e3), " ");
  }
}
function TriggerInstancesComponent_ng_template_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 10)(1, "button", 11);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275listener("click", function TriggerInstancesComponent_ng_template_13_Template_button_click_1_listener() {
      const row_r5 = \u0275\u0275restoreView(_r4).row;
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.deleteTrigger(row_r5));
    });
    \u0275\u0275elementStart(4, "icon");
    \u0275\u0275text(5, "delete");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const row_r5 = ctx.row;
    \u0275\u0275advance();
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(2, 2, "TRIGGERS.DELETE_INSTANCE"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(3, 4, "TRIGGERS.DELETE_INSTANCE") + ": " + (row_r5.name || row_r5.zone_id || row_r5.control_system_id));
  }
}
var TriggerInstancesComponent = class _TriggerInstancesComponent {
  _service = inject(TriggerStateService);
  /** List of systems associated with the trigger */
  instances = this._service.instances;
  loading = this._service.loading;
  /** Map of systems ids to connected status */
  connected = {};
  deleteTrigger = (s) => this._service.removeTriggerFromParent(s);
  static \u0275fac = function TriggerInstancesComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TriggerInstancesComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TriggerInstancesComponent, selectors: [["trigger-systems"]], decls: 15, vars: 27, consts: [["state_template", ""], ["name_template", ""], ["added_template", ""], ["actions_template", ""], [1, "h-full", "w-full", "overflow-auto", "p-4"], ["mode", "indeterminate", 1, "w-full"], [1, "block", "min-w-lg", "text-sm", 3, "data", "columns", "sortable", "empty_message"], [1, "ml-4"], [1, "max-w-full", "truncate", "px-4", "py-3", "font-medium", "underline", 3, "routerLink", "appTooltip"], [1, "px-4", "py-3"], [1, "mx-auto", "flex", "items-center", "gap-1", "px-2", "py-1"], ["icon", "", "default", "", "error", "", "ripple", "", 3, "click", "appTooltip"]], template: function TriggerInstancesComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 4);
      \u0275\u0275element(1, "app-progress-bar", 5)(2, "simple-table", 6);
      \u0275\u0275pipe(3, "translate");
      \u0275\u0275pipe(4, "translate");
      \u0275\u0275pipe(5, "translate");
      \u0275\u0275pipe(6, "translate");
      \u0275\u0275template(7, TriggerInstancesComponent_ng_template_7_Template, 3, 4, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(9, TriggerInstancesComponent_ng_template_9_Template, 2, 7, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(11, TriggerInstancesComponent_ng_template_11_Template, 3, 3, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(13, TriggerInstancesComponent_ng_template_13_Template, 6, 6, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      const state_template_r7 = \u0275\u0275reference(8);
      const name_template_r8 = \u0275\u0275reference(10);
      const actions_template_r9 = \u0275\u0275reference(14);
      \u0275\u0275advance();
      \u0275\u0275classProp("invisible", !ctx.loading());
      \u0275\u0275advance();
      \u0275\u0275property("data", ctx.instances)("columns", \u0275\u0275pureFunction3(23, _c3, \u0275\u0275pureFunction2(14, _c0, \u0275\u0275pipeBind1(3, 6, "TRIGGERS.FIELD_STATE"), state_template_r7), \u0275\u0275pureFunction2(17, _c1, \u0275\u0275pipeBind1(4, 8, "TRIGGERS.FIELD_INSTANCE_NAME"), name_template_r8), \u0275\u0275pureFunction2(20, _c2, \u0275\u0275pipeBind1(5, 10, "COMMON.ACTIONS"), actions_template_r9)))("sortable", true)("empty_message", \u0275\u0275pipeBind1(6, 12, "TRIGGERS.INSTANCES_EMPTY"));
    }
  }, dependencies: [
    ProgressBarComponent,
    TooltipDirective,
    IconComponent,
    SimpleTableComponent,
    RouterModule,
    RouterLink,
    TranslatePipe,
    DateFromPipe
  ], styles: ["\n[_nghost-%COMP%] {\n  height: 100%;\n  width: 100%;\n}\n/*# sourceMappingURL=trigger-instances.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TriggerInstancesComponent, [{
    type: Component,
    args: [{ selector: "trigger-systems", template: `
        <div class="h-full w-full overflow-auto p-4">
            <app-progress-bar
                mode="indeterminate"
                class="w-full"
                [class.invisible]="!loading()"
            />
            <simple-table
                class="block min-w-lg text-sm"
                [data]="instances"
                [columns]="[
                    {
                        key: 'state',
                        name: 'TRIGGERS.FIELD_STATE' | translate,
                        content: state_template,
                        size: '6.5rem',
                        sortable: false,
                    },
                    {
                        key: 'name',
                        name: 'TRIGGERS.FIELD_INSTANCE_NAME' | translate,
                        content: name_template,
                    },
                    {
                        key: 'actions',
                        name: 'COMMON.ACTIONS' | translate,
                        hide_name: true,
                        content: actions_template,
                        size: '3.5rem',
                        sortable: false,
                    },
                ]"
                [sortable]="true"
                [empty_message]="'TRIGGERS.INSTANCES_EMPTY' | translate"
            />
            <ng-template #state_template let-row="row">
                <span
                    class="ml-4"
                    [attr.status-pill]="row.enabled ? 'success' : ''"
                >
                    {{
                        (row.enabled ? 'COMMON.ENABLED' : 'COMMON.DISABLED')
                            | translate
                    }}
                </span>
            </ng-template>
            <ng-template #name_template let-row="row">
                <a
                    class="max-w-full truncate px-4 py-3 font-medium underline"
                    [routerLink]="
                        row.zone_id
                            ? ['/zones', row.zone_id]
                            : ['/systems', row.control_system_id]
                    "
                    [appTooltip]="row.zone_id || row.control_system_id"
                >
                    {{ row.name || row.zone_id || row.control_system_id }}
                </a>
            </ng-template>
            <ng-template #added_template let-row="row">
                <div class="px-4 py-3">
                    {{ +row.created_at * 1000 | dateFrom }}
                </div>
            </ng-template>
            <ng-template #actions_template let-row="row">
                <div class="mx-auto flex items-center gap-1 px-2 py-1">
                    <button
                        icon
                        default
                        error
                        ripple
                        [appTooltip]="'TRIGGERS.DELETE_INSTANCE' | translate"
                        [attr.aria-label]="
                            ('TRIGGERS.DELETE_INSTANCE' | translate) +
                            ': ' +
                            (row.name || row.zone_id || row.control_system_id)
                        "
                        (click)="deleteTrigger(row)"
                    >
                        <icon>delete</icon>
                    </button>
                </div>
            </ng-template>
        </div>
    `, imports: [
      ProgressBarComponent,
      TooltipDirective,
      IconComponent,
      TranslatePipe,
      SimpleTableComponent,
      RouterModule,
      DateFromPipe
    ], styles: ["/* angular:styles/component:css;6b3bad7fe95d5122;/home/runner/work/backoffice/backoffice/src/app/triggers/trigger-instances.component.ts */\n:host {\n  height: 100%;\n  width: 100%;\n}\n/*# sourceMappingURL=trigger-instances.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TriggerInstancesComponent, { className: "TriggerInstancesComponent", filePath: "src/app/triggers/trigger-instances.component.ts", lineNumber: 119 });
})();
export {
  TriggerInstancesComponent
};
//# debugId=ea9f9162-5550-5f95-acc7-f41741735e3b
//# sourceMappingURL=chunk-XIVLUW66.js.map
