import {
  CdkMenu,
  CdkMenuItem,
  CdkMenuTrigger
} from "./chunk-Z6TVUBN3.js";
import {
  ActiveItemService
} from "./chunk-B6M6BTG4.js";
import "./chunk-T4UC4IGR.js";
import "./chunk-I7FF7CU7.js";
import "./chunk-YMSLEYPF.js";
import "./chunk-C6DGWTEJ.js";
import "./chunk-GWY5SFIC.js";
import "./chunk-WKU6NAJG.js";
import "./chunk-LNZW7QPO.js";
import {
  copyText
} from "./chunk-EBMIEMLI.js";
import "./chunk-MNUUZ7A5.js";
import "./chunk-7JKRY253.js";
import "./chunk-3FV4IYV2.js";
import "./chunk-7IWEKDQ7.js";
import "./chunk-2ULLNPDE.js";
import "./chunk-3LEOF4YV.js";
import "./chunk-XCGD35EN.js";
import "./chunk-L5MX3V64.js";
import "./chunk-XHA3ZRWQ.js";
import "./chunk-ZQCGAG5H.js";
import "./chunk-KKZJTZNE.js";
import "./chunk-GHADS22E.js";
import "./chunk-OTF7M54K.js";
import "./chunk-L2Q22MKN.js";
import "./chunk-ZLNYX3MW.js";
import "./chunk-SPYPJVZM.js";
import {
  TranslatePipe
} from "./chunk-LOVYFBPX.js";
import {
  i18n
} from "./chunk-NH77SELP.js";
import "./chunk-6SNQLZ3Q.js";
import {
  PlaceDriverRole
} from "./chunk-AWXRCAV3.js";
import {
  cleanObject,
  downloadFile,
  jsonToCsv
} from "./chunk-RLM3T7XG.js";
import {
  IconComponent
} from "./chunk-C53DEHYR.js";
import "./chunk-DJYN7XWB.js";
import {
  TooltipDirective
} from "./chunk-TELGIODZ.js";
import {
  MENU_POSITIONS
} from "./chunk-4IYQH6AG.js";
import "./chunk-644V7FIB.js";
import "./chunk-RICEPD7D.js";
import {
  Component,
  Input,
  inject,
  input,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-SS35FG4L.js";
import {
  __spreadValues
} from "./chunk-RQBZITXC.js";

// src/app/ui/item-details.component.ts
var _c0 = (a0) => ({ name: a0 });
var _forTrack0 = ($index, $item) => $item.label;
function ItemDetailsComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.driver_type, " ");
  }
}
function ItemDetailsComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.domain, " ");
  }
}
function ItemDetailsComponent_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tag_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", tag_r2, " ");
  }
}
function ItemDetailsComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("bg-success!", ctx_r0.item()?.running)("text-success-content!", ctx_r0.item()?.running);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 5, ctx_r0.item()?.running ? "COMMON.ONLINE" : "COMMON.OFFLINE"), " ");
  }
}
function ItemDetailsComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("appTooltip", ctx_r0.item()?.edge_id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "COMMON.EDGE"), " ");
  }
}
function ItemDetailsComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11)(1, "icon");
    \u0275\u0275text(2, "lock");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 14);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 1, "COMMON.SECURE"), " ");
  }
}
function ItemDetailsComponent_ng_template_18_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 20);
    \u0275\u0275listener("click", function ItemDetailsComponent_ng_template_18_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.editItem());
    });
    \u0275\u0275elementStart(1, "icon", 19);
    \u0275\u0275text(2, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 21);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 22);
    \u0275\u0275text(7, "Alt \u21E7 E");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(5, 1, "COMMON.EDIT_TYPE", \u0275\u0275pureFunction1(4, _c0, ctx_r0.type())), " ");
  }
}
function ItemDetailsComponent_ng_template_18_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 18);
    \u0275\u0275listener("click", function ItemDetailsComponent_ng_template_18_Conditional_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.newFromItem());
    });
    \u0275\u0275elementStart(1, "icon", 19);
    \u0275\u0275text(2, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(5, 1, "COMMON.CREATE_FROM_TYPE", \u0275\u0275pureFunction1(4, _c0, ctx_r0.type())), " ");
  }
}
function ItemDetailsComponent_ng_template_18_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 18);
    \u0275\u0275listener("click", function ItemDetailsComponent_ng_template_18_Conditional_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.duplicateItem());
    });
    \u0275\u0275elementStart(1, "icon", 19);
    \u0275\u0275text(2, "call_split");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(5, 1, "COMMON.DUPLICATE_TYPE", \u0275\u0275pureFunction1(4, _c0, ctx_r0.type())), " ");
  }
}
function ItemDetailsComponent_ng_template_18_For_11_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r8.keycap);
  }
}
function ItemDetailsComponent_ng_template_18_For_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 18);
    \u0275\u0275listener("click", function ItemDetailsComponent_ng_template_18_For_11_Template_button_click_0_listener() {
      const item_r8 = \u0275\u0275restoreView(_r7).$implicit;
      return \u0275\u0275resetView(item_r8.action());
    });
    \u0275\u0275elementStart(1, "icon", 19);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 21);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, ItemDetailsComponent_ng_template_18_For_11_Conditional_6_Template, 2, 1, "span", 23);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r8 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275classProp("text-error", item_r8.destructive);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r8.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 5, item_r8.label), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(item_r8.keycap ? 6 : -1);
  }
}
function ItemDetailsComponent_ng_template_18_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 18);
    \u0275\u0275listener("click", function ItemDetailsComponent_ng_template_18_Conditional_12_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.deleteItem());
    });
    \u0275\u0275elementStart(1, "icon", 24);
    \u0275\u0275text(2, "delete");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 21);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 23);
    \u0275\u0275text(7, "\u2326");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(5, 1, "COMMON.DELETE_TYPE", \u0275\u0275pureFunction1(4, _c0, ctx_r0.type())), " ");
  }
}
function ItemDetailsComponent_ng_template_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275conditionalCreate(1, ItemDetailsComponent_ng_template_18_Conditional_1_Template, 8, 6, "button", 16);
    \u0275\u0275conditionalCreate(2, ItemDetailsComponent_ng_template_18_Conditional_2_Template, 6, 6, "button", 17);
    \u0275\u0275conditionalCreate(3, ItemDetailsComponent_ng_template_18_Conditional_3_Template, 6, 6, "button", 17);
    \u0275\u0275elementStart(4, "button", 18);
    \u0275\u0275listener("click", function ItemDetailsComponent_ng_template_18_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.exportAsTSV());
    });
    \u0275\u0275elementStart(5, "icon", 19);
    \u0275\u0275text(6, "download");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div");
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(10, ItemDetailsComponent_ng_template_18_For_11_Template, 7, 7, "button", 17, _forTrack0);
    \u0275\u0275conditionalCreate(12, ItemDetailsComponent_ng_template_18_Conditional_12_Template, 8, 6, "button", 17);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.canMutate(4) ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.canCopy() ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.canCopy(true) ? 3 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(9, 5, "COMMON.EXPORT_TYPE_AS_TSV", \u0275\u0275pureFunction1(8, _c0, ctx_r0.type())), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.extra_actions());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.canMutate(8) ? 12 : -1);
  }
}
var ItemDetailsComponent = class _ItemDetailsComponent {
  /** Menu positions with a gap from the trigger */
  menu_positions = MENU_POSITIONS;
  _service = inject(ActiveItemService);
  type = input(
    "system",
    ...ngDevMode ? [{ debugName: "type" }] : (
      /* istanbul ignore next */
      []
    )
  );
  item = input(
    void 0,
    ...ngDevMode ? [{ debugName: "item" }] : (
      /* istanbul ignore next */
      []
    )
  );
  extra_actions = input(
    [],
    ...ngDevMode ? [{ debugName: "extra_actions" }] : (
      /* istanbul ignore next */
      []
    )
  );
  canMutate = (permission) => this._service.canMutate(permission);
  canCopy = (duplicate = false) => this._service.canCopy(duplicate);
  copyID = () => {
    void copyText(this.item()?.id || "", i18n("COMMON.COPIED_ID"));
  };
  /** Open modal to edit the active item */
  editItem = () => this._service.edit();
  /** Delete the active item */
  deleteItem = () => this._service.delete();
  /** Duplicate the active item */
  duplicateItem = () => this._service.duplicate();
  /** Create a new item using the current as a template */
  newFromItem = () => this._service.create(void 0, true);
  get domain() {
    return this.item()?.domain || "";
  }
  get tags() {
    return this.item()?.tags || [];
  }
  get driver_type() {
    const item = this.item();
    if (typeof item?.role !== "number")
      return "";
    switch (item?.role) {
      case PlaceDriverRole.Device:
        return i18n("DRIVERS.DEVICE");
      case PlaceDriverRole.SSH:
        return i18n("DRIVERS.SSH");
      case PlaceDriverRole.Service:
        return i18n("DRIVERS.SERVICE");
      case PlaceDriverRole.Websocket:
        return i18n("DRIVERS.WEBSOCKET");
    }
    return i18n("DRIVERS.LOGIC");
  }
  /**
   * Export the active item as a CSV
   */
  exportAsTSV() {
    const item = cleanObject(__spreadValues({}, this.item()), [
      void 0,
      null,
      ""
    ]);
    const filename = `${(item?.name).toLowerCase().split(" ").join("_")}.${this.type()}.tsv`;
    const ignore_keys = [
      "module_list",
      "settings",
      "_type",
      "version",
      "created_at"
    ];
    const csv_data = jsonToCsv([item], Object.keys(item).filter((key) => ignore_keys.indexOf(key) < 0), "	");
    downloadFile(filename, csv_data);
  }
  static \u0275fac = function ItemDetailsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ItemDetailsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ItemDetailsComponent, selectors: [["item-details"]], inputs: { type: [1, "type"], item: [1, "item"], extra_actions: [1, "extra_actions"] }, decls: 20, vars: 12, consts: [["action_menu", ""], [1, "flex", "items-center", "justify-between", "gap-2", "px-4", "py-2"], [1, "flex", "max-h-[24dvh]", "min-w-0", "flex-col", "gap-1.5", "overflow-auto", "wrap-anywhere"], ["name", "", 1, "shrink-0", "text-xl", "font-medium", "select-text", "sm:text-2xl"], [1, "flex", "shrink-0", "flex-wrap", "items-center", "gap-1.5"], [1, "mono", "max-w-full", "truncate", "text-xs", "opacity-75", 3, "click"], [1, "bg-info", "text-info-content", "rounded-xl", "px-2", "py-1", "text-xs"], [1, "mono", "bg-info", "text-info-content", "rounded-xl", "px-2", "py-1", "text-xs"], [1, "bg-info", "text-info-content", "rounded-xl", "px-2", "py-1", "text-xs", "uppercase"], [1, "bg-error", "text-error-content", "rounded-xl", "px-2", "py-1", "text-xs", 3, "bg-success!", "text-success-content!"], [1, "bg-info", "text-info-content", "rounded-xl", "px-2", "py-1", "text-xs", 3, "appTooltip"], [1, "bg-success", "text-success-content", "flex", "items-center", "space-x-2", "rounded-xl", "px-2", "py-1", "text-xs"], ["icon", "", "default", "", "ripple", "", 3, "cdkMenuTriggerFor", "cdkMenuPosition"], [1, "bg-error", "text-error-content", "rounded-xl", "px-2", "py-1", "text-xs"], [1, "text"], ["cdkMenu", "", 1, "w-88", "max-w-[calc(100vw-2rem)]"], ["cdkMenuItem", "", "aria-keyshortcuts", "Alt+Shift+E", 1, "flex", "items-center", "space-x-2"], ["cdkMenuItem", "", 1, "flex", "items-center", "space-x-2"], ["cdkMenuItem", "", 1, "flex", "items-center", "space-x-2", 3, "click"], [1, "text-2xl"], ["cdkMenuItem", "", "aria-keyshortcuts", "Alt+Shift+E", 1, "flex", "items-center", "space-x-2", 3, "click"], [1, "flex-1"], ["aria-hidden", "true", 1, "keycap"], [1, "keycap"], [1, "text-error", "text-2xl"]], template: function ItemDetailsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "div", 3);
      \u0275\u0275text(3);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "div", 4)(5, "button", 5);
      \u0275\u0275listener("click", function ItemDetailsComponent_Template_button_click_5_listener() {
        return ctx.copyID();
      });
      \u0275\u0275text(6);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(7, ItemDetailsComponent_Conditional_7_Template, 2, 1, "div", 6);
      \u0275\u0275conditionalCreate(8, ItemDetailsComponent_Conditional_8_Template, 2, 1, "div", 7);
      \u0275\u0275repeaterCreate(9, ItemDetailsComponent_For_10_Template, 2, 1, "div", 8, \u0275\u0275repeaterTrackByIndex);
      \u0275\u0275conditionalCreate(11, ItemDetailsComponent_Conditional_11_Template, 3, 7, "div", 9);
      \u0275\u0275conditionalCreate(12, ItemDetailsComponent_Conditional_12_Template, 3, 4, "div", 10);
      \u0275\u0275conditionalCreate(13, ItemDetailsComponent_Conditional_13_Template, 6, 3, "div", 11);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(14, "button", 12);
      \u0275\u0275pipe(15, "translate");
      \u0275\u0275elementStart(16, "icon");
      \u0275\u0275text(17, "more_vert");
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(18, ItemDetailsComponent_ng_template_18_Template, 13, 10, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    }
    if (rf & 2) {
      const action_menu_r10 = \u0275\u0275reference(19);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", ctx.item()?.display_name || ctx.item()?.custom_name || ctx.item()?.name || "<Unnamed>", " ");
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", ctx.item()?.id, " ");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.driver_type ? 7 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.domain ? 8 : -1);
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.tags);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.item()?.running !== null && ctx.item()?.running !== void 0 ? 11 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.item()?.edge_id ? 12 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.item()?.tls ? 13 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("cdkMenuTriggerFor", action_menu_r10)("cdkMenuPosition", ctx.menu_positions);
      \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(15, 10, "COMMON.MORE_ACTIONS"));
    }
  }, dependencies: [
    TooltipDirective,
    IconComponent,
    CdkMenu,
    CdkMenuItem,
    CdkMenuTrigger,
    TranslatePipe
  ], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ItemDetailsComponent, [{
    type: Component,
    args: [{ selector: "item-details", template: `
        <div class="flex items-center justify-between gap-2 px-4 py-2">
            <div
                class="flex max-h-[24dvh] min-w-0 flex-col gap-1.5 overflow-auto wrap-anywhere"
            >
                <div
                    name
                    class="shrink-0 text-xl font-medium select-text sm:text-2xl"
                >
                    {{
                        item()?.display_name ||
                            item()?.custom_name ||
                            item()?.name ||
                            '&lt;Unnamed&gt;'
                    }}
                </div>
                <div class="flex shrink-0 flex-wrap items-center gap-1.5">
                    <button
                        class="mono max-w-full truncate text-xs opacity-75"
                        (click)="copyID()"
                    >
                        {{ item()?.id }}
                    </button>
                    @if (driver_type) {
                        <div
                            class="bg-info text-info-content rounded-xl px-2 py-1 text-xs"
                        >
                            {{ driver_type }}
                        </div>
                    }
                    @if (domain) {
                        <div
                            class="mono bg-info text-info-content rounded-xl px-2 py-1 text-xs"
                        >
                            {{ domain }}
                        </div>
                    }
                    @for (tag of tags; track $index) {
                        <div
                            class="bg-info text-info-content rounded-xl px-2 py-1 text-xs uppercase"
                        >
                            {{ tag }}
                        </div>
                    }
                    @if (
                        item()?.running !== null &&
                        item()?.running !== undefined
                    ) {
                        <div
                            class="bg-error text-error-content rounded-xl px-2 py-1 text-xs"
                            [class.bg-success!]="item()?.running"
                            [class.text-success-content!]="item()?.running"
                        >
                            {{
                                (item()?.running
                                    ? 'COMMON.ONLINE'
                                    : 'COMMON.OFFLINE'
                                ) | translate
                            }}
                        </div>
                    }
                    @if (item()?.edge_id) {
                        <div
                            class="bg-info text-info-content rounded-xl px-2 py-1 text-xs"
                            [appTooltip]="item()?.edge_id"
                        >
                            {{ 'COMMON.EDGE' | translate }}
                        </div>
                    }
                    @if (item()?.tls) {
                        <div
                            class="bg-success text-success-content flex items-center space-x-2 rounded-xl px-2 py-1 text-xs"
                        >
                            <icon>lock</icon>
                            <div class="text">
                                {{ 'COMMON.SECURE' | translate }}
                            </div>
                        </div>
                    }
                </div>
            </div>
            <button
                icon
                default
                ripple
                [cdkMenuTriggerFor]="action_menu"
                [cdkMenuPosition]="menu_positions"
                [attr.aria-label]="'COMMON.MORE_ACTIONS' | translate"
            >
                <icon>more_vert</icon>
            </button>
        </div>
        <ng-template #action_menu>
            <div cdkMenu class="w-88 max-w-[calc(100vw-2rem)]">
                @if (canMutate(4)) {
                    <button
                        cdkMenuItem
                        class="flex items-center space-x-2"
                        aria-keyshortcuts="Alt+Shift+E"
                        (click)="editItem()"
                    >
                        <icon class="text-2xl">edit</icon>
                        <div class="flex-1">
                            {{
                                'COMMON.EDIT_TYPE' | translate: { name: type() }
                            }}
                        </div>
                        <span class="keycap" aria-hidden="true">Alt \u21E7 E</span>
                    </button>
                }
                @if (canCopy()) {
                    <button
                        cdkMenuItem
                        class="flex items-center space-x-2"
                        (click)="newFromItem()"
                    >
                        <icon class="text-2xl">add</icon>
                        <div>
                            {{
                                'COMMON.CREATE_FROM_TYPE'
                                    | translate: { name: type() }
                            }}
                        </div>
                    </button>
                }
                @if (canCopy(true)) {
                    <button
                        cdkMenuItem
                        class="flex items-center space-x-2"
                        (click)="duplicateItem()"
                    >
                        <icon class="text-2xl">call_split</icon>
                        <div>
                            {{
                                'COMMON.DUPLICATE_TYPE'
                                    | translate: { name: type() }
                            }}
                        </div>
                    </button>
                }
                <button
                    cdkMenuItem
                    class="flex items-center space-x-2"
                    (click)="exportAsTSV()"
                >
                    <icon class="text-2xl">download</icon>
                    <div>
                        {{
                            'COMMON.EXPORT_TYPE_AS_TSV'
                                | translate: { name: type() }
                        }}
                    </div>
                </button>
                @for (item of extra_actions(); track item.label) {
                    <button
                        cdkMenuItem
                        class="flex items-center space-x-2"
                        (click)="item.action()"
                    >
                        <icon
                            class="text-2xl"
                            [class.text-error]="item.destructive"
                            >{{ item.icon }}</icon
                        >
                        <div class="flex-1">
                            {{ item.label | translate }}
                        </div>
                        @if (item.keycap) {
                            <span class="keycap">{{ item.keycap }}</span>
                        }
                    </button>
                }
                @if (canMutate(8)) {
                    <button
                        cdkMenuItem
                        class="flex items-center space-x-2"
                        (click)="deleteItem()"
                    >
                        <icon class="text-error text-2xl">delete</icon>
                        <div class="flex-1">
                            {{
                                'COMMON.DELETE_TYPE'
                                    | translate: { name: type() }
                            }}
                        </div>
                        <span class="keycap">\u2326</span>
                    </button>
                }
            </div>
        </ng-template>
    `, imports: [
      TooltipDirective,
      IconComponent,
      TranslatePipe,
      CdkMenu,
      CdkMenuItem,
      CdkMenuTrigger
    ] }]
  }], null, { type: [{ type: Input, args: [{ isSignal: true, alias: "type", required: false }] }], item: [{ type: Input, args: [{ isSignal: true, alias: "item", required: false }] }], extra_actions: [{ type: Input, args: [{ isSignal: true, alias: "extra_actions", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ItemDetailsComponent, { className: "ItemDetailsComponent", filePath: "src/app/ui/item-details.component.ts", lineNumber: 238 });
})();
export {
  ItemDetailsComponent
};
//# debugId=f900b563-1af8-5648-8c7d-7afebee24302
//# sourceMappingURL=chunk-TOV55HS2.js.map
