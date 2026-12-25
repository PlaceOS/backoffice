import {
  BindingDirective
} from "./chunk-BZ7KXHB6.js";
import {
  DriverStateService
} from "./chunk-25GHH56G.js";
import "./chunk-4DPWEEXT.js";
import "./chunk-47DZKA3A.js";
import "./chunk-WIPCOUVN.js";
import "./chunk-S2SB26WJ.js";
import "./chunk-YU23UBXK.js";
import "./chunk-QCXUCRNS.js";
import {
  SimpleTableComponent
} from "./chunk-3DVJVAYC.js";
import {
  CustomTooltipComponent
} from "./chunk-YEE5WZYT.js";
import "./chunk-TPDHL3PI.js";
import "./chunk-ISUGPP6Z.js";
import "./chunk-T4UC4IGR.js";
import "./chunk-I7FF7CU7.js";
import "./chunk-YMSLEYPF.js";
import "./chunk-6I4MOTJB.js";
import {
  MODULE_STATUS_TONES,
  moduleStatus
} from "./chunk-SYD47FWQ.js";
import "./chunk-GWY5SFIC.js";
import "./chunk-WKU6NAJG.js";
import "./chunk-MJKMSE2U.js";
import "./chunk-LNZW7QPO.js";
import "./chunk-5MHTSNXM.js";
import {
  SpinnerComponent
} from "./chunk-TLCQIXCX.js";
import "./chunk-EBMIEMLI.js";
import {
  ProgressBarComponent
} from "./chunk-4CE4BPPS.js";
import "./chunk-MNUUZ7A5.js";
import "./chunk-7JKRY253.js";
import "./chunk-3FV4IYV2.js";
import "./chunk-7IWEKDQ7.js";
import "./chunk-2ULLNPDE.js";
import {
  RouterLink,
  RouterModule
} from "./chunk-3LEOF4YV.js";
import "./chunk-XCGD35EN.js";
import "./chunk-U2QGBQMU.js";
import "./chunk-KLLFGWTT.js";
import "./chunk-ZQCGAG5H.js";
import "./chunk-KKZJTZNE.js";
import "./chunk-GHADS22E.js";
import "./chunk-OTF7M54K.js";
import {
  FormFieldComponent
} from "./chunk-725DFMI6.js";
import "./chunk-L2Q22MKN.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-ZLNYX3MW.js";
import "./chunk-4DP4D7UR.js";
import "./chunk-SPYPJVZM.js";
import {
  TranslatePipe
} from "./chunk-LOVYFBPX.js";
import "./chunk-NH77SELP.js";
import {
  systems_exports
} from "./chunk-6SNQLZ3Q.js";
import {
  orThrowPage
} from "./chunk-AWXRCAV3.js";
import "./chunk-RLM3T7XG.js";
import {
  IconComponent
} from "./chunk-C53DEHYR.js";
import "./chunk-DJYN7XWB.js";
import {
  TooltipDirective
} from "./chunk-TELGIODZ.js";
import "./chunk-4IYQH6AG.js";
import "./chunk-644V7FIB.js";
import "./chunk-RICEPD7D.js";
import {
  Component,
  Input,
  Output,
  computed,
  inject,
  model,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind3,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction3,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-SS35FG4L.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// src/app/drivers/driver-devices.component.ts
var _c0 = (a0, a1) => ({ key: "state", name: a0, content: a1, size: "6.5rem", sortable: false });
var _c1 = (a0, a1) => ({ key: "name", name: a0, content: a1 });
var _c2 = (a0, a1) => ({ key: "actions", name: a0, hide_name: true, content: a1, size: "6rem", sortable: false });
var _c3 = (a0, a1, a2) => [a0, a1, a2];
var _c4 = (a0) => ["/modules", a0];
var _c5 = (a0) => ({ count: a0 });
var _c6 = () => [];
var _c7 = (a0) => ["/systems", a0];
var _c8 = () => ({ count: 0 });
var _forTrack0 = ($index, $item) => $item.id;
function DriverModulesComponent_ng_template_16_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "i", 15);
    \u0275\u0275twoWayListener("modelChange", function DriverModulesComponent_ng_template_16_Conditional_0_Template_i_modelChange_0_listener($event) {
      \u0275\u0275restoreView(_r2);
      const row_r3 = \u0275\u0275nextContext().row;
      \u0275\u0275twoWayBindingSet(row_r3.connected, $event) || (row_r3.connected = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r3 = \u0275\u0275nextContext().row;
    \u0275\u0275twoWayProperty("model", row_r3.connected);
    \u0275\u0275property("sys", row_r3.system.id)("mod", row_r3);
  }
}
function DriverModulesComponent_ng_template_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, DriverModulesComponent_ng_template_16_Conditional_0_Template, 1, 3, "i", 13);
    \u0275\u0275elementStart(1, "span", 14);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r3 = ctx.row;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275conditional(row_r3.system ? 0 : -1);
    const status_r5 = ctx_r3.moduleStatus(row_r3);
    \u0275\u0275advance();
    \u0275\u0275attribute("status-pill", ctx_r3.status_tones[status_r5])("pulse", status_r5 === "MODULES.STATUS_WAITING" ? "" : null);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 4, status_r5), " ");
  }
}
function DriverModulesComponent_ng_template_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "a", 17);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 18);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r6 = ctx.row;
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(3, _c4, row_r6.id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r6.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", row_r6.id, " ");
  }
}
function DriverModulesComponent_ng_template_20_ng_template_11_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275element(1, "app-spinner", 27);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("diameter", 24);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 2, "DRIVERS.LOADING_SYSTEMS"));
  }
}
function DriverModulesComponent_ng_template_20_ng_template_11_Conditional_5_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 28)(1, "div", 29)(2, "icon", 30);
    \u0275\u0275text(3, " meeting_room ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 31)(5, "div", 32);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 33);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const system_r9 = ctx.$implicit;
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(3, _c7, system_r9.id));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", system_r9.display_name || system_r9.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", system_r9.id, " ");
  }
}
function DriverModulesComponent_ng_template_20_ng_template_11_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25);
    \u0275\u0275repeaterCreate(1, DriverModulesComponent_ng_template_20_ng_template_11_Conditional_5_For_2_Template, 9, 5, "a", 28, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r8 = \u0275\u0275nextContext(2).row;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.systems()[row_r8.id] || \u0275\u0275pureFunction0(0, _c6));
  }
}
function DriverModulesComponent_ng_template_20_ng_template_11_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26)(1, "icon", 34);
    \u0275\u0275text(2, "info");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind3(5, 1, "DRIVERS.SYSTEM_COUNT", \u0275\u0275pureFunction0(5, _c8), 0), " ");
  }
}
function DriverModulesComponent_ng_template_20_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22)(1, "div", 23);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, DriverModulesComponent_ng_template_20_ng_template_11_Conditional_4_Template, 5, 4, "div", 24)(5, DriverModulesComponent_ng_template_20_ng_template_11_Conditional_5_Template, 3, 1, "div", 25)(6, DriverModulesComponent_ng_template_20_ng_template_11_Conditional_6_Template, 6, 6, "div", 26);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r8 = \u0275\u0275nextContext().row;
    const ctx_r3 = \u0275\u0275nextContext();
    const is_loading_r10 = ctx_r3.loading_systems() === row_r8.id;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind3(3, 2, "DRIVERS.SYSTEM_COUNT", \u0275\u0275pureFunction1(6, _c5, is_loading_r10 ? "?" : ctx_r3.systemCount(row_r8.id)), ctx_r3.systemCount(row_r8.id)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(is_loading_r10 ? 4 : ctx_r3.systems()[row_r8.id]?.length ? 5 : 6);
  }
}
function DriverModulesComponent_ng_template_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 19)(1, "button", 20);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275listener("click", function DriverModulesComponent_ng_template_20_Template_button_click_1_listener() {
      const row_r8 = \u0275\u0275restoreView(_r7).row;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.loadSystems(row_r8));
    });
    \u0275\u0275elementStart(4, "icon");
    \u0275\u0275text(5, "visibility");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 21);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275listener("click", function DriverModulesComponent_ng_template_20_Template_button_click_6_listener() {
      const row_r8 = \u0275\u0275restoreView(_r7).row;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.removeModule(row_r8));
    });
    \u0275\u0275elementStart(9, "icon");
    \u0275\u0275text(10, "delete");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(11, DriverModulesComponent_ng_template_20_ng_template_11_Template, 7, 8, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r8 = ctx.row;
    const content_r11 = \u0275\u0275reference(12);
    \u0275\u0275advance();
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(2, 5, "DRIVERS.VIEW_SYSTEMS"))("content", content_r11);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(3, 7, "DRIVERS.VIEW_SYSTEMS") + ": " + row_r8.name);
    \u0275\u0275advance(5);
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(7, 9, "MODULES.DELETE"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(8, 11, "MODULES.DELETE") + ": " + row_r8.name);
  }
}
var DriverModulesComponent = class _DriverModulesComponent {
  _service = inject(DriverStateService);
  status_tones = MODULE_STATUS_TONES;
  moduleStatus = moduleStatus;
  loading_systems = signal(
    "",
    ...ngDevMode ? [{ debugName: "loading_systems" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Signal holding the value of the search */
  filter = model(
    "",
    ...ngDevMode ? [{ debugName: "filter" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Whether systems are being loaded */
  loading = this._service.loading;
  /** Currently active driver */
  item = this._service.item;
  /** List of systems associated with modules */
  systems = signal(
    {},
    ...ngDevMode ? [{ debugName: "systems" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** List of modules */
  module_list = this._service.modules;
  modules = computed(
    () => {
      const filter = this.filter().toLowerCase();
      const modules = this.module_list();
      return filter ? modules.filter((mod) => mod.name.toLowerCase().includes(filter) || mod.custom_name.toLowerCase().includes(filter)) : modules;
    },
    ...ngDevMode ? [{ debugName: "modules" }] : (
      /* istanbul ignore next */
      []
    )
  );
  removeModule = (d) => this._service.removeModule(d);
  systemCount = (module_id) => this.systems()[module_id]?.length || 0;
  async loadSystems(mod) {
    this.loading_systems.set(mod.id);
    this.systems.update((state) => __spreadProps(__spreadValues({}, state), { [mod.id]: [] }));
    try {
      const { data: systems } = await systems_exports.query({ module_id: mod.id }).then(orThrowPage);
      this.systems.update((state) => __spreadProps(__spreadValues({}, state), {
        [mod.id]: systems || []
      }));
    } finally {
      this.loading_systems.set("");
    }
  }
  static \u0275fac = function DriverModulesComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DriverModulesComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DriverModulesComponent, selectors: [["driver-devices"]], inputs: { filter: [1, "filter"] }, outputs: { filter: "filterChange" }, decls: 22, vars: 35, consts: [["state_template", ""], ["name_template", ""], ["actions_template", ""], ["content", ""], [1, "flex", "h-full", "min-h-0", "w-full", "flex-col", "p-4"], [1, "mb-4", "flex", "items-center"], [1, "h-12", "flex-1"], ["prefix", "", 1, "prefix"], [1, "relative", "-left-0.5", "text-2xl"], [1, "rounded-none", 3, "ngModelChange", "ngModel", "placeholder"], [1, "flex", "min-h-0", "flex-1", "flex-col"], ["mode", "indeterminate", 1, "w-full"], [1, "block", "min-h-0", "w-full", "min-w-lg", "flex-1", "text-sm", 3, "virtual_row_height", "data", "columns", "sortable", "empty_message"], ["binding", "", "bind", "connected", 3, "model", "sys", "mod"], [1, "ml-4"], ["binding", "", "bind", "connected", 3, "modelChange", "model", "sys", "mod"], [1, "flex", "max-w-full", "flex-col", "items-start", "overflow-hidden", "px-4", "py-2", "leading-snug"], [1, "max-w-full", "truncate", "font-medium", "underline", 3, "routerLink"], [1, "font-mono", "text-xs", "opacity-60"], [1, "mx-auto", "flex", "items-center", "gap-1", "px-2", "py-1"], ["icon", "", "default", "", "ripple", "", "customTooltip", "", 3, "click", "appTooltip", "content"], ["icon", "", "default", "", "error", "", "ripple", "", 3, "click", "appTooltip"], [1, "bg-base-100", "border-base-300", "relative", "border"], [1, "bg-base-100", "border-base-300", "text-base-content/70", "absolute", "left-1", "-translate-y-full", "rounded-t-lg", "border-x", "border-t", "px-3", "py-1", "font-mono", "text-[0.625rem]", "font-medium"], [1, "text-base-content/70", "flex", "min-w-72", "items-center", "space-x-3", "px-4", "py-3", "text-sm"], [1, "max-h-80", "min-w-72", "overflow-auto"], [1, "text-base-content/50", "flex", "min-w-72", "items-center", "space-x-3", "px-4", "py-3", "text-sm"], [3, "diameter"], [1, "hover:bg-base-200", "focus-visible:bg-base-200", "flex", "min-h-14", "items-center", "px-4", "leading-tight", "outline-none", 3, "routerLink"], [1, "flex", "h-full", "min-w-0", "items-center", "space-x-3", "py-1"], [1, "text-base-content/50", "text-xl"], [1, "flex", "min-w-0", "flex-col", "justify-center", "leading-tight"], [1, "text-base-content", "truncate", "text-sm", "font-medium"], [1, "text-base-content/40", "font-mono", "text-[0.625rem]"], [1, "text-xl"]], template: function DriverModulesComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 4)(1, "section", 5)(2, "app-form-field", 6)(3, "div", 7)(4, "icon", 8);
      \u0275\u0275text(5, " search ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(6, "input", 9);
      \u0275\u0275pipe(7, "translate");
      \u0275\u0275pipe(8, "translate");
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function DriverModulesComponent_Template_input_ngModelChange_6_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.filter, $event) || (ctx.filter = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(9, "section", 10);
      \u0275\u0275element(10, "app-progress-bar", 11)(11, "simple-table", 12);
      \u0275\u0275pipe(12, "translate");
      \u0275\u0275pipe(13, "translate");
      \u0275\u0275pipe(14, "translate");
      \u0275\u0275pipe(15, "translate");
      \u0275\u0275template(16, DriverModulesComponent_ng_template_16_Template, 4, 6, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(18, DriverModulesComponent_ng_template_18_Template, 5, 5, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(20, DriverModulesComponent_ng_template_20_Template, 13, 13, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      const state_template_r12 = \u0275\u0275reference(17);
      const name_template_r13 = \u0275\u0275reference(19);
      const actions_template_r14 = \u0275\u0275reference(21);
      \u0275\u0275advance(6);
      \u0275\u0275twoWayProperty("ngModel", ctx.filter);
      \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(7, 10, "MODULES.SEARCH"));
      \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(8, 12, "MODULES.SEARCH"));
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275classProp("invisible", !ctx.loading());
      \u0275\u0275advance();
      \u0275\u0275property("virtual_row_height", 64)("data", ctx.modules())("columns", \u0275\u0275pureFunction3(31, _c3, \u0275\u0275pureFunction2(22, _c0, \u0275\u0275pipeBind1(12, 14, "MODULES.FIELD_STATE"), state_template_r12), \u0275\u0275pureFunction2(25, _c1, \u0275\u0275pipeBind1(13, 16, "DRIVERS.MODULE_NAME"), name_template_r13), \u0275\u0275pureFunction2(28, _c2, \u0275\u0275pipeBind1(14, 18, "COMMON.ACTIONS"), actions_template_r14)))("sortable", true)("empty_message", \u0275\u0275pipeBind1(15, 20, "DRIVERS.MODULES_EMPTY"));
    }
  }, dependencies: [
    ProgressBarComponent,
    SpinnerComponent,
    TooltipDirective,
    FormFieldComponent,
    RouterModule,
    RouterLink,
    SimpleTableComponent,
    FormsModule,
    DefaultValueAccessor,
    NgControlStatus,
    NgModel,
    IconComponent,
    BindingDirective,
    CustomTooltipComponent,
    TranslatePipe
  ], styles: ["\n[_nghost-%COMP%] {\n  height: 100%;\n  width: 100%;\n}\n[role=table][_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  width: 100%;\n  min-width: 28rem;\n}\n/*# sourceMappingURL=driver-devices.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DriverModulesComponent, [{
    type: Component,
    args: [{ selector: "driver-devices", template: `
        <div class="flex h-full min-h-0 w-full flex-col p-4">
            <section class="mb-4 flex items-center">
                <app-form-field class="h-12 flex-1">
                    <div class="prefix" prefix>
                        <icon class="relative -left-0.5 text-2xl">
                            search
                        </icon>
                    </div>
                    <input
                        [(ngModel)]="filter"
                        [attr.aria-label]="'MODULES.SEARCH' | translate"
                        [placeholder]="'MODULES.SEARCH' | translate"
                        class="rounded-none"
                    />
                </app-form-field>
            </section>
            <section class="flex min-h-0 flex-1 flex-col">
                <app-progress-bar
                    mode="indeterminate"
                    class="w-full"
                    [class.invisible]="!loading()"
                />
                <!-- Virtual rows: only the visible modules render -->
                <simple-table
                    class="block min-h-0 w-full min-w-lg flex-1 text-sm"
                    [virtual_row_height]="64"
                    [data]="modules()"
                    [columns]="[
                        {
                            key: 'state',
                            name: 'MODULES.FIELD_STATE' | translate,
                            content: state_template,
                            size: '6.5rem',
                            sortable: false,
                        },
                        {
                            key: 'name',
                            name: 'DRIVERS.MODULE_NAME' | translate,
                            content: name_template,
                        },
                        {
                            key: 'actions',
                            name: 'COMMON.ACTIONS' | translate,
                            hide_name: true,
                            content: actions_template,
                            size: '6rem',
                            sortable: false,
                        },
                    ]"
                    [sortable]="true"
                    [empty_message]="'DRIVERS.MODULES_EMPTY' | translate"
                />
                <ng-template #state_template let-row="row">
                    @if (row.system) {
                        <i
                            binding
                            [(model)]="row.connected"
                            [sys]="row.system.id"
                            [mod]="row"
                            bind="connected"
                        ></i>
                    }
                    <!-- Colour alone does not show the state, so name it -->
                    @let status = moduleStatus(row);
                    <span
                        class="ml-4"
                        [attr.status-pill]="status_tones[status]"
                        [attr.pulse]="
                            status === 'MODULES.STATUS_WAITING' ? '' : null
                        "
                    >
                        {{ status | translate }}
                    </span>
                </ng-template>
                <ng-template #name_template let-row="row">
                    <div
                        class="flex max-w-full flex-col items-start overflow-hidden px-4 py-2 leading-snug"
                    >
                        <a
                            class="max-w-full truncate font-medium underline"
                            [routerLink]="['/modules', row.id]"
                        >
                            {{ row.name }}
                        </a>
                        <div class="font-mono text-xs opacity-60">
                            {{ row.id }}
                        </div>
                    </div>
                </ng-template>
                <ng-template #actions_template let-row="row">
                    <div class="mx-auto flex items-center gap-1 px-2 py-1">
                        <button
                            icon
                            default
                            ripple
                            [appTooltip]="'DRIVERS.VIEW_SYSTEMS' | translate"
                            [attr.aria-label]="
                                ('DRIVERS.VIEW_SYSTEMS' | translate) +
                                ': ' +
                                row.name
                            "
                            customTooltip
                            [content]="content"
                            (click)="loadSystems(row)"
                        >
                            <icon>visibility</icon>
                        </button>
                        <button
                            icon
                            default
                            error
                            ripple
                            [appTooltip]="'MODULES.DELETE' | translate"
                            [attr.aria-label]="
                                ('MODULES.DELETE' | translate) + ': ' + row.name
                            "
                            (click)="removeModule(row)"
                        >
                            <icon>delete</icon>
                        </button>
                        <ng-template #content>
                            <div
                                class="bg-base-100 border-base-300 relative border"
                            >
                                @let is_loading = loading_systems() === row.id;
                                <div
                                    class="bg-base-100 border-base-300 text-base-content/70 absolute left-1 -translate-y-full rounded-t-lg border-x border-t px-3 py-1 font-mono text-[0.625rem] font-medium"
                                >
                                    {{
                                        'DRIVERS.SYSTEM_COUNT'
                                            | translate
                                                : {
                                                      count: is_loading
                                                          ? '?'
                                                          : systemCount(row.id),
                                                  }
                                                : systemCount(row.id)
                                    }}
                                </div>
                                @if (is_loading) {
                                    <div
                                        class="text-base-content/70 flex min-w-72 items-center space-x-3 px-4 py-3 text-sm"
                                    >
                                        <app-spinner [diameter]="24" />
                                        <span>{{
                                            'DRIVERS.LOADING_SYSTEMS'
                                                | translate
                                        }}</span>
                                    </div>
                                } @else if (systems()[row.id]?.length) {
                                    <div
                                        class="max-h-80 min-w-72 overflow-auto"
                                    >
                                        @for (
                                            system of systems()[row.id] || [];
                                            track system.id
                                        ) {
                                            <a
                                                class="hover:bg-base-200 focus-visible:bg-base-200 flex min-h-14 items-center px-4 leading-tight outline-none"
                                                [routerLink]="[
                                                    '/systems',
                                                    system.id,
                                                ]"
                                            >
                                                <div
                                                    class="flex h-full min-w-0 items-center space-x-3 py-1"
                                                >
                                                    <icon
                                                        class="text-base-content/50 text-xl"
                                                    >
                                                        meeting_room
                                                    </icon>
                                                    <div
                                                        class="flex min-w-0 flex-col justify-center leading-tight"
                                                    >
                                                        <div
                                                            class="text-base-content truncate text-sm font-medium"
                                                        >
                                                            {{
                                                                system.display_name ||
                                                                    system.name
                                                            }}
                                                        </div>
                                                        <div
                                                            class="text-base-content/40 font-mono text-[0.625rem]"
                                                        >
                                                            {{ system.id }}
                                                        </div>
                                                    </div>
                                                </div>
                                            </a>
                                        }
                                    </div>
                                } @else {
                                    <div
                                        class="text-base-content/50 flex min-w-72 items-center space-x-3 px-4 py-3 text-sm"
                                    >
                                        <icon class="text-xl">info</icon>
                                        <span>
                                            {{
                                                'DRIVERS.SYSTEM_COUNT'
                                                    | translate
                                                        : {
                                                              count: 0,
                                                          }
                                                        : 0
                                            }}
                                        </span>
                                    </div>
                                }
                            </div>
                        </ng-template>
                    </div>
                </ng-template>
            </section>
        </div>
    `, imports: [
      ProgressBarComponent,
      SpinnerComponent,
      TooltipDirective,
      FormFieldComponent,
      RouterModule,
      TranslatePipe,
      SimpleTableComponent,
      FormsModule,
      IconComponent,
      RouterModule,
      BindingDirective,
      CustomTooltipComponent
    ], styles: ["/* angular:styles/component:css;915bdc922be6600c;/home/runner/work/backoffice/backoffice/src/app/drivers/driver-devices.component.ts */\n:host {\n  height: 100%;\n  width: 100%;\n}\n[role=table] > div {\n  width: 100%;\n  min-width: 28rem;\n}\n/*# sourceMappingURL=driver-devices.component.css.map */\n"] }]
  }], null, { filter: [{ type: Input, args: [{ isSignal: true, alias: "filter", required: false }] }, { type: Output, args: ["filterChange"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DriverModulesComponent, { className: "DriverModulesComponent", filePath: "src/app/drivers/driver-devices.component.ts", lineNumber: 274 });
})();
export {
  DriverModulesComponent
};
//# debugId=061f7661-4b73-536a-9219-0d970f3f5f16
//# sourceMappingURL=chunk-SFODTOED.js.map
