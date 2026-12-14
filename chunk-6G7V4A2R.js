import {
  DebugOutputComponent,
  SidebarMenuComponent,
  mediaQuery
} from "./chunk-C2PGTTRV.js";
import {
  PlaceDebugService
} from "./chunk-HECKRJ5Z.js";
import {
  ItemListLabelComponent
} from "./chunk-ESVCDUUH.js";
import {
  AdminDomainSelectComponent
} from "./chunk-OYRQAGIW.js";
import {
  refocusIfLost
} from "./chunk-ZLI2MDQJ.js";
import {
  VirtualScrollComponent
} from "./chunk-S7VEF5F4.js";
import {
  ActiveItemService,
  USER_DOMAIN_KEY
} from "./chunk-B6M6BTG4.js";
import {
  AdminDataService
} from "./chunk-T4UC4IGR.js";
import {
  toSignal
} from "./chunk-MJKMSE2U.js";
import {
  HotkeysService
} from "./chunk-LNZW7QPO.js";
import {
  SpinnerComponent
} from "./chunk-TLCQIXCX.js";
import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterModule,
  RouterOutlet
} from "./chunk-3LEOF4YV.js";
import {
  AsyncHandler
} from "./chunk-ZQCGAG5H.js";
import {
  SelectComponent
} from "./chunk-G6SSOSTX.js";
import {
  OptionComponent
} from "./chunk-3VQSQQID.js";
import {
  FormFieldComponent
} from "./chunk-725DFMI6.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-ZLNYX3MW.js";
import {
  TranslatePipe
} from "./chunk-LOVYFBPX.js";
import {
  IconComponent
} from "./chunk-C53DEHYR.js";
import {
  TooltipDirective
} from "./chunk-TELGIODZ.js";
import {
  NgTemplateOutlet
} from "./chunk-RICEPD7D.js";
import {
  Component,
  Injector,
  Input,
  Output,
  ViewChild,
  booleanAttribute,
  computed,
  effect,
  inject,
  input,
  model,
  setClassMetadata,
  setClassMetadataAsync,
  signal,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵNgOnChangesFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdeclareLet,
  ɵɵdefer,
  ɵɵdeferOnImmediate,
  ɵɵdeferWhen,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomTemplate,
  ɵɵelement,
  ɵɵelementContainer,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵpipeBind3,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction3,
  ɵɵqueryAdvance,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuerySignal
} from "./chunk-SS35FG4L.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// src/app/ui/item-details-skeleton.component.ts
var ItemDetailsSkeletonComponent = class _ItemDetailsSkeletonComponent {
  static \u0275fac = function ItemDetailsSkeletonComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ItemDetailsSkeletonComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ItemDetailsSkeletonComponent, selectors: [["item-details-skeleton"]], decls: 19, vars: 0, consts: [[1, "flex", "animate-pulse", "flex-col"], [1, "flex", "items-center", "justify-between", "px-4", "py-2"], [1, "flex", "flex-col", "space-y-2"], [1, "bg-base-300", "h-8", "w-48", "rounded-sm"], [1, "flex", "items-center", "space-x-2"], [1, "bg-base-300", "h-4", "w-32", "rounded-sm"], [1, "bg-base-300", "h-6", "w-16", "rounded-xl"], [1, "bg-base-300", "h-10", "w-10", "rounded-sm"], [1, "border-base-300", "h-12", "w-full", "border-b"], [1, "flex", "h-full", "items-center", "space-x-4", "px-4"], [1, "bg-base-300", "h-8", "w-24", "rounded-sm"], [1, "bg-base-300", "h-8", "w-28", "rounded-sm"], [1, "bg-base-300", "h-8", "w-20", "rounded-sm"], [1, "space-y-4", "p-4"], [1, "bg-base-300", "h-4", "w-3/4", "rounded-sm"], [1, "bg-base-300", "h-4", "w-1/2", "rounded-sm"], [1, "bg-base-300", "h-4", "w-2/3", "rounded-sm"], [1, "bg-base-300", "mt-6", "h-32", "w-full", "rounded-sm"]], template: function ItemDetailsSkeletonComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 0)(1, "div", 1)(2, "div", 2);
      \u0275\u0275domElement(3, "div", 3);
      \u0275\u0275domElementStart(4, "div", 4);
      \u0275\u0275domElement(5, "div", 5)(6, "div", 6);
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElement(7, "div", 7);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(8, "div", 8)(9, "div", 9);
      \u0275\u0275domElement(10, "div", 10)(11, "div", 11)(12, "div", 12)(13, "div", 10);
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(14, "div", 13);
      \u0275\u0275domElement(15, "div", 14)(16, "div", 15)(17, "div", 16)(18, "div", 17);
      \u0275\u0275domElementEnd()();
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ItemDetailsSkeletonComponent, [{
    type: Component,
    args: [{ selector: "item-details-skeleton", template: `
        <div class="flex animate-pulse flex-col">
            <!-- Item details skeleton -->
            <div class="flex items-center justify-between px-4 py-2">
                <div class="flex flex-col space-y-2">
                    <div class="bg-base-300 h-8 w-48 rounded-sm"></div>
                    <div class="flex items-center space-x-2">
                        <div class="bg-base-300 h-4 w-32 rounded-sm"></div>
                        <div class="bg-base-300 h-6 w-16 rounded-xl"></div>
                    </div>
                </div>
                <div class="bg-base-300 h-10 w-10 rounded-sm"></div>
            </div>

            <!-- Tab list skeleton -->
            <div class="border-base-300 h-12 w-full border-b">
                <div class="flex h-full items-center space-x-4 px-4">
                    <div class="bg-base-300 h-8 w-24 rounded-sm"></div>
                    <div class="bg-base-300 h-8 w-28 rounded-sm"></div>
                    <div class="bg-base-300 h-8 w-20 rounded-sm"></div>
                    <div class="bg-base-300 h-8 w-24 rounded-sm"></div>
                </div>
            </div>

            <!-- Content area skeleton -->
            <div class="space-y-4 p-4">
                <div class="bg-base-300 h-4 w-3/4 rounded-sm"></div>
                <div class="bg-base-300 h-4 w-1/2 rounded-sm"></div>
                <div class="bg-base-300 h-4 w-2/3 rounded-sm"></div>
                <div class="bg-base-300 mt-6 h-32 w-full rounded-sm"></div>
            </div>
        </div>
    ` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ItemDetailsSkeletonComponent, { className: "ItemDetailsSkeletonComponent", filePath: "src/app/ui/item-details-skeleton.component.ts", lineNumber: 40 });
})();

// src/app/ui/item-selection.component.ts
var _c0 = ["search_input"];
var _c1 = ["trigger"];
var _c2 = ["*"];
var _c3 = (a0) => ({ name: a0 });
var _c4 = (a0) => ({ count: a0 });
var _c5 = (a0, a1, a2) => ["/", a0, a1, a2];
var _c6 = (a0, a1) => ["/", a0, a1];
function ItemSelectionComponent_Conditional_11_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-spinner", 14);
  }
}
function ItemSelectionComponent_Conditional_11_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 23);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("click", function ItemSelectionComponent_Conditional_11_Conditional_10_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      const trigger_r4 = \u0275\u0275reference(3);
      return \u0275\u0275resetView(ctx_r1.closeAndFocus(trigger_r4));
    });
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 1, "COMMON.CLOSE"));
  }
}
function ItemSelectionComponent_Conditional_11_Conditional_11_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const option_r6 = ctx.$implicit;
    \u0275\u0275property("value", option_r6);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", option_r6, " ");
  }
}
function ItemSelectionComponent_Conditional_11_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-form-field", 16)(1, "icon", 24);
    \u0275\u0275text(2, " filter_list ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "app-select", 25);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function ItemSelectionComponent_Conditional_11_Conditional_11_Template_app_select_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.selected_filters, $event) || (ctx_r1.selected_filters = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function ItemSelectionComponent_Conditional_11_Conditional_11_Template_app_select_ngModelChange_3_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateSearch(ctx_r1.search()));
    });
    \u0275\u0275repeaterCreate(6, ItemSelectionComponent_Conditional_11_Conditional_11_For_7_Template, 2, 2, "app-option", 26, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(4, 3, "COMMON.FILTER"));
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.selected_filters);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(5, 5, "COMMON.FILTER"));
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.filter_options());
  }
}
function ItemSelectionComponent_Conditional_11_Conditional_12_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "admin-domain-select", 30);
    \u0275\u0275listener("changed", function ItemSelectionComponent_Conditional_11_Conditional_12_Conditional_5_Template_admin_domain_select_changed_0_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.setUserDomain($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("key", ctx_r1.user_domain_key);
  }
}
function ItemSelectionComponent_Conditional_11_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 27)(1, "input", 28, 2);
    \u0275\u0275listener("change", function ItemSelectionComponent_Conditional_11_Conditional_12_Template_input_change_1_listener() {
      \u0275\u0275restoreView(_r7);
      const deleted_box_r8 = \u0275\u0275reference(2);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setIncludeDeleted(deleted_box_r8.checked));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, ItemSelectionComponent_Conditional_11_Conditional_12_Conditional_5_Template, 1, 1, "admin-domain-select", 29);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r1.include_deleted());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 3, "USERS.INCLUDE_DELETED"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.domain_list().length ? 5 : -1);
  }
}
function ItemSelectionComponent_Conditional_11_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 31);
    \u0275\u0275listener("click", function ItemSelectionComponent_Conditional_11_Conditional_17_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.clearSearch());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "COMMON.CLEAR_SEARCH"), " ");
  }
}
function ItemSelectionComponent_Conditional_11_Conditional_19_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 33);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementStart(3, "button", 35);
    \u0275\u0275listener("click", function ItemSelectionComponent_Conditional_11_Conditional_19_Conditional_1_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.retryList());
    });
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 4, "COMMON.LIST_LOAD_ERROR"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-busy", ctx_r1.loading())("aria-disabled", ctx_r1.loading());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 6, "COMMON.RETRY"), " ");
  }
}
function ItemSelectionComponent_Conditional_11_Conditional_19_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 34);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "COMMON.END_OF_LIST"), " ");
  }
}
function ItemSelectionComponent_Conditional_11_Conditional_19_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 36);
    \u0275\u0275listener("click", function ItemSelectionComponent_Conditional_11_Conditional_19_ng_template_3_Template_a_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275element(1, "item-list-label", 37);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r14 = ctx.item;
    const idx_r15 = ctx.index;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("bg-base-content/5", idx_r15 % 2 === 1);
    \u0275\u0275property("routerLink", ctx_r1.subroute() ? \u0275\u0275pureFunction3(6, _c5, ctx_r1.route(), item_r14.id, ctx_r1.subroute()) : \u0275\u0275pureFunction2(10, _c6, ctx_r1.route(), item_r14.id))("appTooltip", ctx_r1.route() === "zones" ? item_r14.id : "");
    \u0275\u0275advance();
    \u0275\u0275property("item", item_r14)("route", ctx_r1.route());
  }
}
function ItemSelectionComponent_Conditional_11_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "virtual-scroll", 32);
    \u0275\u0275listener("scrolled", function ItemSelectionComponent_Conditional_11_Conditional_19_Template_virtual_scroll_scrolled_0_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.atBottom($event));
    });
    \u0275\u0275conditionalCreate(1, ItemSelectionComponent_Conditional_11_Conditional_19_Conditional_1_Template, 6, 8, "div", 33)(2, ItemSelectionComponent_Conditional_11_Conditional_19_Conditional_2_Template, 3, 3, "div", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, ItemSelectionComponent_Conditional_11_Conditional_19_ng_template_3_Template, 2, 13, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
  }
  if (rf & 2) {
    const item_display_r16 = \u0275\u0275reference(4);
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("item_size", 72)("items", ctx_r1.items())("item_template", item_display_r16);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.list_failed() ? 1 : 2);
  }
}
function ItemSelectionComponent_Conditional_11_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 21)(1, "p");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 38);
    \u0275\u0275listener("click", function ItemSelectionComponent_Conditional_11_Conditional_20_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.retryList());
    });
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 4, "COMMON.LIST_LOAD_ERROR"));
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-busy", ctx_r1.loading())("aria-disabled", ctx_r1.loading());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 6, "COMMON.RETRY"), " ");
  }
}
function ItemSelectionComponent_Conditional_11_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22)(1, "p");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 1, ctx_r1.search().trim() || ctx_r1.selected_filters().length ? "COMMON.SEARCH_EMPTY" : "COMMON.LIST_EMPTY", \u0275\u0275pureFunction1(4, _c3, ctx_r1.title())), " ");
  }
}
function ItemSelectionComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275listener("click", function ItemSelectionComponent_Conditional_11_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(1, "div", 10)(2, "div", 11)(3, "icon", 12);
    \u0275\u0275text(4, " search ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "input", 13, 1);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function ItemSelectionComponent_Conditional_11_Template_input_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.search, $event) || (ctx_r1.search = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function ItemSelectionComponent_Conditional_11_Template_input_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.updateSearch($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(9, ItemSelectionComponent_Conditional_11_Conditional_9_Template, 1, 0, "app-spinner", 14);
    \u0275\u0275conditionalCreate(10, ItemSelectionComponent_Conditional_11_Conditional_10_Template, 4, 3, "button", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(11, ItemSelectionComponent_Conditional_11_Conditional_11_Template, 8, 7, "app-form-field", 16);
    \u0275\u0275conditionalCreate(12, ItemSelectionComponent_Conditional_11_Conditional_12_Template, 6, 5);
    \u0275\u0275elementStart(13, "div", 17)(14, "span", 18);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(17, ItemSelectionComponent_Conditional_11_Conditional_17_Template, 3, 3, "button", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 20);
    \u0275\u0275conditionalCreate(19, ItemSelectionComponent_Conditional_11_Conditional_19_Template, 5, 4)(20, ItemSelectionComponent_Conditional_11_Conditional_20_Template, 7, 8, "div", 21)(21, ItemSelectionComponent_Conditional_11_Conditional_21_Template, 4, 6, "div", 22);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.search);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind2(7, 10, "COMMON.SEARCH_FOR", \u0275\u0275pureFunction1(20, _c3, ctx_r1.title())));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind2(8, 13, "COMMON.SEARCH_FOR", \u0275\u0275pureFunction1(22, _c3, ctx_r1.title())));
    \u0275\u0275control();
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r1.loading() ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.dismissible() ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.filter_options().length ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.route() === "users" ? 12 : -1);
    const t_r18 = ctx_r1.total();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind3(16, 16, "COMMON.TOTAL_ITEMS", \u0275\u0275pureFunction1(24, _c4, t_r18), t_r18));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.search().trim() || ctx_r1.selected_filters().length ? 17 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.items().length ? 19 : ctx_r1.list_failed() ? 20 : !ctx_r1.loading() ? 21 : -1);
  }
}
var ItemSelectionComponent = class _ItemSelectionComponent extends AsyncHandler {
  _router = inject(Router);
  _hotkeys = inject(HotkeysService);
  _service = inject(ActiveItemService);
  _route_change = toSignal(this._router.events, {
    initialValue: null
  });
  show = model(
    true,
    ...ngDevMode ? [{ debugName: "show" }] : (
      /* istanbul ignore next */
      []
    )
  );
  title = input(
    void 0,
    ...ngDevMode ? [{ debugName: "title" }] : (
      /* istanbul ignore next */
      []
    )
  );
  route = input(
    "systems",
    ...ngDevMode ? [{ debugName: "route" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Tag filters for the item list */
  filter_options = input(
    [],
    ...ngDevMode ? [{ debugName: "filter_options" }] : (
      /* istanbul ignore next */
      []
    )
  );
  subroute = signal(
    "",
    ...ngDevMode ? [{ debugName: "subroute" }] : (
      /* istanbul ignore next */
      []
    )
  );
  include_deleted = this._service.include_deleted;
  setIncludeDeleted = (include) => {
    this._resetLoadMore();
    this._service.setIncludeDeleted(include);
  };
  user_domain_key = USER_DOMAIN_KEY;
  domain_list = inject(AdminDataService).domain_list;
  setUserDomain = (domain) => {
    this._resetLoadMore();
    this._service.setUserDomain(domain);
  };
  /** Whether the last page request failed */
  list_failed = this._service.list_failed;
  /** Request the page that failed again */
  retryList() {
    this._retried = true;
    this._service.moreItems();
  }
  _retried = false;
  _injector = inject(Injector);
  /** A retry that loads removes Retry. Then the search box gets the focus. */
  _refocus_after_retry = effect(
    () => {
      if (this.list_failed() || !this._retried)
        return;
      this._retried = false;
      refocusIfLost(this._injector, () => this._input()?.nativeElement);
    },
    ...ngDevMode ? [{ debugName: "_refocus_after_retry" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** A new query starts a new list, so load-more must not wait */
  _resetLoadMore() {
    this.last_total = 0;
    this.last_check = 0;
  }
  last_total = 0;
  last_check = 0;
  search = this._service.search_text;
  selected_filters = this._service.selected_filters;
  items = this._service.list;
  /** Whether list of items for the active route are loading */
  loading = this._service.loading_list;
  /** Total number of items in the last request */
  total = this._service.count;
  _manual_open = signal(
    false,
    ...ngDevMode ? [{ debugName: "_manual_open" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _input = viewChild(
    "search_input",
    ...ngDevMode ? [{ debugName: "_input" }] : (
      /* istanbul ignore next */
      []
    )
  );
  show_view = computed(
    () => {
      return this.show() || !this.dismissible() && !this._service.loading();
    },
    ...ngDevMode ? [{ debugName: "show_view" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Whether the picker can close. It cannot while the list is the only content. */
  dismissible = computed(
    () => !!this._service.active_item$() || !!this._service.failed_item_id(),
    ...ngDevMode ? [{ debugName: "dismissible" }] : (
      /* istanbul ignore next */
      []
    )
  );
  constructor() {
    super();
    effect(() => {
      this._route_change();
      this.subroute.set(this._router.url.split("/")[3] || "");
    });
    effect(() => {
      const loading = this._service.loading();
      const dismissible = this.dismissible();
      if (!loading && !this._manual_open()) {
        this.show.set(!dismissible);
      }
    });
  }
  ngOnInit() {
    this.subscription("hotkey", this._hotkeys.listen(["Alt", "Shift", "KeyK"], () => this.open()));
  }
  ngOnChanges(changes) {
    if (changes.show && this.show()) {
      this.focusInput();
    }
  }
  ngAfterViewInit() {
    this.focusInput();
    this.atBottom([0, 0]);
  }
  open() {
    this._manual_open.set(true);
    this.show.set(true);
    this.timeout("focus", () => this.focusInput());
  }
  close() {
    this._manual_open.set(false);
    this.show.set(false);
  }
  _trigger = viewChild(
    "trigger",
    ...ngDevMode ? [{ debugName: "_trigger" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Escape in the open picker closes it */
  onEscape() {
    if (!this.show_view() || !this.dismissible())
      return;
    this.closeAndFocus(this._trigger().nativeElement);
  }
  /** Close, and give focus back to the button that opens the picker */
  closeAndFocus(trigger) {
    this.close();
    trigger.focus();
  }
  focusInput() {
    this._input()?.nativeElement.focus();
  }
  updateSearch(str) {
    this._resetLoadMore();
    this._service.setSearch(str);
  }
  clearSearch() {
    this.selected_filters.set([]);
    this.updateSearch("");
    this.focusInput();
  }
  /** Whether to update the list of items */
  get is_stale() {
    const now = Date.now();
    const last_check = this.last_check;
    return this.last_total !== this._service.list_items().length || // A failed page has no new rows. Try it again at once.
    this._service.list_failed() || now - last_check > 60 * 1e3;
  }
  /**
   * Check if user has scrolled to the bottom of the sidebar and emit an event to get next page of items
   */
  async atBottom([_start, end]) {
    this.timeout("load_more", async () => {
      const loading = this.loading();
      const items = this.items();
      if (loading || !this.is_stale)
        return;
      if (end >= items.length) {
        this.last_total = items.length;
        this.last_check = Date.now();
        if (this.last_total < this.total()) {
          this._service.moreItems();
        }
      }
    }, 150);
  }
  static \u0275fac = function ItemSelectionComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ItemSelectionComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ItemSelectionComponent, selectors: [["item-selection"]], viewQuery: function ItemSelectionComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx._input, _c0, 5)(ctx._trigger, _c1, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance(2);
    }
  }, hostBindings: function ItemSelectionComponent_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("keydown.escape", function ItemSelectionComponent_keydown_escape_HostBindingHandler() {
        return ctx.onEscape();
      });
    }
  }, inputs: { show: [1, "show"], title: [1, "title"], route: [1, "route"], filter_options: [1, "filter_options"] }, outputs: { show: "showChange" }, features: [\u0275\u0275InheritDefinitionFeature, \u0275\u0275NgOnChangesFeature], ngContentSelectors: _c2, decls: 12, vars: 7, consts: [["trigger", ""], ["search_input", ""], ["deleted_box", ""], ["item_display", ""], [1, "border-base-300", "flex", "w-full", "items-center", "justify-center", "border-b", "p-2"], ["aria-keyshortcuts", "Alt+Shift+K", 1, "border-base-300", "flex", "max-w-[calc(100vw-1rem)]", "flex-1", "items-center", "rounded-lg", "border", "sm:max-w-lg", "sm:flex-auto", 3, "click"], [1, "ml-2", "text-2xl"], [1, "w-1/2", "flex-1", "p-2", "text-left", "text-lg", "opacity-70"], ["aria-hidden", "true", 1, "keycap", "mr-2", "hidden", "text-xs", "sm:inline-flex"], ["aria-hidden", "true", 1, "animate-fade-in", "bg-base-100/80", "absolute", "inset-x-0", "top-full", "h-dvh", 3, "click"], [1, "animate-dialog-enter", "bg-base-100", "border-base-300", "absolute", "top-[calc(100%+0.5rem)]", "left-1/2", "flex", "h-[calc(100dvh-9.5rem)]", "w-lg", "max-w-[calc(100%-1rem)]", "-translate-x-1/2", "flex-col", "space-y-2", "overflow-y-auto", "rounded-sm", "border", "shadow-sm"], [1, "border-base-300", "relative", "flex", "items-center", "border-b"], [1, "pointer-events-none", "absolute", "top-1/2", "left-2", "-translate-y-1/2", "text-2xl"], [1, "flex-1", "border-none", "bg-transparent", "py-4", "pr-4", "pl-10", 3, "ngModelChange", "ngModel", "placeholder"], ["diameter", "24", 1, "mr-2"], ["icon", "", "type", "button", 1, "mr-1"], [1, "no-subscript", "px-2"], [1, "flex", "w-full", "flex-wrap", "items-center", "justify-between", "gap-x-2", "px-4", "text-sm"], [1, "opacity-70"], ["type", "button", 1, "min-h-8", "underline"], [1, "border-base-300", "flex", "min-h-48", "flex-1", "flex-col"], ["role", "alert", 1, "flex", "flex-col", "items-center", "gap-2", "p-8"], [1, "flex", "flex-col", "items-center", "justify-center", "p-8", "opacity-70"], ["icon", "", "type", "button", 1, "mr-1", 3, "click"], ["prefix", "", 1, "pointer-events-none", "text-2xl"], ["multiple", "", 3, "ngModelChange", "placeholder", "ngModel"], [1, "capitalize", 3, "value"], [1, "flex", "items-center", "gap-2", "px-2"], ["type", "checkbox", "role", "switch", 3, "change", "checked"], ["all", "", "field_class", "no-subscript w-full", 1, "block", "px-2", 3, "key"], ["all", "", "field_class", "no-subscript w-full", 1, "block", "px-2", 3, "changed", "key"], ["type", "button", 1, "min-h-8", "underline", 3, "click"], [1, "min-h-0", "flex-1", 3, "scrolled", "item_size", "items", "item_template"], ["role", "alert", 1, "bg-base-200", "flex", "items-center", "justify-center", "gap-2", "p-2", "text-sm"], [1, "bg-base-200", "p-2", "text-center", "text-sm", "opacity-70"], ["btn", "", "ripple", "", 1, "clear", 3, "click"], ["routerLinkActive", "active", 1, "m-2", "block", "max-w-[calc(100vw-2rem)]", "rounded-sm", "p-2", "text-left", 3, "click", "routerLink", "appTooltip"], [3, "item", "route"], ["btn", "", "ripple", "", 3, "click"]], template: function ItemSelectionComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275projectionDef();
      \u0275\u0275elementStart(0, "div", 4);
      \u0275\u0275projection(1);
      \u0275\u0275elementStart(2, "button", 5, 0);
      \u0275\u0275listener("click", function ItemSelectionComponent_Template_button_click_2_listener() {
        return ctx.open();
      });
      \u0275\u0275elementStart(4, "icon", 6);
      \u0275\u0275text(5, "search");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "p", 7);
      \u0275\u0275text(7);
      \u0275\u0275pipe(8, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "span", 8);
      \u0275\u0275text(10, "Alt \u21E7 K");
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(11, ItemSelectionComponent_Conditional_11_Template, 22, 26);
    }
    if (rf & 2) {
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(8, 2, "COMMON.VIEW_TYPE", \u0275\u0275pureFunction1(5, _c3, ctx.title())), " ");
      \u0275\u0275advance(4);
      \u0275\u0275conditional(ctx.show_view() ? 11 : -1);
    }
  }, dependencies: [
    AdminDomainSelectComponent,
    FormFieldComponent,
    OptionComponent,
    SelectComponent,
    SpinnerComponent,
    ItemListLabelComponent,
    TooltipDirective,
    IconComponent,
    VirtualScrollComponent,
    RouterModule,
    RouterLink,
    RouterLinkActive,
    FormsModule,
    DefaultValueAccessor,
    NgControlStatus,
    NgModel,
    TranslatePipe
  ], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  position: relative;\n}\na[_ngcontent-%COMP%]:hover {\n  background-color: rgba(0, 0, 0, 0.2);\n}\na.active[_ngcontent-%COMP%] {\n  background-color: var(--%NS%secondary) !important;\n  color: #fff;\n}\n/*# sourceMappingURL=item-selection.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ItemSelectionComponent, [{
    type: Component,
    args: [{ selector: "item-selection", host: { "(keydown.escape)": "onEscape()" }, template: `
        <div
            class="border-base-300 flex w-full items-center justify-center border-b p-2"
        >
            <ng-content />
            <button
                #trigger
                (click)="open()"
                aria-keyshortcuts="Alt+Shift+K"
                class="border-base-300 flex max-w-[calc(100vw-1rem)] flex-1 items-center rounded-lg border sm:max-w-lg sm:flex-auto"
            >
                <icon class="ml-2 text-2xl">search</icon>
                <p class="w-1/2 flex-1 p-2 text-left text-lg opacity-70">
                    {{ 'COMMON.VIEW_TYPE' | translate: { name: title() } }}
                </p>
                <span class="keycap mr-2 hidden text-xs sm:inline-flex" aria-hidden="true"
                    >Alt \u21E7 K</span
                >
            </button>
        </div>
        @if (show_view()) {
            <!-- Below the bar, so the menu button in the bar stays usable.
                 A pointer closes the picker here; the keyboard uses Close or Escape. -->
            <div
                class="animate-fade-in bg-base-100/80 absolute inset-x-0 top-full h-dvh"
                aria-hidden="true"
                (click)="close()"
            ></div>
            <!-- Leave room for the shell's creation toolbar below the picker. -->
            <div
                class="animate-dialog-enter bg-base-100 border-base-300 absolute top-[calc(100%+0.5rem)] left-1/2 flex h-[calc(100dvh-9.5rem)] w-lg max-w-[calc(100%-1rem)] -translate-x-1/2 flex-col space-y-2 overflow-y-auto rounded-sm border shadow-sm"
            >
                    <div
                        class="border-base-300 relative flex items-center border-b"
                    >
                        <icon
                            class="pointer-events-none absolute top-1/2 left-2 -translate-y-1/2 text-2xl"
                        >
                            search
                        </icon>
                        <input
                            #search_input
                            [attr.aria-label]="'COMMON.SEARCH_FOR' | translate: { name: title() }"
                            class="flex-1 border-none bg-transparent py-4 pr-4 pl-10"
                            [(ngModel)]="search"
                            (ngModelChange)="updateSearch($event)"
                            [placeholder]="
                                'COMMON.SEARCH_FOR'
                                    | translate: { name: title() }
                            "
                        />
                        @if (loading()) {
                            <app-spinner diameter="24" class="mr-2" />
                        }
                        <!-- With no item open, the picker is the page and does not close -->
                        @if (dismissible()) {
                            <button
                                icon
                                type="button"
                                class="mr-1"
                                [attr.aria-label]="'COMMON.CLOSE' | translate"
                                (click)="closeAndFocus(trigger)"
                            >
                                <icon>close</icon>
                            </button>
                        }
                    </div>
                    @if (filter_options().length) {
                        <app-form-field class="no-subscript px-2">
                            <icon prefix class="pointer-events-none text-2xl">
                                filter_list
                            </icon>
                            <app-select
                                multiple
                                [attr.aria-label]="'COMMON.FILTER' | translate"
                                [placeholder]="'COMMON.FILTER' | translate"
                                [(ngModel)]="selected_filters"
                                (ngModelChange)="updateSearch(search())"
                            >
                                @for (option of filter_options(); track option) {
                                    <app-option [value]="option" class="capitalize">
                                        {{ option }}
                                    </app-option>
                                }
                            </app-select>
                        </app-form-field>
                    }
                    @if (route() === 'users') {
                        <label class="flex items-center gap-2 px-2">
                            <input
                                #deleted_box
                                type="checkbox"
                                role="switch"
                                [checked]="include_deleted()"
                                (change)="setIncludeDeleted(deleted_box.checked)"
                            />
                            {{ 'USERS.INCLUDE_DELETED' | translate }}
                        </label>
                        <!-- Domains load for admins only -->
                        @if (domain_list().length) {
                            <admin-domain-select
                                class="block px-2"
                                all
                                field_class="no-subscript w-full"
                                [key]="user_domain_key"
                                (changed)="setUserDomain($event)"
                            />
                        }
                    }
                    <div class="flex w-full flex-wrap items-center justify-between gap-x-2 px-4 text-sm">
                        @let t = total();
                        <span class="opacity-70">{{ 'COMMON.TOTAL_ITEMS' | translate: { count: t } : t }}</span>
                        @if (search().trim() || selected_filters().length) {
                            <button type="button" class="min-h-8 underline" (click)="clearSearch()">
                                {{ 'COMMON.CLEAR_SEARCH' | translate }}
                            </button>
                        }
                    </div>
                    <div class="border-base-300 flex min-h-48 flex-1 flex-col">
                        @if (items().length) {
                            <virtual-scroll
                                [item_size]="72"
                                [items]="items()"
                                [item_template]="item_display"
                                (scrolled)="atBottom($event)"
                                class="min-h-0 flex-1"
                            >
                                @if (list_failed()) {
                            <div
                                role="alert"
                                class="bg-base-200 flex items-center justify-center gap-2 p-2 text-sm"
                            >
                                {{ 'COMMON.LIST_LOAD_ERROR' | translate }}
                                <button btn ripple class="clear" [attr.aria-busy]="loading()"
                            [attr.aria-disabled]="loading()"
                            (click)="retryList()">
                                    {{ 'COMMON.RETRY' | translate }}
                                </button>
                            </div>
                        } @else {
                            <div
                                class="bg-base-200 p-2 text-center text-sm opacity-70"
                            >
                                {{ 'COMMON.END_OF_LIST' | translate }}
                            </div>
                        }
                            </virtual-scroll>
                            <ng-template
                                #item_display
                                let-item="item"
                                let-idx="index"
                            >
                                <a
                                    [routerLink]="
                                        subroute()
                                            ? [
                                                  '/',
                                                  route(),
                                                  item.id,
                                                  subroute(),
                                              ]
                                            : ['/', route(), item.id]
                                    "
                                    routerLinkActive="active"
                                    [appTooltip]="route() === 'zones' ? item.id : ''"
                                    [class.bg-base-content/5]="idx % 2 === 1"
                                    class="m-2 block max-w-[calc(100vw-2rem)] rounded-sm p-2 text-left"
                                    (click)="close()"
                                >
                                    <item-list-label [item]="item" [route]="route()" />
                                </a>
                            </ng-template>
                        } @else if (list_failed()) {
                            <div
                                role="alert"
                                class="flex flex-col items-center gap-2 p-8"
                            >
                                <p>{{ 'COMMON.LIST_LOAD_ERROR' | translate }}</p>
                                <button btn ripple [attr.aria-busy]="loading()"
                            [attr.aria-disabled]="loading()"
                            (click)="retryList()">
                                    {{ 'COMMON.RETRY' | translate }}
                                </button>
                            </div>
                        } @else if (!loading()) {
                            <!-- The search box shows a spinner while the list loads -->
                            <div
                                class="flex flex-col items-center justify-center p-8 opacity-70"
                            >
                                <p>
                                    {{
                                        (search().trim() || selected_filters().length
                                            ? 'COMMON.SEARCH_EMPTY'
                                            : 'COMMON.LIST_EMPTY'
                                        ) | translate: { name: title() }
                                    }}
                                </p>
                            </div>
                        }
                    </div>
            </div>
        }
    `, imports: [
      AdminDomainSelectComponent,
      FormFieldComponent,
      OptionComponent,
      SelectComponent,
      SpinnerComponent,
      ItemListLabelComponent,
      TooltipDirective,
      TranslatePipe,
      IconComponent,
      VirtualScrollComponent,
      RouterModule,
      FormsModule
    ], styles: ["/* angular:styles/component:css;15ea998cd7e6eada;/home/runner/work/backoffice/backoffice/src/app/ui/item-selection.component.ts */\n:host {\n  display: block;\n  position: relative;\n}\na:hover {\n  background-color: rgba(0, 0, 0, 0.2);\n}\na.active {\n  background-color: var(--secondary) !important;\n  color: #fff;\n}\n/*# sourceMappingURL=item-selection.component.css.map */\n"] }]
  }], () => [], { show: [{ type: Input, args: [{ isSignal: true, alias: "show", required: false }] }, { type: Output, args: ["showChange"] }], title: [{ type: Input, args: [{ isSignal: true, alias: "title", required: false }] }], route: [{ type: Input, args: [{ isSignal: true, alias: "route", required: false }] }], filter_options: [{ type: Input, args: [{ isSignal: true, alias: "filter_options", required: false }] }], _input: [{ type: ViewChild, args: ["search_input", { isSignal: true }] }], _trigger: [{ type: ViewChild, args: ["trigger", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ItemSelectionComponent, { className: "ItemSelectionComponent", filePath: "src/app/ui/item-selection.component.ts", lineNumber: 276 });
})();

// src/app/ui/item-shell.component.ts
var _c02 = ["*"];
var ItemShellComponent_Defer_6_DepsFn = () => [
  NgTemplateOutlet,
  /* @ts-ignore */
  import("./chunk-3SPCCIKH.js").then((m) => m.ItemSidebarComponent),
  TranslatePipe
];
var ItemShellComponent_Conditional_19_Defer_2_DepsFn = () => [
  /* @ts-ignore */
  import("./chunk-3RFG4RUF.js").then((m) => m.ItemTablistComponent),
  /* @ts-ignore */
  import("./chunk-TOV55HS2.js").then((m) => m.ItemDetailsComponent),
  RouterOutlet,
  TranslatePipe
];
var _c12 = (a0) => ({ id: a0 });
var _c22 = (a0) => ["/", a0, "-"];
function ItemShellComponent_Defer_5_Conditional_2_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function ItemShellComponent_Defer_5_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ItemShellComponent_Defer_5_Conditional_2_ng_container_0_Template, 1, 0, "ng-container", 18);
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const actions_r2 = \u0275\u0275reference(25);
    \u0275\u0275property("ngTemplateOutlet", actions_r2);
  }
}
function ItemShellComponent_Defer_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "item-sidebar", 17);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275conditionalCreate(2, ItemShellComponent_Defer_5_Conditional_2_Template, 1, 1, "ng-container");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("route", ctx_r2.name())("title", \u0275\u0275pipeBind1(1, 4, ctx_r2.i18n_key() + ".PLURAL"))("filter_options", ctx_r2.filter_options());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.large_screen() ? 2 : -1);
  }
}
function ItemShellComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "item-details-skeleton");
  }
}
function ItemShellComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12)(1, "p", 19);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 20)(5, "a", 21);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 22);
    \u0275\u0275listener("click", function ItemShellComponent_Conditional_18_Template_button_click_8_listener() {
      const id_r5 = \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.retry(id_r5));
    });
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 4, "COMMON.ITEM_LOAD_ERROR", \u0275\u0275pureFunction1(11, _c12, ctx)), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(13, _c22, ctx_r2.name()));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 7, "COMMON.BACK_TO_LIST"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 9, "COMMON.RETRY"), " ");
  }
}
function ItemShellComponent_Conditional_19_Defer_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275element(0, "item-details", 23);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275element(2, "item-tablist", 24);
    \u0275\u0275elementStart(3, "div", 25, 2);
    \u0275\u0275listener("scroll", function ItemShellComponent_Conditional_19_Defer_0_Template_div_scroll_3_listener() {
      \u0275\u0275restoreView(_r6);
      const el_r7 = \u0275\u0275reference(4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.scroll.set(el_r7.scrollTop));
    });
    \u0275\u0275element(5, "router-outlet");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("item", ctx_r2.display_item())("extra_actions", ctx_r2.extra_actions())("type", \u0275\u0275pipeBind1(1, 6, ctx_r2.i18n_key() + ".SINGULAR"));
    \u0275\u0275advance(2);
    \u0275\u0275property("base", ctx_r2.name())("tabs", ctx_r2.tabs())("scrolled", ctx_r2.scroll() > 0);
  }
}
function ItemShellComponent_Conditional_19_DeferPlaceholder_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "item-details-skeleton");
  }
}
function ItemShellComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domTemplate(0, ItemShellComponent_Conditional_19_Defer_0_Template, 6, 8)(1, ItemShellComponent_Conditional_19_DeferPlaceholder_1_Template, 1, 0);
    \u0275\u0275defer(2, 0, ItemShellComponent_Conditional_19_Defer_2_DepsFn, null, 1);
    \u0275\u0275deferOnImmediate();
  }
}
function ItemShellComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 13);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "COMMON.SELECT_FOR_DETAILS"), " ");
  }
}
function ItemShellComponent_Conditional_21_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function ItemShellComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275template(1, ItemShellComponent_Conditional_21_ng_container_1_Template, 1, 0, "ng-container", 18);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const actions_r2 = \u0275\u0275reference(25);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", actions_r2);
  }
}
function ItemShellComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-debug-output", 15);
  }
}
function ItemShellComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-debug-output", 16);
  }
}
function ItemShellComponent_ng_template_24_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 30);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("click", function ItemShellComponent_ng_template_24_Conditional_8_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.bulkAdd());
    });
    \u0275\u0275elementStart(3, "icon");
    \u0275\u0275text(4, "playlist_add");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(1, 3, ctx_r2.i18n_key() + ".BULK"))("disabled", !ctx_r2.canCreate());
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(2, 5, ctx_r2.i18n_key() + ".BULK"));
  }
}
function ItemShellComponent_ng_template_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275elementStart(2, "div", 26)(3, "button", 27);
    \u0275\u0275listener("click", function ItemShellComponent_ng_template_24_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.newItem());
    });
    \u0275\u0275elementStart(4, "icon", 28);
    \u0275\u0275text(5, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(8, ItemShellComponent_ng_template_24_Conditional_8_Template, 5, 7, "button", 29);
    \u0275\u0275projection(9);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    const create_label_r10 = \u0275\u0275pipeBind1(1, 6, ctx_r2.i18n_key() + ".NEW");
    \u0275\u0275advance(3);
    \u0275\u0275classProp("inverse", ctx_r2.large_screen());
    \u0275\u0275property("disabled", !ctx_r2.canCreate());
    \u0275\u0275attribute("aria-label", create_label_r10);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r2.large_screen() ? \u0275\u0275pipeBind1(7, 8, "COMMON.NEW") : create_label_r10, " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.bulk() ? 8 : -1);
  }
}
var LARGE_SCREEN = "(min-width: 64rem)";
var ItemShellComponent = class _ItemShellComponent {
  _service = inject(ActiveItemService);
  /** Route and item type, e.g. `systems` */
  name = input.required(
    ...ngDevMode ? [{ debugName: "name" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Locale key prefix for the item type, e.g. `SYSTEMS` */
  i18n_key = input.required(
    ...ngDevMode ? [{ debugName: "i18n_key" }] : (
      /* istanbul ignore next */
      []
    )
  );
  tabs = input(
    [],
    ...ngDevMode ? [{ debugName: "tabs" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Item for the details header. Defaults to the active item. */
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
  /** Tag filters for the item list */
  filter_options = input(
    [],
    ...ngDevMode ? [{ debugName: "filter_options" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Show the bulk add button */
  bulk = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "bulk" } : (
    /* istanbul ignore next */
    {}
  )), { transform: booleanAttribute }));
  /** Show the debug console */
  debug = input(false, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "debug" } : (
    /* istanbul ignore next */
    {}
  )), { transform: booleanAttribute }));
  open_menu = signal(
    false,
    ...ngDevMode ? [{ debugName: "open_menu" }] : (
      /* istanbul ignore next */
      []
    )
  );
  large_screen = mediaQuery(LARGE_SCREEN);
  scroll = signal(
    0,
    ...ngDevMode ? [{ debugName: "scroll" }] : (
      /* istanbul ignore next */
      []
    )
  );
  failed_item_id = this._service.failed_item_id;
  retry = (id) => this._service.setItem(id);
  loading = this._service.loading;
  display_item = computed(
    () => this.item() ?? this._service.item(),
    ...ngDevMode ? [{ debugName: "display_item" }] : (
      /* istanbul ignore next */
      []
    )
  );
  debug_position = inject(PlaceDebugService).position;
  canCreate = () => this._service.canMutate(2);
  newItem = () => this._service.create();
  bulkAdd = () => this._service.bulkAdd();
  static \u0275fac = function ItemShellComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ItemShellComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ItemShellComponent, selectors: [["item-shell"]], inputs: { name: [1, "name"], i18n_key: [1, "i18n_key"], tabs: [1, "tabs"], item: [1, "item"], extra_actions: [1, "extra_actions"], filter_options: [1, "filter_options"], bulk: [1, "bulk"], debug: [1, "debug"] }, ngContentSelectors: _c02, decls: 26, vars: 15, consts: [["picker", ""], ["actions", ""], ["el", ""], [1, "divide-base-200", "bg-base-100", "absolute", "inset-0", "flex", "items-center", "divide-y", "sm:divide-x", "sm:divide-y-0"], [1, "sm:h-full", 3, "openChange", "open"], [1, "flex", "h-full", "w-px", "flex-1", "flex-col", "overflow-hidden"], [1, "flex", "h-px", "flex-1"], [1, "border-base-200", "hidden", "h-full", "w-96", "max-w-[25vw]", "min-w-75", "flex-col", "border-r", "lg:flex"], ["id", "main-content", "tabindex", "-1", 1, "relative", "z-0", "flex", "h-full", "w-1/2", "flex-1", "flex-col", "outline-none"], [1, "z-20", "lg:hidden", 3, "route", "title", "filter_options"], ["btn", "", "icon", "", 1, "mr-2", "sm:hidden", 3, "click"], [1, "flex", "h-1/2", "flex-1", "flex-col", 3, "inert"], [1, "m-auto", "max-w-full", "overflow-auto", "p-6", "text-center"], [1, "m-auto", "p-6", "text-center", "opacity-75"], [1, "bg-base-100", "border-base-200", "z-30", "shrink-0", "border-t"], ["below", ""], ["side", "", 1, "h-full", "max-w-120"], [1, "min-h-0", "flex-1", 3, "route", "title", "filter_options"], [4, "ngTemplateOutlet"], ["role", "alert", 1, "mb-4", "wrap-anywhere"], [1, "flex", "flex-wrap", "justify-center", "gap-2"], ["btn", "", 1, "clear", 3, "routerLink"], ["btn", "", "ripple", "", 3, "click"], [1, "animate-fade-in", 3, "item", "extra_actions", "type"], [1, "animate-fade-in", "z-10", 3, "base", "tabs", "scrolled"], ["page-transition", "", 1, "animate-fade-in", "relative", "z-0", "h-1/2", "w-full", "flex-1", "overflow-auto", 3, "scroll"], [1, "flex", "shrink-0", "items-center", "gap-2", "p-2", "lg:gap-1.5", "lg:p-0"], ["btn", "", "ripple", "", 1, "min-w-0", "flex-1", "gap-2", "lg:min-h-10", "lg:gap-1", "lg:px-2", 3, "click", "disabled"], [1, "text-xl"], ["icon", "", "default", "", "ripple", "", 3, "appTooltip", "disabled"], ["icon", "", "default", "", "ripple", "", 3, "click", "appTooltip", "disabled"]], template: function ItemShellComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275projectionDef();
      \u0275\u0275elementStart(0, "div", 3)(1, "sidebar-menu", 4);
      \u0275\u0275twoWayListener("openChange", function ItemShellComponent_Template_sidebar_menu_openChange_1_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.open_menu, $event) || (ctx.open_menu = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(2, "div", 5)(3, "div", 6)(4, "div", 7);
      \u0275\u0275domTemplate(5, ItemShellComponent_Defer_5_Template, 3, 6);
      \u0275\u0275defer(6, 5, ItemShellComponent_Defer_6_DepsFn);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "main", 8)(9, "item-selection", 9, 0);
      \u0275\u0275pipe(11, "translate");
      \u0275\u0275elementStart(12, "button", 10);
      \u0275\u0275pipe(13, "translate");
      \u0275\u0275listener("click", function ItemShellComponent_Template_button_click_12_listener() {
        return ctx.open_menu.set(true);
      });
      \u0275\u0275elementStart(14, "icon");
      \u0275\u0275text(15, "menu");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(16, "div", 11);
      \u0275\u0275conditionalCreate(17, ItemShellComponent_Conditional_17_Template, 1, 0, "item-details-skeleton")(18, ItemShellComponent_Conditional_18_Template, 11, 15, "div", 12)(19, ItemShellComponent_Conditional_19_Template, 4, 0)(20, ItemShellComponent_Conditional_20_Template, 3, 3, "p", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(21, ItemShellComponent_Conditional_21_Template, 2, 1, "div", 14);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(22, ItemShellComponent_Conditional_22_Template, 1, 0, "app-debug-output", 15);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(23, ItemShellComponent_Conditional_23_Template, 1, 0, "app-debug-output", 16);
      \u0275\u0275elementEnd();
      \u0275\u0275template(24, ItemShellComponent_ng_template_24_Template, 10, 10, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    }
    if (rf & 2) {
      let tmp_9_0;
      const picker_r11 = \u0275\u0275reference(10);
      \u0275\u0275advance();
      \u0275\u0275twoWayProperty("open", ctx.open_menu);
      \u0275\u0275advance(5);
      \u0275\u0275deferWhen(ctx.large_screen());
      \u0275\u0275advance(3);
      \u0275\u0275property("route", ctx.name())("title", \u0275\u0275pipeBind1(11, 11, ctx.i18n_key() + ".PLURAL"))("filter_options", ctx.filter_options());
      \u0275\u0275advance(3);
      \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(13, 13, "COMMON.MENU"));
      \u0275\u0275advance(4);
      \u0275\u0275property("inert", !ctx.large_screen() && picker_r11.show_view());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.loading() ? 17 : (tmp_9_0 = ctx.failed_item_id()) ? 18 : ctx.display_item()?.id ? 19 : ctx.large_screen() ? 20 : -1, tmp_9_0);
      \u0275\u0275advance(4);
      \u0275\u0275conditional(!ctx.large_screen() ? 21 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.debug() && ctx.debug_position() === "below" ? 22 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.debug() && ctx.debug_position() === "side" ? 23 : -1);
    }
  }, dependencies: [
    NgTemplateOutlet,
    TooltipDirective,
    DebugOutputComponent,
    IconComponent,
    ItemDetailsSkeletonComponent,
    ItemSelectionComponent,
    SidebarMenuComponent,
    RouterModule,
    RouterLink,
    TranslatePipe
  ], styles: ["\nitem-sidebar[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  box-shadow: none;\n  transform: none;\n  color: var(--%NS%secondary);\n}\nitem-sidebar[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%base-200);\n}\n.theme-dark[_nghost-%COMP%]   item-sidebar[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], .theme-dark   [_nghost-%COMP%]   item-sidebar[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  color: var(--%NS%base-content);\n}\n/*# sourceMappingURL=item-shell.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadataAsync(ItemShellComponent, () => [
    /* @ts-ignore */
    import("./chunk-3SPCCIKH.js").then((m) => m.ItemSidebarComponent),
    /* @ts-ignore */
    import("./chunk-3RFG4RUF.js").then((m) => m.ItemTablistComponent),
    /* @ts-ignore */
    import("./chunk-TOV55HS2.js").then((m) => m.ItemDetailsComponent)
  ], (ItemSidebarComponent, ItemTablistComponent, ItemDetailsComponent) => {
    setClassMetadata(ItemShellComponent, [{
      type: Component,
      args: [{ selector: "item-shell", template: `
        <div
            class="divide-base-200 bg-base-100 absolute inset-0 flex items-center divide-y sm:divide-x sm:divide-y-0"
        >
            <sidebar-menu [(open)]="open_menu" class="sm:h-full" />
            <div class="flex h-full w-px flex-1 flex-col overflow-hidden">
                <div class="flex h-px flex-1">
                    <div
                        class="border-base-200 hidden h-full w-96 max-w-[25vw] min-w-75 flex-col border-r lg:flex"
                    >
                        @defer (when large_screen()) {
                            <item-sidebar
                                class="min-h-0 flex-1"
                                [route]="name()"
                                [title]="i18n_key() + '.PLURAL' | translate"
                                [filter_options]="filter_options()"
                            >
                                @if (large_screen()) {
                                    <ng-container *ngTemplateOutlet="actions" />
                                }
                            </item-sidebar>
                        }
                    </div>
                    <main
                        id="main-content"
                        tabindex="-1"
                        class="relative z-0 flex h-full w-1/2 flex-1 flex-col outline-none"
                    >
                        <item-selection
                            #picker
                            class="z-20 lg:hidden"
                            [route]="name()"
                            [title]="i18n_key() + '.PLURAL' | translate"
                            [filter_options]="filter_options()"
                        >
                            <button
                                btn
                                icon
                                class="mr-2 sm:hidden"
                                (click)="open_menu.set(true)"
                                [attr.aria-label]="'COMMON.MENU' | translate"
                            >
                                <icon>menu</icon>
                            </button>
                        </item-selection>
                        <!-- The open phone picker covers this, so Tab must not reach it -->
                        <div
                            class="flex h-1/2 flex-1 flex-col"
                            [inert]="!large_screen() && picker.show_view()"
                        >
                            @if (loading()) {
                                <item-details-skeleton />
                            } @else if (failed_item_id(); as id) {
                                <div
                                    class="m-auto max-w-full overflow-auto p-6 text-center"
                                >
                                    <p role="alert" class="mb-4 wrap-anywhere">
                                        {{
                                            'COMMON.ITEM_LOAD_ERROR'
                                                | translate: { id }
                                        }}
                                    </p>
                                    <div
                                        class="flex flex-wrap justify-center gap-2"
                                    >
                                        <a
                                            btn
                                            class="clear"
                                            [routerLink]="['/', name(), '-']"
                                        >
                                            {{
                                                'COMMON.BACK_TO_LIST'
                                                    | translate
                                            }}
                                        </a>
                                        <button btn ripple (click)="retry(id)">
                                            {{ 'COMMON.RETRY' | translate }}
                                        </button>
                                    </div>
                                </div>
                            } @else if (display_item()?.id) {
                                <!-- Tabs and menus load once an item shows. They fade in over the skeleton. -->
                                @defer (on immediate) {
                                    <item-details
                                        class="animate-fade-in"
                                        [item]="display_item()"
                                        [extra_actions]="extra_actions()"
                                        [type]="
                                            i18n_key() + '.SINGULAR' | translate
                                        "
                                    />
                                    <item-tablist
                                        [base]="name()"
                                        [tabs]="tabs()"
                                        [scrolled]="scroll() > 0"
                                        class="animate-fade-in z-10"
                                    />
                                    <div
                                        #el
                                        page-transition
                                        class="animate-fade-in relative z-0 h-1/2 w-full flex-1 overflow-auto"
                                        (scroll)="scroll.set(el.scrollTop)"
                                    >
                                        <router-outlet />
                                    </div>
                                } @placeholder {
                                    <item-details-skeleton />
                                }
                            } @else if (large_screen()) {
                                <p class="m-auto p-6 text-center opacity-75">
                                    {{
                                        'COMMON.SELECT_FOR_DETAILS' | translate
                                    }}
                                </p>
                            }
                        </div>
                        @if (!large_screen()) {
                            <div
                                class="bg-base-100 border-base-200 z-30 shrink-0 border-t"
                            >
                                <ng-container *ngTemplateOutlet="actions" />
                            </div>
                        }
                    </main>
                </div>
                @if (debug() && debug_position() === 'below') {
                    <app-debug-output below />
                }
            </div>
            @if (debug() && debug_position() === 'side') {
                <app-debug-output side class="h-full max-w-120" />
            }
        </div>
        <ng-template #actions>
            @let create_label = i18n_key() + '.NEW' | translate;
            <div class="flex shrink-0 items-center gap-2 p-2 lg:gap-1.5 lg:p-0">
                <button
                    btn
                    ripple
                    class="min-w-0 flex-1 gap-2 lg:min-h-10 lg:gap-1 lg:px-2"
                    [class.inverse]="large_screen()"
                    [attr.aria-label]="create_label"
                    [disabled]="!canCreate()"
                    (click)="newItem()"
                >
                    <icon class="text-xl">add</icon>
                    {{
                        large_screen()
                            ? ('COMMON.NEW' | translate)
                            : create_label
                    }}
                </button>
                @if (bulk()) {
                    <button
                        icon
                        default
                        ripple
                        [appTooltip]="i18n_key() + '.BULK' | translate"
                        [attr.aria-label]="i18n_key() + '.BULK' | translate"
                        [disabled]="!canCreate()"
                        (click)="bulkAdd()"
                    >
                        <icon>playlist_add</icon>
                    </button>
                }
                <ng-content />
            </div>
        </ng-template>
    `, imports: [
        NgTemplateOutlet,
        TooltipDirective,
        DebugOutputComponent,
        IconComponent,
        TranslatePipe,
        ItemTablistComponent,
        ItemDetailsComponent,
        ItemDetailsSkeletonComponent,
        ItemSelectionComponent,
        ItemSidebarComponent,
        SidebarMenuComponent,
        RouterModule
      ], styles: ["/* angular:styles/component:css;7a58e850802a2a0a;/home/runner/work/backoffice/backoffice/src/app/ui/item-shell.component.ts */\nitem-sidebar button {\n  box-shadow: none;\n  transform: none;\n  color: var(--secondary);\n}\nitem-sidebar button:hover {\n  background: var(--base-200);\n}\n:host-context(.theme-dark) item-sidebar button {\n  color: var(--base-content);\n}\n/*# sourceMappingURL=item-shell.component.css.map */\n"] }]
    }], null, { name: [{ type: Input, args: [{ isSignal: true, alias: "name", required: true }] }], i18n_key: [{ type: Input, args: [{ isSignal: true, alias: "i18n_key", required: true }] }], tabs: [{ type: Input, args: [{ isSignal: true, alias: "tabs", required: false }] }], item: [{ type: Input, args: [{ isSignal: true, alias: "item", required: false }] }], extra_actions: [{ type: Input, args: [{ isSignal: true, alias: "extra_actions", required: false }] }], filter_options: [{ type: Input, args: [{ isSignal: true, alias: "filter_options", required: false }] }], bulk: [{ type: Input, args: [{ isSignal: true, alias: "bulk", required: false }] }], debug: [{ type: Input, args: [{ isSignal: true, alias: "debug", required: false }] }] });
  });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ItemShellComponent, { className: "ItemShellComponent", filePath: "src/app/ui/item-shell.component.ts", lineNumber: 235 });
})();

export {
  ItemShellComponent
};
//# debugId=8fd6acc6-ebd9-5e4b-95ae-bed99ecbb3e2
//# sourceMappingURL=chunk-6G7V4A2R.js.map
