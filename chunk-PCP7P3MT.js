import {
  ModuleRuntimeErrorsModalComponent
} from "./chunk-I6W3SL3N.js";
import {
  ItemTimestampsComponent
} from "./chunk-B5UR6NTE.js";
import {
  SettingsFormComponent
} from "./chunk-6Z65OREO.js";
import "./chunk-XG2UHBKE.js";
import "./chunk-XGPANFPL.js";
import {
  ModuleStateService
} from "./chunk-5ZNVV5LI.js";
import "./chunk-47DZKA3A.js";
import "./chunk-WIPCOUVN.js";
import "./chunk-S2SB26WJ.js";
import "./chunk-YU23UBXK.js";
import "./chunk-QCXUCRNS.js";
import "./chunk-CHA4OOP2.js";
import {
  CustomTooltipComponent
} from "./chunk-YEE5WZYT.js";
import {
  refocusIfLost
} from "./chunk-ZLI2MDQJ.js";
import "./chunk-TPDHL3PI.js";
import "./chunk-73ZIQ5ZT.js";
import {
  ActiveItemService
} from "./chunk-ISUGPP6Z.js";
import "./chunk-T4UC4IGR.js";
import "./chunk-I7FF7CU7.js";
import "./chunk-YMSLEYPF.js";
import "./chunk-6I4MOTJB.js";
import "./chunk-SYD47FWQ.js";
import "./chunk-GWY5SFIC.js";
import "./chunk-WKU6NAJG.js";
import "./chunk-MJKMSE2U.js";
import "./chunk-LNZW7QPO.js";
import "./chunk-5MHTSNXM.js";
import {
  SpinnerComponent
} from "./chunk-TLCQIXCX.js";
import "./chunk-EBMIEMLI.js";
import "./chunk-MNUUZ7A5.js";
import "./chunk-7JKRY253.js";
import {
  hasSupportRole
} from "./chunk-3FV4IYV2.js";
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
import "./chunk-L2Q22MKN.js";
import "./chunk-ZLNYX3MW.js";
import "./chunk-4DP4D7UR.js";
import {
  Dialog
} from "./chunk-SPYPJVZM.js";
import {
  TranslatePipe
} from "./chunk-LOVYFBPX.js";
import "./chunk-NH77SELP.js";
import "./chunk-6SNQLZ3Q.js";
import "./chunk-AWXRCAV3.js";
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
  ɵɵdeclareLet,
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
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵqueryAdvance,
  ɵɵreadContextLet,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstoreLet,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuerySignal
} from "./chunk-SS35FG4L.js";
import "./chunk-RQBZITXC.js";

// src/app/modules/module-about.component.ts
var _c0 = ["settings_section"];
var _c1 = (a0) => ["/drivers", a0];
var _c2 = (a0) => ["/systems", a0, "modules"];
var _c3 = (a0) => ["/admin", "edge", a0];
var _c4 = () => [];
function ModuleAboutComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 17);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "MODULES.NOTES"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.item.notes);
  }
}
function ModuleAboutComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 18);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "MODULES.IP_ADDRESS"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.item.ip);
  }
}
function ModuleAboutComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 18);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "MODULES.PORT_NUMBER"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.item.port);
  }
}
function ModuleAboutComponent_Conditional_6_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "code", 20);
    \u0275\u0275text(1, " TLS ");
    \u0275\u0275elementEnd();
  }
}
function ModuleAboutComponent_Conditional_6_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "code", 20);
    \u0275\u0275text(1, " UDP ");
    \u0275\u0275elementEnd();
  }
}
function ModuleAboutComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 19);
    \u0275\u0275conditionalCreate(4, ModuleAboutComponent_Conditional_6_Conditional_4_Template, 2, 0, "code", 20);
    \u0275\u0275conditionalCreate(5, ModuleAboutComponent_Conditional_6_Conditional_5_Template, 2, 0, "code", 20);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 3, "MODULES.PROTOCOL"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.item.tls ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.item.udp ? 5 : -1);
  }
}
function ModuleAboutComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "a", 21);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    const driver_value_r2 = \u0275\u0275readContextLet(7);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 3, "DRIVERS.SINGULAR"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(7, _c1, ctx_r0.item.driver_id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", driver_value_r2.name || "<" + \u0275\u0275pipeBind1(5, 5, "COMMON.BLANK_NAME") + ">", " ");
  }
}
function ModuleAboutComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "a", 21);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const system_value_r3 = \u0275\u0275readContextLet(9);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 3, "SYSTEMS.SINGULAR"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(5, _c2, system_value_r3.id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", system_value_r3.name, " ");
  }
}
function ModuleAboutComponent_Conditional_12_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 23);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275elementStart(2, "icon", 24);
    \u0275\u0275text(3, "info");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const edge_desc_template_r4 = \u0275\u0275reference(9);
    \u0275\u0275nextContext();
    const edge_value_r5 = \u0275\u0275readContextLet(11);
    \u0275\u0275property("hover", true)("backdrop", false)("content", edge_desc_template_r4);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 4, "COMMON.FIELD_DESCRIPTION") + ": " + edge_value_r5.description);
  }
}
function ModuleAboutComponent_Conditional_12_ng_template_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25)(1, "pre", 26);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const edge_value_r5 = \u0275\u0275readContextLet(11);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(edge_value_r5.description);
  }
}
function ModuleAboutComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 19)(4, "a", 21);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275element(6, "div", 22);
    \u0275\u0275conditionalCreate(7, ModuleAboutComponent_Conditional_12_Conditional_7_Template, 4, 6, "button", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, ModuleAboutComponent_Conditional_12_ng_template_8_Template, 3, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const edge_value_r5 = \u0275\u0275readContextLet(11);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 4, "COMMON.EDGE"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(6, _c3, edge_value_r5.id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", edge_value_r5.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(edge_value_r5.description ? 7 : -1);
  }
}
function ModuleAboutComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 27);
    \u0275\u0275listener("click", function ModuleAboutComponent_Conditional_14_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.viewErrors());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "MODULES.RUNTIME_ERRORS_VIEW"), " ");
  }
}
function ModuleAboutComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "icon");
    \u0275\u0275text(1, "play_arrow");
    \u0275\u0275elementEnd();
  }
}
function ModuleAboutComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-spinner", 10);
  }
}
function ModuleAboutComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "icon");
    \u0275\u0275text(1, "stop");
    \u0275\u0275elementEnd();
  }
}
function ModuleAboutComponent_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-spinner", 10);
  }
}
function ModuleAboutComponent_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 13, 1);
    \u0275\u0275element(2, "a-settings-form", 28);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    const other_settings_value_r7 = \u0275\u0275readContextLet(28);
    \u0275\u0275advance(2);
    \u0275\u0275property("id", ctx_r0.item.id)("merge", true)("settings", ctx_r0.settings())("merge_settings", other_settings_value_r7 || \u0275\u0275pureFunction0(4, _c4));
  }
}
function ModuleAboutComponent_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 14)(1, "p");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 29);
    \u0275\u0275listener("click", function ModuleAboutComponent_Conditional_30_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.retrySettings());
    });
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 4, "COMMON.SETTINGS_LOAD_ERROR"));
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-busy", ctx_r0.settings_retrying())("aria-disabled", ctx_r0.settings_retrying());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 6, "COMMON.RETRY"), " ");
  }
}
function ModuleAboutComponent_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275element(1, "app-spinner", 30);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 1, "MODULES.LOADING_SETTINGS"));
  }
}
var ModuleAboutComponent = class _ModuleAboutComponent {
  hasSupportRole = hasSupportRole;
  _service = inject(ModuleStateService);
  _dialog = inject(Dialog);
  _item_service = inject(ActiveItemService);
  /** Whether the settings failed to load */
  settings_error = this._item_service.settings_error;
  _settings_section = viewChild(
    "settings_section",
    ...ngDevMode ? [{ debugName: "_settings_section" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _injector = inject(Injector);
  /** Retry the settings. Focus moves from Retry to the settings that load. */
  async retrySettings() {
    if (!await this._item_service.retrySettings())
      return;
    refocusIfLost(this._injector, () => this._settings_section()?.nativeElement);
  }
  settings_retrying = this._item_service.settings_retrying;
  /** Driver for the active item */
  driver = this._service.driver;
  /** Control System for the active item */
  system = this._service.system;
  /** Edge node for the active item */
  edge = this._service.edge;
  /** List of settings for associated modules, drivers and zones */
  other_settings = this._service.associated_settings;
  /** Whether module is being stopped */
  stopping = signal(
    false,
    ...ngDevMode ? [{ debugName: "stopping" }] : (
      /* istanbul ignore next */
      []
    )
  );
  settings = this._service.settings;
  get item() {
    return this._service.active_item;
  }
  async toggleModuleState() {
    this.stopping.set(true);
    await this._service.toggleModuleState();
    this.stopping.set(false);
  }
  viewErrors() {
    this._dialog.open(ModuleRuntimeErrorsModalComponent, { data: this.item.id });
  }
  static \u0275fac = function ModuleAboutComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ModuleAboutComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ModuleAboutComponent, selectors: [["module-about"]], viewQuery: function ModuleAboutComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx._settings_section, _c0, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance();
    }
  }, decls: 32, vars: 30, consts: [["edge_desc_template", ""], ["settings_section", ""], [1, "p-4"], [1, "flex", "flex-col", "gap-2"], [1, "border-base-200", "grid", "flex-1", "gap-2", "rounded-sm", "border", "p-4"], [3, "created_at", "updated_at"], ["btn", "", "ripple", "", 1, "col-span-2", "flex", "w-full", "items-center"], [1, "border-base-200", "flex", "gap-2", "rounded-xl", "border", "p-2"], [1, "flex-1", "p-2", "text-lg", "font-medium"], ["icon", "", "default", "", "start", "", "ripple", "", 3, "click", "disabled", "appTooltip"], ["diameter", "32"], ["icon", "", "default", "", "error", "", "stop", "", "ripple", "", 3, "click", "disabled", "appTooltip"], [1, "my-4"], ["tabindex", "-1", 1, "outline-none", "focus-visible:outline-2", "focus-visible:outline-offset-2", "focus-visible:outline-solid"], ["role", "alert", 1, "flex", "flex-col", "items-center", "gap-4", "p-8"], [1, "m-auto", "flex", "flex-col", "items-center", "justify-center", "p-8"], [1, "flex", "items-center", "text-sm", "font-medium"], [1, "select-text"], [1, "mono", "select-text"], [1, "flex", "items-center"], [1, "bg-success", "text-base-100", "select-text"], [1, "truncate", "underline", "select-text", 3, "routerLink"], [1, "w-px", "flex-1"], ["icon", "", "type", "button", "customTooltip", "", "yPosition", "top", "xPosition", "center", 3, "hover", "backdrop", "content"], [1, "border-base-200", "rounded-full", "border"], [1, "border-base-200", "bg-base-100", "pointer-events-none", "max-w-[24rem]", "rounded-sm", "border", "p-2", "shadow-sm"], [1, "bg-base-200", "overflow-hidden", "rounded-xl", "p-2", "text-sm"], ["btn", "", "ripple", "", 1, "col-span-2", "flex", "w-full", "items-center", 3, "click"], [3, "id", "merge", "settings", "merge_settings"], ["btn", "", "type", "button", 3, "click"], ["diameter", "48", 1, "mb-4"]], template: function ModuleAboutComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 2)(1, "section", 3)(2, "div", 4);
      \u0275\u0275conditionalCreate(3, ModuleAboutComponent_Conditional_3_Template, 5, 4);
      \u0275\u0275conditionalCreate(4, ModuleAboutComponent_Conditional_4_Template, 5, 4);
      \u0275\u0275conditionalCreate(5, ModuleAboutComponent_Conditional_5_Template, 5, 4);
      \u0275\u0275conditionalCreate(6, ModuleAboutComponent_Conditional_6_Template, 6, 5);
      \u0275\u0275declareLet(7);
      \u0275\u0275conditionalCreate(8, ModuleAboutComponent_Conditional_8_Template, 6, 9);
      \u0275\u0275declareLet(9);
      \u0275\u0275conditionalCreate(10, ModuleAboutComponent_Conditional_10_Template, 5, 7);
      \u0275\u0275declareLet(11);
      \u0275\u0275conditionalCreate(12, ModuleAboutComponent_Conditional_12_Template, 10, 8);
      \u0275\u0275element(13, "item-timestamps", 5);
      \u0275\u0275conditionalCreate(14, ModuleAboutComponent_Conditional_14_Template, 3, 3, "button", 6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "div", 7)(16, "h3", 8);
      \u0275\u0275text(17);
      \u0275\u0275pipe(18, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "button", 9);
      \u0275\u0275pipe(20, "translate");
      \u0275\u0275listener("click", function ModuleAboutComponent_Template_button_click_19_listener() {
        return ctx.toggleModuleState();
      });
      \u0275\u0275conditionalCreate(21, ModuleAboutComponent_Conditional_21_Template, 2, 0, "icon")(22, ModuleAboutComponent_Conditional_22_Template, 1, 0, "app-spinner", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "button", 11);
      \u0275\u0275pipe(24, "translate");
      \u0275\u0275listener("click", function ModuleAboutComponent_Template_button_click_23_listener() {
        return ctx.toggleModuleState();
      });
      \u0275\u0275conditionalCreate(25, ModuleAboutComponent_Conditional_25_Template, 2, 0, "icon")(26, ModuleAboutComponent_Conditional_26_Template, 1, 0, "app-spinner", 10);
      \u0275\u0275elementEnd()()();
      \u0275\u0275element(27, "hr", 12);
      \u0275\u0275declareLet(28);
      \u0275\u0275conditionalCreate(29, ModuleAboutComponent_Conditional_29_Template, 3, 5, "section", 13)(30, ModuleAboutComponent_Conditional_30_Template, 7, 8, "div", 14)(31, ModuleAboutComponent_Conditional_31_Template, 5, 3, "div", 15);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275styleProp("grid-template-columns", "4.5rem auto");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.item.notes ? 3 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.item.ip ? 4 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.item.port > 1 ? 5 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.item.tls || ctx.item.udp ? 6 : -1);
      \u0275\u0275advance();
      const driver_value_r9 = \u0275\u0275storeLet(ctx.driver());
      \u0275\u0275advance();
      \u0275\u0275conditional(driver_value_r9 ? 8 : -1);
      \u0275\u0275advance();
      const system_value_r10 = \u0275\u0275storeLet(ctx.system());
      \u0275\u0275advance();
      \u0275\u0275conditional(system_value_r10 ? 10 : -1);
      \u0275\u0275advance();
      const edge_value_r11 = \u0275\u0275storeLet(ctx.edge());
      \u0275\u0275advance();
      \u0275\u0275conditional(edge_value_r11 ? 12 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("created_at", ctx.item.created_at)("updated_at", ctx.item.updated_at);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.item.has_runtime_error && ctx.hasSupportRole() ? 14 : -1);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 23, "MODULES.CONTROLS"), " ");
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.item.running || ctx.stopping())("appTooltip", \u0275\u0275pipeBind1(20, 25, "SYSTEMS.START"));
      \u0275\u0275advance(2);
      \u0275\u0275conditional(!ctx.stopping() ? 21 : 22);
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", !ctx.item.running || ctx.stopping())("appTooltip", \u0275\u0275pipeBind1(24, 27, "SYSTEMS.STOP"));
      \u0275\u0275advance(2);
      \u0275\u0275conditional(!ctx.stopping() ? 25 : 26);
      \u0275\u0275advance(3);
      const other_settings_value_r12 = \u0275\u0275storeLet(ctx.other_settings());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.settings() && other_settings_value_r12 ? 29 : ctx.settings_error() ? 30 : 31);
    }
  }, dependencies: [
    SpinnerComponent,
    TooltipDirective,
    ItemTimestampsComponent,
    SettingsFormComponent,
    CustomTooltipComponent,
    IconComponent,
    RouterModule,
    RouterLink,
    TranslatePipe
  ], styles: ["\n[_nghost-%COMP%] {\n  height: 100%;\n  width: 100%;\n}\nlabel[_ngcontent-%COMP%] {\n  width: 4rem;\n}\n/*# sourceMappingURL=module-about.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ModuleAboutComponent, [{
    type: Component,
    args: [{ selector: "module-about", template: `
        <div class="p-4">
            <section class="flex flex-col gap-2">
                <div
                    class="border-base-200 grid flex-1 gap-2 rounded-sm border p-4"
                    [style.gridTemplateColumns]="'4.5rem auto'"
                >
                    @if (item.notes) {
                        <div class="flex items-center text-sm font-medium">
                            {{ 'MODULES.NOTES' | translate }}
                        </div>
                        <div class="select-text">{{ item.notes }}</div>
                    }
                    @if (item.ip) {
                        <div class="flex items-center text-sm font-medium">
                            {{ 'MODULES.IP_ADDRESS' | translate }}
                        </div>
                        <div class="mono select-text">{{ item.ip }}</div>
                    }
                    @if (item.port > 1) {
                        <div class="flex items-center text-sm font-medium">
                            {{ 'MODULES.PORT_NUMBER' | translate }}
                        </div>
                        <div class="mono select-text">{{ item.port }}</div>
                    }
                    @if (item.tls || item.udp) {
                        <div class="flex items-center text-sm font-medium">
                            {{ 'MODULES.PROTOCOL' | translate }}
                        </div>
                        <div class="flex items-center">
                            @if (item.tls) {
                                <code
                                    class="bg-success text-base-100 select-text"
                                >
                                    TLS
                                </code>
                            }
                            @if (item.udp) {
                                <code
                                    class="bg-success text-base-100 select-text"
                                >
                                    UDP
                                </code>
                            }
                        </div>
                    }
                    @let driver_value = driver();
                    @if (driver_value) {
                        <div class="flex items-center text-sm font-medium">
                            {{ 'DRIVERS.SINGULAR' | translate }}
                        </div>
                        <a
                            class="truncate underline select-text"
                            [routerLink]="['/drivers', item.driver_id]"
                        >
                            {{
                                driver_value.name ||
                                    '&lt;' +
                                        ('COMMON.BLANK_NAME' | translate) +
                                        '&gt;'
                            }}
                        </a>
                    }
                    @let system_value = system();
                    @if (system_value) {
                        <div class="flex items-center text-sm font-medium">
                            {{ 'SYSTEMS.SINGULAR' | translate }}
                        </div>
                        <a
                            class="truncate underline select-text"
                            [routerLink]="[
                                '/systems',
                                system_value.id,
                                'modules',
                            ]"
                        >
                            {{ system_value.name }}
                        </a>
                    }
                    @let edge_value = edge();
                    @if (edge_value) {
                        <div class="flex items-center text-sm font-medium">
                            {{ 'COMMON.EDGE' | translate }}
                        </div>
                        <div class="flex items-center">
                            <a
                                class="truncate underline select-text"
                                [routerLink]="['/admin', 'edge', edge_value.id]"
                            >
                                {{ edge_value.name }}
                            </a>
                            <div class="w-px flex-1"></div>
                            <!-- The hover panel is not read aloud, so the name holds the text -->
                            @if (edge_value.description) {
                                <button
                                    icon
                                    type="button"
                                    customTooltip
                                    [hover]="true"
                                    [backdrop]="false"
                                    [content]="edge_desc_template"
                                    yPosition="top"
                                    xPosition="center"
                                    [attr.aria-label]="
                                        ('COMMON.FIELD_DESCRIPTION'
                                            | translate) +
                                        ': ' +
                                        edge_value.description
                                    "
                                >
                                    <icon
                                        class="border-base-200 rounded-full border"
                                        >info</icon
                                    >
                                </button>
                            }
                        </div>
                        <ng-template #edge_desc_template>
                            <div
                                class="border-base-200 bg-base-100 pointer-events-none max-w-[24rem] rounded-sm border p-2 shadow-sm"
                            >
                                <pre
                                    class="bg-base-200 overflow-hidden rounded-xl p-2 text-sm"
                                    >{{ edge_value.description }}</pre
                                >
                            </div>
                        </ng-template>
                    }
                    <item-timestamps
                        [created_at]="item.created_at"
                        [updated_at]="item.updated_at"
                    />
                    @if (item.has_runtime_error && hasSupportRole()) {
                        <button
                            btn
                            ripple
                            class="col-span-2 flex w-full items-center"
                            (click)="viewErrors()"
                        >
                            {{ 'MODULES.RUNTIME_ERRORS_VIEW' | translate }}
                        </button>
                    }
                </div>
                <div class="border-base-200 flex gap-2 rounded-xl border p-2">
                    <h3 class="flex-1 p-2 text-lg font-medium">
                        {{ 'MODULES.CONTROLS' | translate }}
                    </h3>
                    <button
                        icon
                        default
                        start
                        ripple
                        [disabled]="item.running || stopping()"
                        (click)="toggleModuleState()"
                        [appTooltip]="'SYSTEMS.START' | translate"
                    >
                        @if (!stopping()) {
                            <icon>play_arrow</icon>
                        } @else {
                            <app-spinner diameter="32" />
                        }
                    </button>
                    <button
                        icon
                        default
                        error
                        stop
                        ripple
                        [disabled]="!item.running || stopping()"
                        (click)="toggleModuleState()"
                        [appTooltip]="'SYSTEMS.STOP' | translate"
                    >
                        @if (!stopping()) {
                            <icon>stop</icon>
                        } @else {
                            <app-spinner diameter="32" />
                        }
                    </button>
                </div>
            </section>
            <hr class="my-4" />
            @let other_settings_value = other_settings();
            @if (settings() && other_settings_value) {
                <section
                    #settings_section
                    tabindex="-1"
                    class="outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid"
                >
                    <a-settings-form
                        [id]="item.id"
                        [merge]="true"
                        [settings]="settings()"
                        [merge_settings]="other_settings_value || []"
                    />
                </section>
            } @else if (settings_error()) {
                <div role="alert" class="flex flex-col items-center gap-4 p-8">
                    <p>{{ 'COMMON.SETTINGS_LOAD_ERROR' | translate }}</p>
                    <button
                        btn
                        type="button"
                        [attr.aria-busy]="settings_retrying()"
                        [attr.aria-disabled]="settings_retrying()"
                        (click)="retrySettings()"
                    >
                        {{ 'COMMON.RETRY' | translate }}
                    </button>
                </div>
            } @else {
                <div
                    class="m-auto flex flex-col items-center justify-center p-8"
                >
                    <app-spinner class="mb-4" diameter="48" />
                    <p>{{ 'MODULES.LOADING_SETTINGS' | translate }}</p>
                </div>
            }
        </div>
    `, imports: [
      SpinnerComponent,
      TooltipDirective,
      ItemTimestampsComponent,
      TranslatePipe,
      SettingsFormComponent,
      CustomTooltipComponent,
      IconComponent,
      RouterModule
    ], styles: ["/* angular:styles/component:css;6048d6d37bc3f21c;/home/runner/work/backoffice/backoffice/src/app/modules/module-about.component.ts */\n:host {\n  height: 100%;\n  width: 100%;\n}\nlabel {\n  width: 4rem;\n}\n/*# sourceMappingURL=module-about.component.css.map */\n"] }]
  }], null, { _settings_section: [{ type: ViewChild, args: ["settings_section", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ModuleAboutComponent, { className: "ModuleAboutComponent", filePath: "src/app/modules/module-about.component.ts", lineNumber: 268 });
})();
export {
  ModuleAboutComponent
};
//# debugId=cf7ebe83-4745-5501-9068-aad25859b375
//# sourceMappingURL=chunk-PCP7P3MT.js.map
