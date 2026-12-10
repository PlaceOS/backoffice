import {
  TenancyStatusComponent
} from "./chunk-6CHZXNDS.js";
import {
  ESTATE_TYPES,
  FINDINGS_PAGE_SIZE,
  MAX_OPERATIONS,
  ReconciliationChangesComponent,
  ReconciliationStateService,
  canPlanFinding,
  operationRules,
  ownerName,
  resourceRoute,
  resourceTypeKey
} from "./chunk-67ZWWMOZ.js";
import {
  refocusIfLost
} from "./chunk-GB6SZWED.js";
import {
  openConfirmModal
} from "./chunk-WIHPRHYB.js";
import "./chunk-S4NRG6RF.js";
import "./chunk-PSR4VOPT.js";
import {
  ProgressBarComponent
} from "./chunk-RBDH5MHE.js";
import {
  organisations
} from "./chunk-7N2XFDVP.js";
import "./chunk-TCQX5TOL.js";
import {
  Router,
  RouterLink,
  RouterModule
} from "./chunk-T3FLJUD4.js";
import "./chunk-PFBYCF3F.js";
import "./chunk-YNFKVV43.js";
import "./chunk-LH7DXEKG.js";
import "./chunk-OTF7M54K.js";
import {
  SelectComponent
} from "./chunk-L32UNL5T.js";
import {
  OptionComponent
} from "./chunk-FPML376G.js";
import {
  FormFieldComponent
} from "./chunk-UDLSWN6F.js";
import "./chunk-AY4XICOG.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-XTSGXPDQ.js";
import "./chunk-3NHYYNWQ.js";
import {
  Dialog
} from "./chunk-VVR274MA.js";
import {
  TranslatePipe
} from "./chunk-CNGRJMBM.js";
import {
  i18n
} from "./chunk-BLBVFKTN.js";
import {
  brokers_exports,
  domains_exports,
  edges_exports,
  modules_exports,
  systems_exports,
  triggers_exports,
  zones_exports
} from "./chunk-SGELKTWT.js";
import {
  orThrow
} from "./chunk-WBNSBJJ6.js";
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
import {
  AsyncPipe
} from "./chunk-A5R57BAV.js";
import {
  Component,
  Injector,
  Pipe,
  ViewChild,
  computed,
  inject,
  setClassMetadata,
  signal,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵdefinePipe,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵpipeBind3,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵqueryAdvance,
  ɵɵreadContextLet,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstoreLet,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuerySignal
} from "./chunk-T5QDWZ72.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// src/app/admin/reconciliation/resource-name.pipe.ts
var MAX_NAMES = 1e3;
var NAMES = /* @__PURE__ */ new Map();
var NO_NAME = Promise.resolve("");
function fetchName(id, type, organisation_id) {
  const scope = { organisation_id };
  switch (type) {
    case "authority":
      return domains_exports.show(__spreadValues({ id }, scope)).then(orThrow).then((item) => item.name || "");
    case "zone":
      return zones_exports.show(__spreadValues({ id }, scope)).then(orThrow).then((item) => item.name || "");
    case "sys":
      return systems_exports.show(__spreadValues({ sys_id: id }, scope)).then(orThrow).then((item) => item.name || "");
    case "mod":
      return modules_exports.show(__spreadValues({ id }, scope)).then(orThrow).then((item) => item.custom_name || item.name || "");
    case "trigger":
      return triggers_exports.show(__spreadValues({ id }, scope)).then(orThrow).then((item) => item.name || "");
    case "edge":
      return edges_exports.show(__spreadValues({ id }, scope)).then(orThrow).then((item) => item.name || "");
    case "broker":
      return brokers_exports.show(__spreadValues({ id }, scope)).then(orThrow).then((item) => item.name || "");
    default:
      return Promise.resolve("");
  }
}
var ResourceNamePipe = class _ResourceNamePipe {
  transform(id, type, organisation_id) {
    if (!id || !type)
      return NO_NAME;
    const key = `${type}|${id}|${organisation_id}`;
    let name = NAMES.get(key);
    if (!name) {
      name = fetchName(id, type, organisation_id).catch(() => {
        NAMES.delete(key);
        return "";
      });
      if (NAMES.size >= MAX_NAMES) {
        NAMES.delete(NAMES.keys().next().value);
      }
      NAMES.set(key, name);
    }
    return name;
  }
  static \u0275fac = function ResourceNamePipe_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ResourceNamePipe)();
  };
  static \u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "resourceName", type: _ResourceNamePipe, pure: true });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ResourceNamePipe, [{
    type: Pipe,
    args: [{
      name: "resourceName"
    }]
  }], null, null);
})();

// src/app/admin/reconciliation/reconciliation.component.ts
var _c0 = ["preview_heading"];
var _c1 = (a0) => ({ count: a0 });
var _c2 = (a0, a1) => ({ page: a0, pages: a1 });
var _c3 = (a0, a1) => ({ count: a0, max: a1 });
var _c4 = (a0) => ["/admin/reconciliation", a0];
function _forTrack0($index, $item) {
  return this.key($item);
}
var _forTrack1 = ($index, $item) => $item.id;
function ReconciliationComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 8)(1, "icon");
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
function ReconciliationComponent_Conditional_15_For_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 14);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const type_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("value", type_r3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 2, ctx_r1.type_key(type_r3)));
  }
}
function ReconciliationComponent_Conditional_15_For_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 14);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const reason_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("value", reason_r4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 2, ctx_r1.reason_key(reason_r4)));
  }
}
function ReconciliationComponent_Conditional_15_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 20)(1, "icon");
    \u0275\u0275text(2, "error");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(4, 1, ctx), " ");
  }
}
function ReconciliationComponent_Conditional_15_Conditional_33_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275textInterpolate1(" (", \u0275\u0275pipeBind1(1, 1, ctx_r1.reason_key(ctx)), ") ");
  }
}
function ReconciliationComponent_Conditional_15_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275conditionalCreate(2, ReconciliationComponent_Conditional_15_Conditional_33_Conditional_2_Template, 2, 3);
  }
  if (rf & 2) {
    let tmp_5_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind3(1, 2, "RECONCILIATION.FINDINGS_SHOWN", \u0275\u0275pureFunction1(6, _c1, ctx_r1.findings().length), ctx_r1.findings().length), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_5_0 = ctx_r1.filters().reason) ? 2 : -1, tmp_5_0);
  }
}
function ReconciliationComponent_Conditional_15_For_56_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 60);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const name_r8 = \u0275\u0275readContextLet(0);
    \u0275\u0275property("routerLink", ctx);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(name_r8);
  }
}
function ReconciliationComponent_Conditional_15_For_56_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const name_r8 = \u0275\u0275readContextLet(0);
    \u0275\u0275textInterpolate1(" ", name_r8, " ");
  }
}
function ReconciliationComponent_Conditional_15_For_56_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 62);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "RECONCILIATION.DOMAIN_UNOWNED"));
  }
}
function ReconciliationComponent_Conditional_15_For_56_Conditional_21_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 60);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const related_name_r9 = \u0275\u0275readContextLet(3);
    \u0275\u0275property("routerLink", ctx);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(related_name_r9);
  }
}
function ReconciliationComponent_Conditional_15_For_56_Conditional_21_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const related_name_r9 = \u0275\u0275readContextLet(3);
    \u0275\u0275textInterpolate1(" ", related_name_r9, " ");
  }
}
function ReconciliationComponent_Conditional_15_For_56_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 62);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, ReconciliationComponent_Conditional_15_For_56_Conditional_21_Conditional_4_Template, 2, 2, "a", 60)(5, ReconciliationComponent_Conditional_15_For_56_Conditional_21_Conditional_5_Template, 1, 1);
  }
  if (rf & 2) {
    let tmp_17_0;
    const item_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(2, 3, ctx_r1.type_key(item_r7.related_type)), " \xB7 ", ctx_r1.owner(item_r7.related_organisation_id) || \u0275\u0275pipeBind1(3, 5, "RECONCILIATION.NO_OWNER"));
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_17_0 = ctx_r1.route(item_r7.related_type, item_r7.related_id)) ? 4 : 5, tmp_17_0);
  }
}
function ReconciliationComponent_Conditional_15_For_56_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275pipe(1, "resourceName");
    \u0275\u0275pipe(2, "async");
    \u0275\u0275declareLet(3);
    \u0275\u0275pipe(4, "resourceName");
    \u0275\u0275pipe(5, "async");
    \u0275\u0275elementStart(6, "tr", 30)(7, "td", 58)(8, "input", 27);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275listener("change", function ReconciliationComponent_Conditional_15_For_56_Template_input_change_8_listener() {
      const item_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggle(item_r7));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "td", 59);
    \u0275\u0275conditionalCreate(11, ReconciliationComponent_Conditional_15_For_56_Conditional_11_Template, 2, 2, "a", 60)(12, ReconciliationComponent_Conditional_15_For_56_Conditional_12_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td", 61);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "translate");
    \u0275\u0275conditionalCreate(16, ReconciliationComponent_Conditional_15_For_56_Conditional_16_Template, 3, 3, "span", 62);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "td", 61);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "td", 59);
    \u0275\u0275conditionalCreate(21, ReconciliationComponent_Conditional_15_For_56_Conditional_21_Template, 6, 7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_18_0;
    const item_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    const name_r10 = \u0275\u0275storeLet(\u0275\u0275pipeBind1(2, 12, \u0275\u0275pipeBind3(1, 8, item_r7.resource_id, item_r7.resource_type, item_r7.organisation_id)) || item_r7.resource_id);
    \u0275\u0275advance(3);
    const related_name_r11 = \u0275\u0275storeLet(\u0275\u0275pipeBind1(5, 19, \u0275\u0275pipeBind3(4, 15, item_r7.related_id, item_r7.related_type, item_r7.related_organisation_id)) || item_r7.related_id);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", !ctx_r1.can_plan(item_r7))("checked", ctx_r1.selected().has(ctx_r1.key(item_r7)));
    \u0275\u0275attribute("aria-label", name_r10 + ", " + \u0275\u0275pipeBind1(9, 22, ctx_r1.reason_key(item_r7.reason)) + (related_name_r11 ? ", " + related_name_r11 : ""));
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_18_0 = ctx_r1.route(item_r7.resource_type, item_r7.resource_id)) ? 11 : 12, tmp_18_0);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(15, 24, ctx_r1.reason_key(item_r7.reason)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r1.can_plan(item_r7) ? 16 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.owner(item_r7.organisation_id) || \u0275\u0275pipeBind1(19, 26, "RECONCILIATION.NO_OWNER"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(item_r7.related_id ? 21 : -1);
  }
}
function ReconciliationComponent_Conditional_15_ForEmpty_57_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 63);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, ctx_r1.findings_loading() ? "RECONCILIATION.LOADING" : ctx_r1.filters().reason ? "RECONCILIATION.NO_REASON_ON_PAGE" : "RECONCILIATION.NO_FINDINGS"), " ");
  }
}
function ReconciliationComponent_Conditional_15_ForEmpty_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, ReconciliationComponent_Conditional_15_ForEmpty_57_Conditional_0_Template, 4, 3, "tr");
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(!ctx_r1.findings_error() ? 0 : -1);
  }
}
function ReconciliationComponent_Conditional_15_For_75_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const org_r12 = ctx.$implicit;
    \u0275\u0275property("value", org_r12.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(org_r12.name);
  }
}
function ReconciliationComponent_Conditional_15_Conditional_83_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 64);
    \u0275\u0275listener("click", function ReconciliationComponent_Conditional_15_Conditional_83_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.state.clearPlan());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.plan_locked());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "RECONCILIATION.CLEAR_PLAN"), " ");
  }
}
function ReconciliationComponent_Conditional_15_For_86_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    const op_r15 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate2(" \xB7 ", \u0275\u0275pipeBind1(1, 2, ctx_r1.type_key(op_r15.resource_type)), " (", op_r15.resource_ids?.length || 0, ") ");
  }
}
function ReconciliationComponent_Conditional_15_For_86_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const op_r15 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.owner(op_r15.source_organisation_id), " \u2192 ");
  }
}
function ReconciliationComponent_Conditional_15_For_86_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const op_r15 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" \xB7 ", op_r15.resource_ids.join(", "), " ");
  }
}
function ReconciliationComponent_Conditional_15_For_86_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 68);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, ctx), " ");
  }
}
function ReconciliationComponent_Conditional_15_For_86_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 40)(1, "div", 65)(2, "div", 66);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275conditionalCreate(5, ReconciliationComponent_Conditional_15_For_86_Conditional_5_Template, 2, 4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 67);
    \u0275\u0275conditionalCreate(7, ReconciliationComponent_Conditional_15_For_86_Conditional_7_Template, 1, 1);
    \u0275\u0275text(8);
    \u0275\u0275conditionalCreate(9, ReconciliationComponent_Conditional_15_For_86_Conditional_9_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(10, ReconciliationComponent_Conditional_15_For_86_Conditional_10_Template, 3, 3, "div", 68);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "button", 33);
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275listener("click", function ReconciliationComponent_Conditional_15_For_86_Template_button_click_11_listener() {
      const $index_r16 = \u0275\u0275restoreView(_r14).$index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.state.removeOperation($index_r16));
    });
    \u0275\u0275elementStart(13, "icon");
    \u0275\u0275text(14, "delete");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_18_0;
    const op_r15 = ctx.$implicit;
    const $index_r16 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 8, ctx_r1.kind_key(op_r15.kind)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(op_r15.resource_type ? 5 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(op_r15.source_organisation_id ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.owner(op_r15.target_organisation_id), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(op_r15.resource_ids?.length ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_18_0 = ctx_r1.plan_problems()[$index_r16]) ? 10 : -1, tmp_18_0);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.plan_locked());
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(12, 10, "RECONCILIATION.REMOVE_OPERATION"));
  }
}
function ReconciliationComponent_Conditional_15_ForEmpty_87_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 41);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "RECONCILIATION.PLAN_EMPTY"), " ");
  }
}
function ReconciliationComponent_Conditional_15_For_99_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 14);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const kind_r17 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("value", kind_r17);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 2, ctx_r1.kind_key(kind_r17)));
  }
}
function ReconciliationComponent_Conditional_15_Conditional_100_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 14);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const type_r19 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("value", type_r19);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 2, ctx_r1.type_key(type_r19)));
  }
}
function ReconciliationComponent_Conditional_15_Conditional_100_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-form-field", 69)(1, "app-select", 70);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function ReconciliationComponent_Conditional_15_Conditional_100_Template_app_select_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.form_type, $event) || (ctx_r1.form_type = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275repeaterCreate(3, ReconciliationComponent_Conditional_15_Conditional_100_For_4_Template, 3, 4, "app-option", 14, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "app-form-field", 53)(6, "input", 71);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function ReconciliationComponent_Conditional_15_Conditional_100_Template_input_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.form_ids, $event) || (ctx_r1.form_ids = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form_type);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(2, 5, "RECONCILIATION.RESOURCE"));
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.form_rules().types);
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(7, 7, "RECONCILIATION.RESOURCE_IDS"));
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form_ids);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(8, 9, "RECONCILIATION.RESOURCE_IDS"));
    \u0275\u0275control();
  }
}
function ReconciliationComponent_Conditional_15_Conditional_101_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const org_r21 = ctx.$implicit;
    \u0275\u0275property("value", org_r21.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(org_r21.name);
  }
}
function ReconciliationComponent_Conditional_15_Conditional_101_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-form-field", 18)(1, "app-select", 72);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function ReconciliationComponent_Conditional_15_Conditional_101_Template_app_select_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r20);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.form_source, $event) || (ctx_r1.form_source = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275repeaterCreate(3, ReconciliationComponent_Conditional_15_Conditional_101_For_4_Template, 2, 2, "app-option", 14, _forTrack1);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form_source);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(2, 2, "RECONCILIATION.SOURCE"));
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.organisation_list());
  }
}
function ReconciliationComponent_Conditional_15_For_106_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const org_r22 = ctx.$implicit;
    \u0275\u0275property("value", org_r22.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(org_r22.name);
  }
}
function ReconciliationComponent_Conditional_15_Conditional_114_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 50)(1, "h3", 73, 2);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 74);
    \u0275\u0275element(6, "app-reconciliation-changes", 75);
    \u0275\u0275elementStart(7, "p", 76);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementStart(10, "code");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 77)(13, "button", 78);
    \u0275\u0275listener("click", function ReconciliationComponent_Conditional_15_Conditional_114_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r23);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.apply());
    });
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "translate");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const preview_r24 = ctx;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 6, "RECONCILIATION.PREVIEW_TITLE"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("data", preview_r24);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 8, "RECONCILIATION.DIGEST"), ": ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(preview_r24.digest);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r1.can_apply());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(15, 10, ctx_r1.loading() === "apply" ? "RECONCILIATION.APPLYING" : "RECONCILIATION.APPLY"), " ");
  }
}
function ReconciliationComponent_Conditional_15_Conditional_115_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 51)(1, "icon");
    \u0275\u0275text(2, "error");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(4, 1, ctx), " ");
  }
}
function ReconciliationComponent_Conditional_15_For_134_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "a", 60);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const id_r26 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(2, _c4, id_r26));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(id_r26);
  }
}
function ReconciliationComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 9)(1, "h3", 10);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 11)(5, "app-form-field", 12)(6, "app-select", 13);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275listener("ngModelChange", function ReconciliationComponent_Conditional_15_Template_app_select_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.state.setFilters({ resource_type: $event }));
    });
    \u0275\u0275elementStart(8, "app-option", 14);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(11, ReconciliationComponent_Conditional_15_For_12_Template, 3, 4, "app-option", 14, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 15)(14, "span", 16);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "app-form-field", 12)(18, "app-select", 17);
    \u0275\u0275pipe(19, "translate");
    \u0275\u0275pipe(20, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275listener("ngModelChange", function ReconciliationComponent_Conditional_15_Template_app_select_ngModelChange_18_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.state.setFilters({ reason: $event }));
    });
    \u0275\u0275elementStart(21, "app-option", 14);
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(24, ReconciliationComponent_Conditional_15_For_25_Template, 3, 4, "app-option", 14, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(26, "app-form-field", 18)(27, "input", 19, 0);
    \u0275\u0275pipe(29, "translate");
    \u0275\u0275pipe(30, "translate");
    \u0275\u0275listener("keyup.enter", function ReconciliationComponent_Conditional_15_Template_input_keyup_enter_27_listener() {
      \u0275\u0275restoreView(_r1);
      const id_input_r5 = \u0275\u0275reference(28);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.state.setFilters({ resource_id: id_input_r5.value }));
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(31, ReconciliationComponent_Conditional_15_Conditional_31_Template, 5, 3, "p", 20);
    \u0275\u0275elementStart(32, "p", 21);
    \u0275\u0275conditionalCreate(33, ReconciliationComponent_Conditional_15_Conditional_33_Template, 3, 8);
    \u0275\u0275elementEnd();
    \u0275\u0275element(34, "app-progress-bar", 22);
    \u0275\u0275elementStart(35, "div", 23)(36, "table", 24)(37, "thead", 25)(38, "tr")(39, "th", 26)(40, "input", 27);
    \u0275\u0275pipe(41, "translate");
    \u0275\u0275listener("change", function ReconciliationComponent_Conditional_15_Template_input_change_40_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleAll());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "th", 28);
    \u0275\u0275text(43);
    \u0275\u0275pipe(44, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "th", 28);
    \u0275\u0275text(46);
    \u0275\u0275pipe(47, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "th", 28);
    \u0275\u0275text(49);
    \u0275\u0275pipe(50, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "th", 28);
    \u0275\u0275text(52);
    \u0275\u0275pipe(53, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(54, "tbody", 29);
    \u0275\u0275repeaterCreate(55, ReconciliationComponent_Conditional_15_For_56_Template, 22, 28, "tr", 30, _forTrack0, true, ReconciliationComponent_Conditional_15_ForEmpty_57_Template, 1, 1);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(58, "div", 31)(59, "div", 32)(60, "button", 33);
    \u0275\u0275pipe(61, "translate");
    \u0275\u0275listener("click", function ReconciliationComponent_Conditional_15_Template_button_click_60_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.state.loadFindings(ctx_r1.page() - 1));
    });
    \u0275\u0275elementStart(62, "icon");
    \u0275\u0275text(63, "chevron_left");
    \u0275\u0275elementEnd()();
    \u0275\u0275text(64);
    \u0275\u0275pipe(65, "translate");
    \u0275\u0275elementStart(66, "button", 33);
    \u0275\u0275pipe(67, "translate");
    \u0275\u0275listener("click", function ReconciliationComponent_Conditional_15_Template_button_click_66_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.state.loadFindings(ctx_r1.page() + 1));
    });
    \u0275\u0275elementStart(68, "icon");
    \u0275\u0275text(69, "chevron_right");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(70, "div", 34)(71, "app-form-field", 18)(72, "app-select", 35);
    \u0275\u0275pipe(73, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function ReconciliationComponent_Conditional_15_Template_app_select_ngModelChange_72_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.finding_target, $event) || (ctx_r1.finding_target = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275repeaterCreate(74, ReconciliationComponent_Conditional_15_For_75_Template, 2, 2, "app-option", 14, _forTrack1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(76, "button", 36);
    \u0275\u0275listener("click", function ReconciliationComponent_Conditional_15_Template_button_click_76_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.planSelected());
    });
    \u0275\u0275text(77);
    \u0275\u0275pipe(78, "translate");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(79, "section", 9)(80, "h3", 37);
    \u0275\u0275text(81);
    \u0275\u0275pipe(82, "translate");
    \u0275\u0275conditionalCreate(83, ReconciliationComponent_Conditional_15_Conditional_83_Template, 3, 4, "button", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(84, "ul", 39);
    \u0275\u0275repeaterCreate(85, ReconciliationComponent_Conditional_15_For_86_Template, 15, 12, "li", 40, \u0275\u0275repeaterTrackByIndex, false, ReconciliationComponent_Conditional_15_ForEmpty_87_Template, 3, 3, "li", 41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(88, "details", 42)(89, "summary", 43)(90, "icon", 44);
    \u0275\u0275text(91, "chevron_right");
    \u0275\u0275elementEnd();
    \u0275\u0275text(92);
    \u0275\u0275pipe(93, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(94, "div", 11)(95, "app-form-field", 12)(96, "app-select", 45);
    \u0275\u0275pipe(97, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275listener("ngModelChange", function ReconciliationComponent_Conditional_15_Template_app_select_ngModelChange_96_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setKind($event));
    });
    \u0275\u0275repeaterCreate(98, ReconciliationComponent_Conditional_15_For_99_Template, 3, 4, "app-option", 14, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(100, ReconciliationComponent_Conditional_15_Conditional_100_Template, 9, 11);
    \u0275\u0275conditionalCreate(101, ReconciliationComponent_Conditional_15_Conditional_101_Template, 5, 4, "app-form-field", 18);
    \u0275\u0275elementStart(102, "app-form-field", 18)(103, "app-select", 46);
    \u0275\u0275pipe(104, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function ReconciliationComponent_Conditional_15_Template_app_select_ngModelChange_103_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form_target, $event) || (ctx_r1.form_target = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275repeaterCreate(105, ReconciliationComponent_Conditional_15_For_106_Template, 2, 2, "app-option", 14, _forTrack1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(107, "button", 47);
    \u0275\u0275listener("click", function ReconciliationComponent_Conditional_15_Template_button_click_107_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.addOperation());
    });
    \u0275\u0275text(108);
    \u0275\u0275pipe(109, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(110, "div", 48)(111, "button", 49);
    \u0275\u0275listener("click", function ReconciliationComponent_Conditional_15_Template_button_click_111_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.runPreview());
    });
    \u0275\u0275text(112);
    \u0275\u0275pipe(113, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(114, ReconciliationComponent_Conditional_15_Conditional_114_Template, 16, 12, "section", 50);
    \u0275\u0275conditionalCreate(115, ReconciliationComponent_Conditional_15_Conditional_115_Template, 5, 3, "p", 51);
    \u0275\u0275elementStart(116, "section", 9)(117, "h3", 52);
    \u0275\u0275text(118);
    \u0275\u0275pipe(119, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(120, "div", 11)(121, "app-form-field", 53)(122, "input", 54, 1);
    \u0275\u0275pipe(124, "translate");
    \u0275\u0275pipe(125, "translate");
    \u0275\u0275listener("keyup.enter", function ReconciliationComponent_Conditional_15_Template_input_keyup_enter_122_listener() {
      \u0275\u0275restoreView(_r1);
      const receipt_input_r25 = \u0275\u0275reference(123);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openReceipt(receipt_input_r25.value));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(126, "button", 55);
    \u0275\u0275listener("click", function ReconciliationComponent_Conditional_15_Template_button_click_126_listener() {
      \u0275\u0275restoreView(_r1);
      const receipt_input_r25 = \u0275\u0275reference(123);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openReceipt(receipt_input_r25.value));
    });
    \u0275\u0275text(127);
    \u0275\u0275pipe(128, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(129, "p", 56);
    \u0275\u0275text(130);
    \u0275\u0275pipe(131, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(132, "ul", 57);
    \u0275\u0275repeaterCreate(133, ReconciliationComponent_Conditional_15_For_134_Template, 3, 4, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_21_0;
    let tmp_61_0;
    let tmp_62_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 56, "RECONCILIATION.FINDINGS", \u0275\u0275pureFunction1(120, _c1, ctx_r1.total())), " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngModel", ctx_r1.filters().resource_type)("placeholder", \u0275\u0275pipeBind1(7, 59, "RECONCILIATION.ALL_TYPES"));
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275property("value", "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 61, "RECONCILIATION.ALL_TYPES"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.all_types);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 63, "RECONCILIATION.REASON_ON_PAGE"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", ctx_r1.filters().reason)("placeholder", \u0275\u0275pipeBind1(19, 65, "RECONCILIATION.ALL_REASONS"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(20, 67, "RECONCILIATION.REASON_ON_PAGE"));
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275property("value", "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(23, 69, "RECONCILIATION.ALL_REASONS"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.reasons);
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(29, 71, "RECONCILIATION.RESOURCE_ID"))("value", ctx_r1.filters().resource_id);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(30, 73, "RECONCILIATION.RESOURCE_ID"));
    \u0275\u0275advance(4);
    \u0275\u0275conditional((tmp_21_0 = ctx_r1.findings_error()) ? 31 : -1, tmp_21_0);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r1.findings_loading() && !ctx_r1.findings_error() ? 33 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("invisible", !ctx_r1.findings_loading());
    \u0275\u0275advance(6);
    \u0275\u0275property("disabled", !ctx_r1.plannable().length)("checked", ctx_r1.all_selected());
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(41, 75, "RECONCILIATION.SELECT_ALL"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(44, 77, "RECONCILIATION.RESOURCE"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(47, 79, "RECONCILIATION.REASON"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(50, 81, "RECONCILIATION.OWNER"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(53, 83, "RECONCILIATION.RELATED"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.findings());
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r1.page() === 0 || ctx_r1.findings_loading());
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(61, 85, "RECONCILIATION.PREVIOUS_PAGE"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(65, 87, "RECONCILIATION.PAGE", \u0275\u0275pureFunction2(122, _c2, ctx_r1.page() + 1, ctx_r1.page_count())), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.page() + 1 >= ctx_r1.page_count() || ctx_r1.findings_loading());
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(67, 90, "RECONCILIATION.NEXT_PAGE"));
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.finding_target);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(73, 92, "RECONCILIATION.TARGET"));
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.organisation_list());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r1.visible_selection().length || !ctx_r1.finding_target || ctx_r1.plan_locked());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(78, 94, "RECONCILIATION.PLAN_SELECTED", \u0275\u0275pureFunction1(125, _c1, ctx_r1.visible_selection().length)), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(82, 97, "RECONCILIATION.PLAN", \u0275\u0275pureFunction2(127, _c3, ctx_r1.operations().length, ctx_r1.max_operations)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.operations().length ? 83 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.operations());
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(93, 100, "RECONCILIATION.ADD_OPERATION"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngModel", ctx_r1.form_kind());
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(97, 102, "RECONCILIATION.KIND"));
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.kinds);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.form_rules().needs_ids ? 100 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.form_rules().needs_source ? 101 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form_target);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(104, 104, "RECONCILIATION.TARGET"));
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.organisation_list());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.plan_locked());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(109, 106, "RECONCILIATION.ADD"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", !ctx_r1.can_preview());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(113, 108, ctx_r1.loading() === "preview" ? "RECONCILIATION.PREVIEWING" : "RECONCILIATION.PREVIEW"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_61_0 = ctx_r1.preview()) ? 114 : -1, tmp_61_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_62_0 = ctx_r1.error()) ? 115 : -1, tmp_62_0);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(119, 110, "RECONCILIATION.RECEIPTS"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(124, 112, "RECONCILIATION.RECEIPT_ID"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(125, 114, "RECONCILIATION.RECEIPT_ID"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(128, 116, "RECONCILIATION.OPEN_RECEIPT"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(131, 118, "RECONCILIATION.RECEIPTS_LOCAL"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.recent_receipts());
  }
}
var REASONS = [
  "unknown_owner",
  "missing_reference",
  "unknown_reference",
  "ownership_mismatch",
  "shared_reference",
  "duplicate_domain",
  "quarantined_domain"
];
var KINDS = [
  "claim",
  "reassign",
  "move_zone_tree",
  "move_domain",
  "merge_organisations"
];
function findingKey(item) {
  return `${item.resource_type}|${item.resource_id}|${item.reason}|${item.related_type}|${item.related_id}`;
}
var ReconciliationComponent = class _ReconciliationComponent {
  _dialog = inject(Dialog);
  _router = inject(Router);
  _injector = inject(Injector);
  _preview_heading = viewChild(
    "preview_heading",
    ...ngDevMode ? [{ debugName: "_preview_heading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  state = inject(ReconciliationStateService);
  findings = this.state.findings;
  total = this.state.total;
  page = this.state.page;
  page_count = this.state.page_count;
  filters = this.state.filters;
  operations = this.state.operations;
  plan_problems = this.state.plan_problems;
  preview = this.state.preview;
  loading = this.state.loading;
  findings_loading = this.state.findings_loading;
  plan_locked = this.state.plan_locked;
  forbidden = this.state.forbidden;
  error = this.state.error;
  findings_error = this.state.findings_error;
  can_preview = this.state.can_preview;
  can_apply = this.state.can_apply;
  recent_receipts = this.state.recent_receipts;
  organisation_list = organisations;
  all_types = [
    "authority",
    ...ESTATE_TYPES
  ];
  reasons = REASONS;
  kinds = KINDS;
  max_operations = MAX_OPERATIONS;
  page_size = FINDINGS_PAGE_SIZE;
  selected = signal(
    /* @__PURE__ */ new Set(),
    ...ngDevMode ? [{ debugName: "selected" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Findings that show and that a plan can repair */
  plannable = computed(
    () => this.findings().filter(canPlanFinding),
    ...ngDevMode ? [{ debugName: "plannable" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Selected findings that show. Paging and the reason filter hide others */
  visible_selection = computed(
    () => this.plannable().filter((item) => this.selected().has(findingKey(item))),
    ...ngDevMode ? [{ debugName: "visible_selection" }] : (
      /* istanbul ignore next */
      []
    )
  );
  all_selected = computed(
    () => this.plannable().length > 0 && this.visible_selection().length === this.plannable().length,
    ...ngDevMode ? [{ debugName: "all_selected" }] : (
      /* istanbul ignore next */
      []
    )
  );
  finding_target = "";
  form_kind = signal(
    "claim",
    ...ngDevMode ? [{ debugName: "form_kind" }] : (
      /* istanbul ignore next */
      []
    )
  );
  form_rules = computed(
    () => operationRules(this.form_kind()),
    ...ngDevMode ? [{ debugName: "form_rules" }] : (
      /* istanbul ignore next */
      []
    )
  );
  form_type = "zone";
  form_ids = "";
  form_source = "";
  form_target = "";
  key = findingKey;
  can_plan = canPlanFinding;
  owner = ownerName;
  route = resourceRoute;
  type_key = resourceTypeKey;
  reason_key(reason) {
    return `RECONCILIATION.REASON_${reason.toUpperCase()}`;
  }
  kind_key(kind) {
    return `RECONCILIATION.KIND_${kind.toUpperCase()}`;
  }
  ngOnInit() {
    this.state.loadFindings(0);
  }
  toggle(item) {
    const key = findingKey(item);
    this.selected.update((set) => {
      const next = new Set(set);
      if (next.has(key))
        next.delete(key);
      else
        next.add(key);
      return next;
    });
  }
  /** Select or clear the findings that show. Selections on other pages stay */
  toggleAll() {
    const all = this.all_selected();
    const keys = this.plannable().map(findingKey);
    this.selected.update((set) => {
      const next = new Set(set);
      for (const key of keys) {
        if (all)
          next.delete(key);
        else
          next.add(key);
      }
      return next;
    });
  }
  /** Add the selected findings that show, and keep the other selections */
  planSelected() {
    const chosen = this.visible_selection();
    if (this.state.planFindings(chosen, this.finding_target)) {
      const added = new Set(chosen.map(findingKey));
      this.selected.update((set) => new Set([...set].filter((key) => !added.has(key))));
    }
  }
  /** Preview the plan. The disabled Preview button loses focus, so move it to the result */
  async runPreview() {
    if (await this.state.runPreview()) {
      refocusIfLost(this._injector, () => this._preview_heading()?.nativeElement);
    }
  }
  setKind(kind) {
    this.form_kind.set(kind);
    const types = operationRules(kind).types;
    if (!types.some((type) => type === this.form_type)) {
      this.form_type = types[0] || "";
    }
  }
  addOperation() {
    const rules = this.form_rules();
    const ids = this.form_ids.split(/[\s,]+/).map((id) => id.trim()).filter((id) => id);
    const added = this.state.addOperations([
      __spreadProps(__spreadValues(__spreadValues({
        kind: this.form_kind(),
        // A merge has no resources, but the API needs the list
        resource_ids: rules.needs_ids ? [...new Set(ids)] : []
      }, rules.needs_ids && this.form_type ? { resource_type: this.form_type } : {}), rules.needs_source && this.form_source ? { source_organisation_id: this.form_source } : {}), {
        target_organisation_id: this.form_target
      })
    ]);
    if (added)
      this.form_ids = "";
  }
  async apply() {
    const preview = this.preview();
    if (!preview)
      return;
    const details = await openConfirmModal({
      title: i18n("RECONCILIATION.APPLY_TITLE"),
      content: i18n("RECONCILIATION.APPLY_MSG", {
        changes: preview.changes.length,
        domains: preview.access_changes.length,
        grants: preview.grant_changes.length
      }),
      confirm_text: i18n("RECONCILIATION.APPLY"),
      icon: { type: "icon", content: "rule" }
    }, this._dialog);
    if (details.reason !== "done")
      return;
    details.close();
    const id = await this.state.apply();
    if (id)
      this._router.navigate(["/admin/reconciliation", id]);
  }
  openReceipt(id) {
    const value = id.trim();
    if (value)
      this._router.navigate(["/admin/reconciliation", value]);
  }
  static \u0275fac = function ReconciliationComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ReconciliationComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ReconciliationComponent, selectors: [["admin-reconciliation"]], viewQuery: function ReconciliationComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx._preview_heading, _c0, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance();
    }
  }, decls: 16, vars: 14, consts: [["id_input", ""], ["receipt_input", ""], ["preview_heading", ""], [1, "flex", "h-full", "w-full", "flex-col", "gap-4", "p-4"], [1, "flex", "items-center", "justify-between", "gap-2"], [1, "text-2xl"], ["icon", "", "default", "", "ripple", "", 1, "text-xl", 3, "click", "disabled", "appTooltip"], [1, "text-sm", "opacity-80"], ["data-testid", "reconciliation-forbidden", 1, "bg-warning/20", "flex", "items-center", "gap-2", "rounded-sm", "p-4"], [1, "border-base-200", "rounded-sm", "border"], ["id", "findings-heading", 1, "bg-base-200", "flex", "items-center", "justify-between", "px-4", "py-2", "text-lg", "font-medium"], [1, "flex", "flex-wrap", "items-end", "gap-2", "p-2"], [1, "no-subscript", "w-48"], ["name", "resource-type", 3, "ngModelChange", "ngModel", "placeholder"], [3, "value"], [1, "flex", "flex-col", "gap-1"], ["aria-hidden", "true", 1, "text-xs", "opacity-60"], ["name", "reason", 3, "ngModelChange", "ngModel", "placeholder"], [1, "no-subscript", "w-56"], ["name", "resource-id", 3, "keyup.enter", "placeholder", "value"], ["role", "alert", 1, "bg-error/10", "m-2", "flex", "items-center", "gap-2", "rounded-sm", "p-3", "text-sm", "text-(--error-text)"], ["role", "status", 1, "sr-only"], ["mode", "indeterminate", 1, "w-full"], ["role", "region", "aria-labelledby", "findings-heading", "tabindex", "0", 1, "max-h-[50vh]", "overflow-auto"], ["findings-table", "", "aria-labelledby", "findings-heading", 1, "w-full", "text-left", "text-sm"], [1, "sticky", "top-0"], ["scope", "col", 1, "w-10", "py-2.5", "pr-0", "pl-4"], ["type", "checkbox", 3, "change", "disabled", "checked"], ["scope", "col", 1, "px-4", "py-2.5", "text-xs", "font-medium", "tracking-wider", "whitespace-nowrap", "uppercase"], ["data-testid", "findings"], [1, "border-base-200", "border-t"], [1, "border-base-200", "flex", "flex-wrap", "items-center", "justify-between", "gap-2", "border-t", "p-2"], [1, "flex", "items-center", "gap-2", "text-sm"], ["icon", "", "ripple", "", 3, "click", "disabled"], [1, "flex", "flex-wrap", "items-center", "gap-2"], ["name", "finding-target", 3, "ngModelChange", "ngModel", "placeholder"], ["btn", "", "ripple", "", "data-testid", "plan-selected", 1, "inverse", 3, "click", "disabled"], [1, "bg-base-200", "flex", "items-center", "justify-between", "px-4", "py-2", "text-lg", "font-medium"], [1, "text-sm", "underline", 3, "disabled"], ["data-testid", "plan", "aria-live", "polite", 1, "divide-base-200", "divide-y", "text-sm"], [1, "flex", "items-center", "gap-2", "px-4", "py-2"], [1, "px-4", "py-3", "opacity-60"], [1, "border-base-200", "group", "border-t"], [1, "flex", "cursor-pointer", "list-none", "items-center", "gap-1", "px-4", "py-2", "text-sm", "[&::-webkit-details-marker]:hidden"], [1, "text-xl", "group-open:rotate-90", "motion-safe:transition-transform"], ["name", "kind", 3, "ngModelChange", "ngModel"], ["name", "target", 3, "ngModelChange", "ngModel", "placeholder"], ["btn", "", "ripple", "", 1, "inverse", 3, "click", "disabled"], [1, "border-base-200", "flex", "justify-end", "gap-2", "border-t", "p-2"], ["btn", "", "ripple", "", "data-testid", "preview", 1, "inverse", 3, "click", "disabled"], ["data-testid", "preview-result", 1, "border-base-200", "rounded-sm", "border"], ["role", "alert", "data-testid", "reconciliation-error", 1, "bg-error/10", "flex", "items-center", "gap-2", "rounded-sm", "p-3", "text-sm", "text-(--error-text)"], [1, "bg-base-200", "px-4", "py-2", "text-lg", "font-medium"], [1, "no-subscript", "min-w-64", "flex-1"], ["name", "receipt-id", 3, "keyup.enter", "placeholder"], ["btn", "", "ripple", "", 1, "inverse", 3, "click"], [1, "px-4", "text-xs", "opacity-60"], [1, "p-2", "text-sm"], [1, "py-2", "pr-0", "pl-4"], [1, "px-4", "py-2", "whitespace-nowrap"], [1, "underline", 3, "routerLink"], [1, "px-4", "py-2"], [1, "block", "text-xs", "opacity-60"], ["colspan", "5", 1, "p-4", "text-center", "opacity-60"], [1, "text-sm", "underline", 3, "click", "disabled"], [1, "min-w-0", "flex-1"], [1, "font-medium"], [1, "truncate", "opacity-60"], [1, "text-(--error-text)"], [1, "no-subscript", "w-40"], ["name", "type", 3, "ngModelChange", "ngModel", "placeholder"], ["name", "ids", 3, "ngModelChange", "placeholder", "ngModel"], ["name", "source", 3, "ngModelChange", "ngModel", "placeholder"], ["tabindex", "-1", 1, "bg-base-200", "px-4", "py-2", "text-lg", "font-medium"], [1, "p-4"], [3, "data"], [1, "mb-2", "text-xs", "opacity-60"], [1, "flex", "justify-end"], ["btn", "", "ripple", "", "data-testid", "apply", 3, "click", "disabled"]], template: function ReconciliationComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 3)(1, "div", 4)(2, "h2", 5);
      \u0275\u0275text(3);
      \u0275\u0275pipe(4, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "button", 6);
      \u0275\u0275pipe(6, "translate");
      \u0275\u0275pipe(7, "translate");
      \u0275\u0275listener("click", function ReconciliationComponent_Template_button_click_5_listener() {
        return ctx.state.loadFindings();
      });
      \u0275\u0275elementStart(8, "icon");
      \u0275\u0275text(9, "refresh");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(10, "p", 7);
      \u0275\u0275text(11);
      \u0275\u0275pipe(12, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275element(13, "app-tenancy-status");
      \u0275\u0275conditionalCreate(14, ReconciliationComponent_Conditional_14_Template, 5, 3, "p", 8)(15, ReconciliationComponent_Conditional_15_Template, 135, 130);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 6, "RECONCILIATION.TITLE"), " ");
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.findings_loading())("appTooltip", \u0275\u0275pipeBind1(6, 8, "RECONCILIATION.REFRESH"));
      \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(7, 10, "RECONCILIATION.REFRESH"));
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 12, "RECONCILIATION.DESCRIPTION"), " ");
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.forbidden() ? 14 : 15);
    }
  }, dependencies: [
    FormsModule,
    DefaultValueAccessor,
    NgControlStatus,
    NgModel,
    FormFieldComponent,
    IconComponent,
    OptionComponent,
    ProgressBarComponent,
    ReconciliationChangesComponent,
    RouterModule,
    RouterLink,
    SelectComponent,
    TenancyStatusComponent,
    TooltipDirective,
    AsyncPipe,
    ResourceNamePipe,
    TranslatePipe
  ], styles: ["\n[findings-table][_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  color: color-mix(in srgb, var(--%NS%base-content) 65%, transparent);\n  background-color: color-mix(in srgb, var(--%NS%base-content) 4%, var(--%NS%base-100));\n}\n[findings-table][_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover    > td[_ngcontent-%COMP%] {\n  background-color: color-mix(in srgb, var(--%NS%base-content) 4%, transparent);\n}\n/*# sourceMappingURL=reconciliation.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReconciliationComponent, [{
    type: Component,
    args: [{ selector: "admin-reconciliation", imports: [
      AsyncPipe,
      FormsModule,
      FormFieldComponent,
      IconComponent,
      OptionComponent,
      ProgressBarComponent,
      ReconciliationChangesComponent,
      ResourceNamePipe,
      RouterModule,
      SelectComponent,
      TenancyStatusComponent,
      TooltipDirective,
      TranslatePipe
    ], template: `
        <div class="flex h-full w-full flex-col gap-4 p-4">
            <div class="flex items-center justify-between gap-2">
                <h2 class="text-2xl">
                    {{ 'RECONCILIATION.TITLE' | translate }}
                </h2>
                <button
                    icon
                    default
                    ripple
                    class="text-xl"
                    [disabled]="findings_loading()"
                    [appTooltip]="'RECONCILIATION.REFRESH' | translate"
                    [attr.aria-label]="'RECONCILIATION.REFRESH' | translate"
                    (click)="state.loadFindings()"
                >
                    <icon>refresh</icon>
                </button>
            </div>
            <p class="text-sm opacity-80">
                {{ 'RECONCILIATION.DESCRIPTION' | translate }}
            </p>
            <app-tenancy-status />
            @if (forbidden()) {
                <p
                    data-testid="reconciliation-forbidden"
                    class="bg-warning/20 flex items-center gap-2 rounded-sm p-4"
                >
                    <icon>lock</icon>
                    {{ 'RECONCILIATION.FORBIDDEN' | translate }}
                </p>
            } @else {
                <!-- Findings -->
                <section class="border-base-200 rounded-sm border">
                    <h3
                        id="findings-heading"
                        class="bg-base-200 flex items-center justify-between px-4 py-2 text-lg font-medium"
                    >
                        {{
                            'RECONCILIATION.FINDINGS'
                                | translate: { count: total() }
                        }}
                    </h3>
                    <div class="flex flex-wrap items-end gap-2 p-2">
                        <app-form-field class="no-subscript w-48">
                            <app-select
                                name="resource-type"
                                [ngModel]="filters().resource_type"
                                (ngModelChange)="
                                    state.setFilters({ resource_type: $event })
                                "
                                [placeholder]="
                                    'RECONCILIATION.ALL_TYPES' | translate
                                "
                            >
                                <app-option [value]="''">{{
                                    'RECONCILIATION.ALL_TYPES' | translate
                                }}</app-option>
                                @for (type of all_types; track type) {
                                    <app-option [value]="type">{{
                                        type_key(type) | translate
                                    }}</app-option>
                                }
                            </app-select>
                        </app-form-field>
                        <div class="flex flex-col gap-1">
                            <span
                                aria-hidden="true"
                                class="text-xs opacity-60"
                                >{{
                                    'RECONCILIATION.REASON_ON_PAGE' | translate
                                }}</span
                            >
                            <app-form-field class="no-subscript w-48">
                                <app-select
                                    name="reason"
                                    [ngModel]="filters().reason"
                                    (ngModelChange)="
                                        state.setFilters({ reason: $event })
                                    "
                                    [attr.aria-label]="
                                        'RECONCILIATION.REASON_ON_PAGE'
                                            | translate
                                    "
                                    [placeholder]="
                                        'RECONCILIATION.ALL_REASONS' | translate
                                    "
                                >
                                    <app-option [value]="''">{{
                                        'RECONCILIATION.ALL_REASONS' | translate
                                    }}</app-option>
                                    @for (reason of reasons; track reason) {
                                        <app-option [value]="reason">{{
                                            reason_key(reason) | translate
                                        }}</app-option>
                                    }
                                </app-select>
                            </app-form-field>
                        </div>
                        <app-form-field class="no-subscript w-56">
                            <input
                                name="resource-id"
                                [attr.aria-label]="
                                    'RECONCILIATION.RESOURCE_ID' | translate
                                "
                                [placeholder]="
                                    'RECONCILIATION.RESOURCE_ID' | translate
                                "
                                #id_input
                                [value]="filters().resource_id"
                                (keyup.enter)="
                                    state.setFilters({
                                        resource_id: id_input.value,
                                    })
                                "
                            />
                        </app-form-field>
                    </div>
                    @if (findings_error(); as findings_error) {
                        <p
                            role="alert"
                            class="bg-error/10 m-2 flex items-center gap-2 rounded-sm p-3 text-sm text-(--error-text)"
                        >
                            <icon>error</icon>{{ findings_error | translate }}
                        </p>
                    }
                    <!-- Announces the rows that a filter or page change shows -->
                    <p role="status" class="sr-only">
                        @if (!findings_loading() && !findings_error()) {
                            {{
                                'RECONCILIATION.FINDINGS_SHOWN'
                                    | translate
                                        : { count: findings().length }
                                        : findings().length
                            }}
                            @if (filters().reason; as reason) {
                                ({{ reason_key(reason) | translate }})
                            }
                        }
                    </p>
                    <app-progress-bar
                        mode="indeterminate"
                        class="w-full"
                        [class.invisible]="!findings_loading()"
                    />
                    <!-- Keyboard users can focus the area to scroll it -->
                    <div
                        role="region"
                        aria-labelledby="findings-heading"
                        tabindex="0"
                        class="max-h-[50vh] overflow-auto"
                    >
                        <table
                            findings-table
                            aria-labelledby="findings-heading"
                            class="w-full text-left text-sm"
                        >
                            <thead class="sticky top-0">
                                <tr>
                                    <th
                                        scope="col"
                                        class="w-10 py-2.5 pr-0 pl-4"
                                    >
                                        <input
                                            type="checkbox"
                                            [attr.aria-label]="
                                                'RECONCILIATION.SELECT_ALL'
                                                    | translate
                                            "
                                            [disabled]="!plannable().length"
                                            [checked]="all_selected()"
                                            (change)="toggleAll()"
                                        />
                                    </th>
                                    <th
                                        scope="col"
                                        class="px-4 py-2.5 text-xs font-medium tracking-wider whitespace-nowrap uppercase"
                                    >
                                        {{
                                            'RECONCILIATION.RESOURCE'
                                                | translate
                                        }}
                                    </th>
                                    <th
                                        scope="col"
                                        class="px-4 py-2.5 text-xs font-medium tracking-wider whitespace-nowrap uppercase"
                                    >
                                        {{
                                            'RECONCILIATION.REASON' | translate
                                        }}
                                    </th>
                                    <th
                                        scope="col"
                                        class="px-4 py-2.5 text-xs font-medium tracking-wider whitespace-nowrap uppercase"
                                    >
                                        {{ 'RECONCILIATION.OWNER' | translate }}
                                    </th>
                                    <th
                                        scope="col"
                                        class="px-4 py-2.5 text-xs font-medium tracking-wider whitespace-nowrap uppercase"
                                    >
                                        {{
                                            'RECONCILIATION.RELATED' | translate
                                        }}
                                    </th>
                                </tr>
                            </thead>
                            <tbody data-testid="findings">
                                @for (item of findings(); track key(item)) {
                                    @let name =
                                        (item.resource_id
                                            | resourceName
                                                : item.resource_type
                                                : item.organisation_id
                                            | async) || item.resource_id;
                                    @let related_name =
                                        (item.related_id
                                            | resourceName
                                                : item.related_type
                                                : item.related_organisation_id
                                            | async) || item.related_id;
                                    <tr class="border-base-200 border-t">
                                        <td class="py-2 pr-0 pl-4">
                                            <input
                                                type="checkbox"
                                                [attr.aria-label]="
                                                    name +
                                                    ', ' +
                                                    (reason_key(item.reason)
                                                        | translate) +
                                                    (related_name
                                                        ? ', ' + related_name
                                                        : '')
                                                "
                                                [disabled]="!can_plan(item)"
                                                [checked]="
                                                    selected().has(key(item))
                                                "
                                                (change)="toggle(item)"
                                            />
                                        </td>
                                        <td class="px-4 py-2 whitespace-nowrap">
                                            @if (
                                                route(
                                                    item.resource_type,
                                                    item.resource_id
                                                );
                                                as link
                                            ) {
                                                <a
                                                    class="underline"
                                                    [routerLink]="link"
                                                    >{{ name }}</a
                                                >
                                            } @else {
                                                {{ name }}
                                            }
                                        </td>
                                        <td class="px-4 py-2">
                                            {{
                                                reason_key(item.reason)
                                                    | translate
                                            }}
                                            @if (!can_plan(item)) {
                                                <span
                                                    class="block text-xs opacity-60"
                                                    >{{
                                                        'RECONCILIATION.DOMAIN_UNOWNED'
                                                            | translate
                                                    }}</span
                                                >
                                            }
                                        </td>
                                        <td class="px-4 py-2">
                                            {{
                                                owner(item.organisation_id) ||
                                                    ('RECONCILIATION.NO_OWNER'
                                                        | translate)
                                            }}
                                        </td>
                                        <td class="px-4 py-2 whitespace-nowrap">
                                            @if (item.related_id) {
                                                <span
                                                    class="block text-xs opacity-60"
                                                    >{{
                                                        type_key(
                                                            item.related_type
                                                        ) | translate
                                                    }}
                                                    \xB7
                                                    {{
                                                        owner(
                                                            item.related_organisation_id
                                                        ) ||
                                                            ('RECONCILIATION.NO_OWNER'
                                                                | translate)
                                                    }}</span
                                                >
                                                @if (
                                                    route(
                                                        item.related_type,
                                                        item.related_id
                                                    );
                                                    as link
                                                ) {
                                                    <a
                                                        class="underline"
                                                        [routerLink]="link"
                                                        >{{ related_name }}</a
                                                    >
                                                } @else {
                                                    {{ related_name }}
                                                }
                                            }
                                        </td>
                                    </tr>
                                } @empty {
                                    @if (!findings_error()) {
                                        <tr>
                                            <td
                                                colspan="5"
                                                class="p-4 text-center opacity-60"
                                            >
                                                {{
                                                    (findings_loading()
                                                        ? 'RECONCILIATION.LOADING'
                                                        : filters().reason
                                                          ? 'RECONCILIATION.NO_REASON_ON_PAGE'
                                                          : 'RECONCILIATION.NO_FINDINGS'
                                                    ) | translate
                                                }}
                                            </td>
                                        </tr>
                                    }
                                }
                            </tbody>
                        </table>
                    </div>
                    <div
                        class="border-base-200 flex flex-wrap items-center justify-between gap-2 border-t p-2"
                    >
                        <div class="flex items-center gap-2 text-sm">
                            <button
                                icon
                                ripple
                                [disabled]="page() === 0 || findings_loading()"
                                [attr.aria-label]="
                                    'RECONCILIATION.PREVIOUS_PAGE' | translate
                                "
                                (click)="state.loadFindings(page() - 1)"
                            >
                                <icon>chevron_left</icon>
                            </button>
                            {{
                                'RECONCILIATION.PAGE'
                                    | translate
                                        : {
                                              page: page() + 1,
                                              pages: page_count(),
                                          }
                            }}
                            <button
                                icon
                                ripple
                                [disabled]="
                                    page() + 1 >= page_count() ||
                                    findings_loading()
                                "
                                [attr.aria-label]="
                                    'RECONCILIATION.NEXT_PAGE' | translate
                                "
                                (click)="state.loadFindings(page() + 1)"
                            >
                                <icon>chevron_right</icon>
                            </button>
                        </div>
                        <div class="flex flex-wrap items-center gap-2">
                            <app-form-field class="no-subscript w-56">
                                <app-select
                                    name="finding-target"
                                    [(ngModel)]="finding_target"
                                    [placeholder]="
                                        'RECONCILIATION.TARGET' | translate
                                    "
                                >
                                    @for (
                                        org of organisation_list();
                                        track org.id
                                    ) {
                                        <app-option [value]="org.id">{{
                                            org.name
                                        }}</app-option>
                                    }
                                </app-select>
                            </app-form-field>
                            <button
                                btn
                                ripple
                                class="inverse"
                                data-testid="plan-selected"
                                [disabled]="
                                    !visible_selection().length ||
                                    !finding_target ||
                                    plan_locked()
                                "
                                (click)="planSelected()"
                            >
                                {{
                                    'RECONCILIATION.PLAN_SELECTED'
                                        | translate
                                            : {
                                                  count: visible_selection()
                                                      .length,
                                              }
                                }}
                            </button>
                        </div>
                    </div>
                </section>

                <!-- Plan -->
                <section class="border-base-200 rounded-sm border">
                    <h3
                        class="bg-base-200 flex items-center justify-between px-4 py-2 text-lg font-medium"
                    >
                        {{
                            'RECONCILIATION.PLAN'
                                | translate
                                    : {
                                          count: operations().length,
                                          max: max_operations,
                                      }
                        }}
                        @if (operations().length) {
                            <button
                                class="text-sm underline"
                                [disabled]="plan_locked()"
                                (click)="state.clearPlan()"
                            >
                                {{ 'RECONCILIATION.CLEAR_PLAN' | translate }}
                            </button>
                        }
                    </h3>
                    <ul
                        data-testid="plan"
                        aria-live="polite"
                        class="divide-base-200 divide-y text-sm"
                    >
                        @for (op of operations(); track $index) {
                            <li class="flex items-center gap-2 px-4 py-2">
                                <div class="min-w-0 flex-1">
                                    <div class="font-medium">
                                        {{ kind_key(op.kind) | translate }}
                                        @if (op.resource_type) {
                                            \xB7
                                            {{
                                                type_key(op.resource_type)
                                                    | translate
                                            }}
                                            ({{ op.resource_ids?.length || 0 }})
                                        }
                                    </div>
                                    <div class="truncate opacity-60">
                                        @if (op.source_organisation_id) {
                                            {{
                                                owner(op.source_organisation_id)
                                            }}
                                            \u2192
                                        }
                                        {{ owner(op.target_organisation_id) }}
                                        @if (op.resource_ids?.length) {
                                            \xB7 {{ op.resource_ids.join(', ') }}
                                        }
                                    </div>
                                    @if (plan_problems()[$index]; as problem) {
                                        <div class="text-(--error-text)">
                                            {{ problem | translate }}
                                        </div>
                                    }
                                </div>
                                <button
                                    icon
                                    ripple
                                    [disabled]="plan_locked()"
                                    [attr.aria-label]="
                                        'RECONCILIATION.REMOVE_OPERATION'
                                            | translate
                                    "
                                    (click)="state.removeOperation($index)"
                                >
                                    <icon>delete</icon>
                                </button>
                            </li>
                        } @empty {
                            <li class="px-4 py-3 opacity-60">
                                {{ 'RECONCILIATION.PLAN_EMPTY' | translate }}
                            </li>
                        }
                    </ul>
                    <details class="border-base-200 group border-t">
                        <summary
                            class="flex cursor-pointer list-none items-center gap-1 px-4 py-2 text-sm [&::-webkit-details-marker]:hidden"
                        >
                            <icon
                                class="text-xl group-open:rotate-90 motion-safe:transition-transform"
                                >chevron_right</icon
                            >
                            {{ 'RECONCILIATION.ADD_OPERATION' | translate }}
                        </summary>
                        <div class="flex flex-wrap items-end gap-2 p-2">
                            <app-form-field class="no-subscript w-48">
                                <app-select
                                    name="kind"
                                    [attr.aria-label]="
                                        'RECONCILIATION.KIND' | translate
                                    "
                                    [ngModel]="form_kind()"
                                    (ngModelChange)="setKind($event)"
                                >
                                    @for (kind of kinds; track kind) {
                                        <app-option [value]="kind">{{
                                            kind_key(kind) | translate
                                        }}</app-option>
                                    }
                                </app-select>
                            </app-form-field>
                            @if (form_rules().needs_ids) {
                                <app-form-field class="no-subscript w-40">
                                    <app-select
                                        name="type"
                                        [(ngModel)]="form_type"
                                        [placeholder]="
                                            'RECONCILIATION.RESOURCE'
                                                | translate
                                        "
                                    >
                                        @for (
                                            type of form_rules().types;
                                            track type
                                        ) {
                                            <app-option [value]="type">{{
                                                type_key(type) | translate
                                            }}</app-option>
                                        }
                                    </app-select>
                                </app-form-field>
                                <app-form-field
                                    class="no-subscript min-w-64 flex-1"
                                >
                                    <input
                                        name="ids"
                                        [attr.aria-label]="
                                            'RECONCILIATION.RESOURCE_IDS'
                                                | translate
                                        "
                                        [placeholder]="
                                            'RECONCILIATION.RESOURCE_IDS'
                                                | translate
                                        "
                                        [(ngModel)]="form_ids"
                                    />
                                </app-form-field>
                            }
                            @if (form_rules().needs_source) {
                                <app-form-field class="no-subscript w-56">
                                    <app-select
                                        name="source"
                                        [(ngModel)]="form_source"
                                        [placeholder]="
                                            'RECONCILIATION.SOURCE' | translate
                                        "
                                    >
                                        @for (
                                            org of organisation_list();
                                            track org.id
                                        ) {
                                            <app-option [value]="org.id">{{
                                                org.name
                                            }}</app-option>
                                        }
                                    </app-select>
                                </app-form-field>
                            }
                            <app-form-field class="no-subscript w-56">
                                <app-select
                                    name="target"
                                    [(ngModel)]="form_target"
                                    [placeholder]="
                                        'RECONCILIATION.TARGET' | translate
                                    "
                                >
                                    @for (
                                        org of organisation_list();
                                        track org.id
                                    ) {
                                        <app-option [value]="org.id">{{
                                            org.name
                                        }}</app-option>
                                    }
                                </app-select>
                            </app-form-field>
                            <button
                                btn
                                ripple
                                class="inverse"
                                [disabled]="plan_locked()"
                                (click)="addOperation()"
                            >
                                {{ 'RECONCILIATION.ADD' | translate }}
                            </button>
                        </div>
                    </details>
                    <div
                        class="border-base-200 flex justify-end gap-2 border-t p-2"
                    >
                        <button
                            btn
                            ripple
                            class="inverse"
                            data-testid="preview"
                            [disabled]="!can_preview()"
                            (click)="runPreview()"
                        >
                            {{
                                (loading() === 'preview'
                                    ? 'RECONCILIATION.PREVIEWING'
                                    : 'RECONCILIATION.PREVIEW'
                                ) | translate
                            }}
                        </button>
                    </div>
                </section>

                <!-- Preview -->
                @if (preview(); as preview) {
                    <section
                        data-testid="preview-result"
                        class="border-base-200 rounded-sm border"
                    >
                        <h3
                            #preview_heading
                            tabindex="-1"
                            class="bg-base-200 px-4 py-2 text-lg font-medium"
                        >
                            {{ 'RECONCILIATION.PREVIEW_TITLE' | translate }}
                        </h3>
                        <div class="p-4">
                            <app-reconciliation-changes [data]="preview" />
                            <p class="mb-2 text-xs opacity-60">
                                {{ 'RECONCILIATION.DIGEST' | translate }}:
                                <code>{{ preview.digest }}</code>
                            </p>
                            <div class="flex justify-end">
                                <button
                                    btn
                                    ripple
                                    data-testid="apply"
                                    [disabled]="!can_apply()"
                                    (click)="apply()"
                                >
                                    {{
                                        (loading() === 'apply'
                                            ? 'RECONCILIATION.APPLYING'
                                            : 'RECONCILIATION.APPLY'
                                        ) | translate
                                    }}
                                </button>
                            </div>
                        </div>
                    </section>
                }

                <!-- Plan, preview and apply failures, just after the Preview or Apply button -->
                @if (error(); as error) {
                    <p
                        role="alert"
                        data-testid="reconciliation-error"
                        class="bg-error/10 flex items-center gap-2 rounded-sm p-3 text-sm text-(--error-text)"
                    >
                        <icon>error</icon>{{ error | translate }}
                    </p>
                }

                <!-- Receipts -->
                <section class="border-base-200 rounded-sm border">
                    <h3 class="bg-base-200 px-4 py-2 text-lg font-medium">
                        {{ 'RECONCILIATION.RECEIPTS' | translate }}
                    </h3>
                    <div class="flex flex-wrap items-end gap-2 p-2">
                        <app-form-field class="no-subscript min-w-64 flex-1">
                            <input
                                name="receipt-id"
                                #receipt_input
                                [attr.aria-label]="
                                    'RECONCILIATION.RECEIPT_ID' | translate
                                "
                                [placeholder]="
                                    'RECONCILIATION.RECEIPT_ID' | translate
                                "
                                (keyup.enter)="openReceipt(receipt_input.value)"
                            />
                        </app-form-field>
                        <button
                            btn
                            ripple
                            class="inverse"
                            (click)="openReceipt(receipt_input.value)"
                        >
                            {{ 'RECONCILIATION.OPEN_RECEIPT' | translate }}
                        </button>
                    </div>
                    <p class="px-4 text-xs opacity-60">
                        {{ 'RECONCILIATION.RECEIPTS_LOCAL' | translate }}
                    </p>
                    <ul class="p-2 text-sm">
                        @for (id of recent_receipts(); track id) {
                            <li>
                                <a
                                    class="underline"
                                    [routerLink]="['/admin/reconciliation', id]"
                                    >{{ id }}</a
                                >
                            </li>
                        }
                    </ul>
                </section>
            }
        </div>
    `, styles: ["/* angular:styles/component:css;5ac457228bef80f8;/home/runner/work/backoffice/backoffice/src/app/admin/reconciliation/reconciliation.component.ts */\n[findings-table] th {\n  color: color-mix(in srgb, var(--base-content) 65%, transparent);\n  background-color: color-mix(in srgb, var(--base-content) 4%, var(--base-100));\n}\n[findings-table] tbody tr:hover > td {\n  background-color: color-mix(in srgb, var(--base-content) 4%, transparent);\n}\n/*# sourceMappingURL=reconciliation.component.css.map */\n"] }]
  }], null, { _preview_heading: [{ type: ViewChild, args: ["preview_heading", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ReconciliationComponent, { className: "ReconciliationComponent", filePath: "src/app/admin/reconciliation/reconciliation.component.ts", lineNumber: 836 });
})();
export {
  ReconciliationComponent
};
//# debugId=c55ad3a0-2bf2-577d-8332-93c1039c9c54
//# sourceMappingURL=chunk-AXKN7PYX.js.map
