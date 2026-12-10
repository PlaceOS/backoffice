import {
  SystemStateService
} from "./chunk-CY6X5UTE.js";
import "./chunk-MMD2OFMZ.js";
import "./chunk-O7KQFB6H.js";
import "./chunk-NRO2XDNU.js";
import "./chunk-IKC6UFXG.js";
import {
  SimpleTableComponent,
  moveItemInArray
} from "./chunk-YFX6A4WR.js";
import "./chunk-VQBUXMUF.js";
import "./chunk-7WIPG6L4.js";
import "./chunk-TPDHL3PI.js";
import "./chunk-TPCC6GU6.js";
import "./chunk-4MNRI3LS.js";
import {
  ItemSearchFieldComponent
} from "./chunk-MKOOMQC3.js";
import "./chunk-2HJAZUDD.js";
import "./chunk-UL2QSRGR.js";
import "./chunk-DWMNO4ZV.js";
import "./chunk-WKU6NAJG.js";
import "./chunk-45KSUBOM.js";
import "./chunk-Y2UOAXSI.js";
import "./chunk-S4NRG6RF.js";
import {
  ProgressBarComponent
} from "./chunk-RBDH5MHE.js";
import "./chunk-7Z4WKIPZ.js";
import "./chunk-J7UIOKFA.js";
import {
  querySupportZones
} from "./chunk-674OWQVH.js";
import "./chunk-7N2XFDVP.js";
import "./chunk-TCQX5TOL.js";
import {
  RouterLink,
  RouterModule
} from "./chunk-T3FLJUD4.js";
import "./chunk-PFBYCF3F.js";
import "./chunk-MXG6IVZG.js";
import "./chunk-IRCFDL4M.js";
import "./chunk-A6VGRDHN.js";
import "./chunk-YNFKVV43.js";
import "./chunk-LH7DXEKG.js";
import "./chunk-OTF7M54K.js";
import "./chunk-FPML376G.js";
import "./chunk-UDLSWN6F.js";
import "./chunk-AY4XICOG.js";
import {
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-XTSGXPDQ.js";
import "./chunk-VVR274MA.js";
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
import {
  TooltipDirective
} from "./chunk-YKSJMJQR.js";
import "./chunk-MYWDYMDC.js";
import "./chunk-2566FKCY.js";
import "./chunk-A5R57BAV.js";
import {
  Component,
  computed,
  effect,
  inject,
  setClassMetadata,
  signal,
  untracked,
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
  ɵɵproperty,
  ɵɵpureFunction0,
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
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// src/app/systems/system-zones.component.ts
var _c0 = (a0, a1) => ({ key: "name", sticky: "start", name: a0, content: a1, size: "minmax(14rem, 1fr)" });
var _c1 = (a0, a1) => ({ key: "description", priority: 1, name: a0, content: a1 });
var _c2 = (a0, a1, a2) => ({ key: "actions", sticky: "end", name: a0, hide_name: true, size: "3.5rem", content: a1, show: a2 });
var _c3 = (a0, a1, a2) => [a0, a1, a2];
var _c4 = () => ({});
var _c5 = (a0) => ["/zones", a0];
function SystemZonesComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 15)(2, "icon");
    \u0275\u0275text(3, "brightness_alert");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 16);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r0.zone_issues(), " ");
  }
}
function SystemZonesComponent_ng_template_22_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 21);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "SYSTEMS.ZONE_UNSAVED"), " ");
  }
}
function SystemZonesComponent_ng_template_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "a", 18);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 19)(4, "span", 20);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, SystemZonesComponent_ng_template_22_Conditional_6_Template, 3, 3, "span", 21);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r2 = ctx.row;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(4, _c5, row_r2.id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r2.name, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", row_r2.id, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r0.viewing_original() && ctx_r0.isUnsaved(row_r2) ? 6 : -1);
  }
}
function SystemZonesComponent_ng_template_24_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 23);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "SYSTEMS.ZONE_DESCRIPTION_EMPTY"), " ");
  }
}
function SystemZonesComponent_ng_template_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275text(1);
    \u0275\u0275conditionalCreate(2, SystemZonesComponent_ng_template_24_Conditional_2_Template, 3, 3, "span", 23);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r3 = ctx.data;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", data_r3, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(!data_r3 ? 2 : -1);
  }
}
function SystemZonesComponent_ng_template_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 24)(1, "button", 25);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275listener("click", function SystemZonesComponent_ng_template_26_Template_button_click_1_listener() {
      const row_r5 = \u0275\u0275restoreView(_r4).row;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.removeZone(row_r5));
    });
    \u0275\u0275elementStart(4, "icon");
    \u0275\u0275text(5, "delete");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const row_r5 = ctx.row;
    \u0275\u0275advance();
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(2, 2, "SYSTEMS.ZONE_REMOVE"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(3, 4, "SYSTEMS.ZONE_REMOVE") + ": " + row_r5.name);
  }
}
var SystemZonesComponent = class _SystemZonesComponent {
  _service = inject(SystemStateService);
  order_changed = signal(
    false,
    ...ngDevMode ? [{ debugName: "order_changed" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Whether the user chose to see the saved zones, not the changes */
  show_original = signal(
    false,
    ...ngDevMode ? [{ debugName: "show_original" }] : (
      /* istanbul ignore next */
      []
    )
  );
  original_zones = this._service.zones;
  item_signal = this._service.item;
  _item_id = computed(
    () => this.item_signal()?.id,
    ...ngDevMode ? [{ debugName: "_item_id" }] : (
      /* istanbul ignore next */
      []
    )
  );
  changed = {};
  /** Zones that the user added, which are not saved yet */
  pending_zones = signal(
    [],
    ...ngDevMode ? [{ debugName: "pending_zones" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Zone ids in the new order. Empty when the order did not change */
  zone_order = signal(
    [],
    ...ngDevMode ? [{ debugName: "zone_order" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Whether zones for active item are loading */
  loading = this._service.loading;
  /**
   * Zones of the active item in the new order. Zones that are not in
   * `zone_order`, such as a zone added after a move, go last
   */
  zones = computed(
    () => {
      const order = this.zone_order();
      const rank = (id) => {
        const index = order.indexOf(id);
        return index < 0 ? order.length : index;
      };
      return [
        ...this.original_zones(),
        ...this.pending_zones().map((_) => __spreadProps(__spreadValues({}, _), { pending: true }))
      ].sort((a, b) => rank(a.id) - rank(b.id));
    },
    ...ngDevMode ? [{ debugName: "zones" }] : (
      /* istanbul ignore next */
      []
    )
  );
  changed_colours = computed(
    () => {
      const colours = {};
      this.zones().forEach((item, index) => {
        if (this.isUnsaved(item))
          colours[index] = "var(--warn-light)";
      });
      return colours;
    },
    ...ngDevMode ? [{ debugName: "changed_colours" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Whether the zone is new or moved, and not saved yet */
  isUnsaved(zone) {
    return !!this.changed[zone.id] || this.pending_zones().some((_) => _.id === zone.id);
  }
  zone_issues = computed(
    () => {
      const item = this.item_signal();
      const zones = this.original_zones();
      if (!item?.email && !item?.map_id)
        return "";
      const has_org = zones.find((_) => _.tags?.includes("org"));
      const has_building = zones.find((_) => _.tags?.includes("building"));
      const has_level = zones.find((_) => _.tags?.includes("level"));
      if (has_org && has_building && has_level)
        return "";
      const missing = [];
      if (!has_org)
        missing.push("org");
      if (!has_building)
        missing.push("building");
      if (!has_level)
        missing.push("level");
      return `Zones with tags required for a room system are missing. [${missing.join(", ")}]`;
    },
    ...ngDevMode ? [{ debugName: "zone_issues" }] : (
      /* istanbul ignore next */
      []
    )
  );
  has_changes = computed(
    () => this.pending_zones().length > 0 || this.order_changed(),
    ...ngDevMode ? [{ debugName: "has_changes" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Whether the table shows the saved zones. Ends when no changes are left */
  viewing_original = computed(
    () => this.show_original() && this.has_changes(),
    ...ngDevMode ? [{ debugName: "viewing_original" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Query function for zones */
  query_fn = (_, signal2) => querySupportZones({ q: _ }, { signal: signal2 }).then((resp) => resp.data);
  exclude_fn = (zone, __) => this.item.zones.indexOf(zone.id) >= 0;
  removeZone = (z) => z.pending ? this.pending_zones.set(this.pending_zones().filter((_) => _.id !== z.id)) : this._service.removeZone(z);
  addPendingZone = (z) => this.pending_zones.update((pending) => [...pending, z]);
  /** Adds the pending zones to the system. False when the save fails */
  savePendingZones = async () => {
    if (!this.pending_zones().length)
      return true;
    if (!await this._service.addZones(this.pending_zones()))
      return false;
    this.pending_zones.set([]);
    return true;
  };
  /**
   * Saves the new zone order. Saved zones that are not in `zone_order`
   * keep their place at the end, as the table shows them
   */
  saveZoneOrder = async () => {
    const saved = this._service.active_item?.zones ?? [];
    const order = this.zone_order().filter((id) => saved.includes(id));
    order.push(...saved.filter((id) => !order.includes(id)));
    const unchanged = saved.every((id, index) => order[index] === id);
    if (!unchanged && !await this._service.reorderZones(order))
      return;
    this.order_changed.set(false);
    this.changed = {};
    this.zone_order.set([]);
  };
  async saveChanges() {
    if (!await this.savePendingZones())
      return;
    await this.saveZoneOrder();
  }
  clearChanges() {
    this.show_original.set(false);
    this.order_changed.set(false);
    this.changed = {};
    this.zone_order.set([]);
    this.pending_zones.set([]);
  }
  constructor() {
    effect(() => {
      this._item_id();
      untracked(() => this.clearChanges());
    });
  }
  get item() {
    return this._service.active_item;
  }
  async reorder([previous, current]) {
    const zones = [...this.zones()];
    moveItemInArray(zones, previous, current);
    this.changed[zones[current].id] = true;
    this.zone_order.set(zones.map(({ id }) => id));
    this.order_changed.set(true);
  }
  static \u0275fac = function SystemZonesComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SystemZonesComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SystemZonesComponent, selectors: [["system-zones"]], decls: 28, vars: 48, consts: [["name_template", ""], ["description_template", ""], ["actions_template", ""], [1, "flex", "h-full", "w-full", "flex-col"], [1, "mt-4", "mb-2", "flex", "items-center", "space-x-2", "px-4"], [1, "h-12", "flex-1", 3, "ngModelChange", "placeholder", "query_fn", "exclude", "clear_on_select", "ngModel"], [1, "mb-2", "flex", "items-center", "space-x-2", "px-4"], ["btn", "", "ripple", "", 1, "inverse", "flex-1", 3, "click", "disabled"], ["btn", "", "ripple", "", "type", "button", 1, "inverse", "flex-1", 3, "click", "disabled"], ["btn", "", "ripple", "", 1, "flex-1", 3, "click", "disabled"], [1, "item-center", "border-warning", "bg-warning/10", "mx-4", "mb-2", "flex", "gap-2", "overflow-hidden", "rounded-sm", "border"], [1, "h-1/2", "w-full", "flex-1", "overflow-auto", "px-4"], ["mode", "indeterminate", 1, "w-full"], ["empty_message", "No zones for selected system", 1, "block", "text-sm", 3, "ondrop", "data", "columns", "color", "can_reorder"], [1, "h-12", "w-full"], [1, "bg-warning", "text-warning-content", "flex", "h-full", "items-center", "p-1", "text-2xl"], [1, "mono", "px-2", "py-3", "text-xs"], [1, "flex", "w-full", "min-w-0", "flex-col", "items-start", "overflow-hidden", "px-4", "py-2", "leading-snug"], [1, "max-w-full", "truncate", "text-left", "font-medium", "underline", 3, "routerLink"], [1, "flex", "max-w-full", "items-center", "gap-2"], [1, "truncate", "font-mono", "text-xs", "opacity-60"], ["tag", "warning"], [1, "w-full", "overflow-hidden", "px-4", "py-2", "text-left", "text-xs", "select-text"], [1, "opacity-60"], [1, "mx-auto", "flex", "items-center", "gap-1", "px-2", "py-1"], ["icon", "", "default", "", "error", "", "ripple", "", 3, "click", "appTooltip"]], template: function SystemZonesComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 3)(1, "section", 4)(2, "item-search-field", 5);
      \u0275\u0275pipe(3, "translate");
      \u0275\u0275controlCreate();
      \u0275\u0275listener("ngModelChange", function SystemZonesComponent_Template_item_search_field_ngModelChange_2_listener($event) {
        return ctx.addPendingZone($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(4, "section", 6)(5, "button", 7);
      \u0275\u0275listener("click", function SystemZonesComponent_Template_button_click_5_listener() {
        return ctx.clearChanges();
      });
      \u0275\u0275text(6);
      \u0275\u0275pipe(7, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "button", 8);
      \u0275\u0275listener("click", function SystemZonesComponent_Template_button_click_8_listener() {
        return ctx.show_original.set(!ctx.show_original());
      });
      \u0275\u0275text(9);
      \u0275\u0275pipe(10, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "button", 9);
      \u0275\u0275listener("click", function SystemZonesComponent_Template_button_click_11_listener() {
        return ctx.saveChanges();
      });
      \u0275\u0275text(12);
      \u0275\u0275pipe(13, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(14, SystemZonesComponent_Conditional_14_Template, 6, 1, "div", 10);
      \u0275\u0275elementStart(15, "section", 11);
      \u0275\u0275element(16, "app-progress-bar", 12);
      \u0275\u0275elementStart(17, "simple-table", 13);
      \u0275\u0275pipe(18, "translate");
      \u0275\u0275pipe(19, "translate");
      \u0275\u0275pipe(20, "translate");
      \u0275\u0275listener("ondrop", function SystemZonesComponent_Template_simple_table_ondrop_17_listener($event) {
        return ctx.reorder($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275element(21, "div", 14);
      \u0275\u0275template(22, SystemZonesComponent_ng_template_22_Template, 7, 6, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(24, SystemZonesComponent_ng_template_24_Template, 3, 2, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(26, SystemZonesComponent_ng_template_26_Template, 6, 6, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      const name_template_r6 = \u0275\u0275reference(23);
      const description_template_r7 = \u0275\u0275reference(25);
      const actions_template_r8 = \u0275\u0275reference(27);
      \u0275\u0275advance(2);
      \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(3, 19, "SYSTEMS.ZONE_SEARCH"))("query_fn", ctx.query_fn)("exclude", ctx.exclude_fn)("clear_on_select", true)("ngModel", null);
      \u0275\u0275control();
      \u0275\u0275advance(3);
      \u0275\u0275property("disabled", !ctx.has_changes());
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 21, "COMMON.CLEAR"), " ");
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", !ctx.has_changes());
      \u0275\u0275attribute("aria-pressed", ctx.viewing_original());
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 23, "SYSTEMS.VIEW_ORIGINAL"), " ");
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", !ctx.has_changes());
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 25, "COMMON.SAVE_CHANGES"), " ");
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.zone_issues() ? 14 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275classProp("invisible", !ctx.loading().zones);
      \u0275\u0275advance();
      \u0275\u0275property("data", ctx.viewing_original() ? ctx.original_zones() : ctx.zones())("columns", \u0275\u0275pureFunction3(43, _c3, \u0275\u0275pureFunction2(33, _c0, \u0275\u0275pipeBind1(18, 27, "SYSTEMS.ZONE_FIELD_NAME"), name_template_r6), \u0275\u0275pureFunction2(36, _c1, \u0275\u0275pipeBind1(19, 29, "SYSTEMS.ZONE_FIELD_DESCRIPTION"), description_template_r7), \u0275\u0275pureFunction3(39, _c2, \u0275\u0275pipeBind1(20, 31, "COMMON.ACTIONS"), actions_template_r8, ctx.zones().length > 1)))("color", ctx.viewing_original() ? \u0275\u0275pureFunction0(47, _c4) : ctx.changed_colours())("can_reorder", !ctx.viewing_original());
    }
  }, dependencies: [
    ProgressBarComponent,
    TooltipDirective,
    IconComponent,
    SimpleTableComponent,
    ItemSearchFieldComponent,
    FormsModule,
    NgControlStatus,
    NgModel,
    RouterModule,
    RouterLink,
    TranslatePipe
  ], styles: ["\n[_nghost-%COMP%] {\n  height: 100%;\n  width: 100%;\n}\n[desc][_ngcontent-%COMP%] {\n  min-width: 8rem;\n}\n/*# sourceMappingURL=system-zones.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SystemZonesComponent, [{
    type: Component,
    args: [{ selector: "system-zones", template: `
        <div class="flex h-full w-full flex-col">
            <section class="mt-4 mb-2 flex items-center space-x-2 px-4">
                <item-search-field
                    [placeholder]="'SYSTEMS.ZONE_SEARCH' | translate"
                    class="h-12 flex-1"
                    [query_fn]="query_fn"
                    [exclude]="exclude_fn"
                    [clear_on_select]="true"
                    [ngModel]="null"
                    (ngModelChange)="addPendingZone($event)"
                />
            </section>
            <section class="mb-2 flex items-center space-x-2 px-4">
                <button
                    btn
                    ripple
                    [disabled]="!has_changes()"
                    class="inverse flex-1"
                    (click)="clearChanges()"
                >
                    {{ 'COMMON.CLEAR' | translate }}
                </button>
                <button
                    btn
                    ripple
                    class="inverse flex-1"
                    type="button"
                    [disabled]="!has_changes()"
                    [attr.aria-pressed]="viewing_original()"
                    (click)="show_original.set(!show_original())"
                >
                    {{ 'SYSTEMS.VIEW_ORIGINAL' | translate }}
                </button>
                <button
                    btn
                    ripple
                    class="flex-1"
                    [disabled]="!has_changes()"
                    (click)="saveChanges()"
                >
                    {{ 'COMMON.SAVE_CHANGES' | translate }}
                </button>
            </section>
            @if (zone_issues()) {
                <div
                    class="item-center border-warning bg-warning/10 mx-4 mb-2 flex gap-2 overflow-hidden rounded-sm border"
                >
                    <div
                        class="bg-warning text-warning-content flex h-full items-center p-1 text-2xl"
                    >
                        <icon>brightness_alert</icon>
                    </div>
                    <div class="mono px-2 py-3 text-xs">
                        {{ zone_issues() }}
                    </div>
                </div>
            }
            <section class="h-1/2 w-full flex-1 overflow-auto px-4">
                <app-progress-bar
                    mode="indeterminate"
                    class="w-full"
                    [class.invisible]="!loading().zones"
                />
                <simple-table
                    class="block text-sm"
                    [data]="viewing_original() ? original_zones() : zones()"
                    [columns]="[
                        {
                            key: 'name',
                            sticky: 'start',
                            name: 'SYSTEMS.ZONE_FIELD_NAME' | translate,
                            content: name_template,
                            size: 'minmax(14rem, 1fr)',
                        },
                        {
                            key: 'description',
                            priority: 1,
                            name: 'SYSTEMS.ZONE_FIELD_DESCRIPTION' | translate,
                            content: description_template,
                        },
                        {
                            key: 'actions',
                            sticky: 'end',
                            name: 'COMMON.ACTIONS' | translate,
                            hide_name: true,
                            size: '3.5rem',
                            content: actions_template,
                            show: zones().length > 1,
                        },
                    ]"
                    [color]="viewing_original() ? {} : changed_colours()"
                    [can_reorder]="!viewing_original()"
                    (ondrop)="reorder($event)"
                    empty_message="No zones for selected system"
                />
                <div class="h-12 w-full"></div>
                <ng-template #name_template let-row="row">
                    <div
                        class="flex w-full min-w-0 flex-col items-start overflow-hidden px-4 py-2 leading-snug"
                    >
                        <a
                            class="max-w-full truncate text-left font-medium underline"
                            [routerLink]="['/zones', row.id]"
                        >
                            {{ row.name }}
                        </a>
                        <div class="flex max-w-full items-center gap-2">
                            <span class="truncate font-mono text-xs opacity-60">
                                {{ row.id }}
                            </span>
                            <!-- The row tint alone does not show the state -->
                            @if (!viewing_original() && isUnsaved(row)) {
                                <span tag="warning">
                                    {{ 'SYSTEMS.ZONE_UNSAVED' | translate }}
                                </span>
                            }
                        </div>
                    </div>
                </ng-template>
                <ng-template #description_template let-data="data">
                    <div
                        class="w-full overflow-hidden px-4 py-2 text-left text-xs select-text"
                    >
                        {{ data }}
                        @if (!data) {
                            <span class="opacity-60">
                                {{
                                    'SYSTEMS.ZONE_DESCRIPTION_EMPTY' | translate
                                }}
                            </span>
                        }
                    </div>
                </ng-template>
                <ng-template #actions_template let-row="row">
                    <div class="mx-auto flex items-center gap-1 px-2 py-1">
                        <button
                            icon
                            default
                            error
                            ripple
                            [appTooltip]="'SYSTEMS.ZONE_REMOVE' | translate"
                            [attr.aria-label]="
                                ('SYSTEMS.ZONE_REMOVE' | translate) +
                                ': ' +
                                row.name
                            "
                            (click)="removeZone(row)"
                        >
                            <icon>delete</icon>
                        </button>
                    </div>
                </ng-template>
            </section>
        </div>
    `, imports: [
      ProgressBarComponent,
      TooltipDirective,
      IconComponent,
      TranslatePipe,
      SimpleTableComponent,
      ItemSearchFieldComponent,
      FormsModule,
      RouterModule
    ], styles: ["/* angular:styles/component:css;265a28f30129d2f6;/home/runner/work/backoffice/backoffice/src/app/systems/system-zones.component.ts */\n:host {\n  height: 100%;\n  width: 100%;\n}\n[desc] {\n  min-width: 8rem;\n}\n/*# sourceMappingURL=system-zones.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SystemZonesComponent, { className: "SystemZonesComponent", filePath: "src/app/systems/system-zones.component.ts", lineNumber: 205 });
})();
export {
  SystemZonesComponent
};
//# debugId=cf5304ac-a7d5-5991-99f9-35fc7632d5d0
//# sourceMappingURL=chunk-YYV77PRB.js.map
