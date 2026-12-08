import {
  Component,
  ElementRef,
  Input,
  Output,
  afterRenderEffect,
  inject,
  input,
  model,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵdomProperty,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-T5QDWZ72.js";

// src/app/ui/controls/tabs.component.ts
function TabsComponent_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "button", 1);
    \u0275\u0275domListener("click", function TabsComponent_For_1_Template_button_click_0_listener() {
      const $index_r2 = \u0275\u0275restoreView(_r1).$index;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.selectedIndex.set($index_r2));
    });
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const label_r4 = ctx.$implicit;
    const $index_r2 = ctx.$index;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275domProperty("id", ctx_r2.tabId($index_r2))("tabIndex", $index_r2 === ctx_r2.selectedIndex() ? 0 : -1);
    \u0275\u0275attribute("aria-selected", $index_r2 === ctx_r2.selectedIndex())("aria-controls", $index_r2 === ctx_r2.selectedIndex() ? ctx_r2.panelId($index_r2) : null);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", label_r4, " ");
  }
}
var next_id = 0;
var TabsComponent = class _TabsComponent {
  _element = inject(ElementRef);
  _id = `app-tabs-${next_id++}`;
  /** Text of each tab */
  labels = input(
    [],
    ...ngDevMode ? [{ debugName: "labels" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Index of the selected tab */
  selectedIndex = model(
    0,
    ...ngDevMode ? [{ debugName: "selectedIndex" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Accessible name of the row of tabs */
  label = input(
    null,
    ...ngDevMode ? [{ debugName: "label" }] : (
      /* istanbul ignore next */
      []
    )
  );
  constructor() {
    afterRenderEffect(() => {
      const row = this._element.nativeElement;
      const tab = row.querySelectorAll("[role=tab]")[this.selectedIndex()];
      if (!tab)
        return;
      const row_box = row.getBoundingClientRect();
      const tab_box = tab.getBoundingClientRect();
      row.scrollLeft += Math.min(0, tab_box.left - row_box.left) + Math.max(0, tab_box.right - row_box.right);
    });
  }
  /** `id` of the tab at `index` */
  tabId(index) {
    return `${this._id}-tab-${index}`;
  }
  /** `id` that the panel of the tab at `index` must have */
  panelId(index) {
    return `${this._id}-panel-${index}`;
  }
  onKeydown(event) {
    const count = this.labels().length;
    const current = this.selectedIndex();
    const next = {
      ArrowRight: (current + 1) % count,
      ArrowLeft: (current - 1 + count) % count,
      Home: 0,
      End: count - 1
    }[event.key] ?? -1;
    if (next < 0 || !count)
      return;
    event.preventDefault();
    this.selectedIndex.set(next);
    this._element.nativeElement.querySelectorAll("[role=tab]")[next]?.focus();
  }
  static \u0275fac = function TabsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TabsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TabsComponent, selectors: [["app-tabs"]], hostAttrs: ["role", "tablist", 1, "tabs"], hostVars: 1, hostBindings: function TabsComponent_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("keydown", function TabsComponent_keydown_HostBindingHandler($event) {
        return ctx.onKeydown($event);
      });
    }
    if (rf & 2) {
      \u0275\u0275attribute("aria-label", ctx.label());
    }
  }, inputs: { labels: [1, "labels"], selectedIndex: [1, "selectedIndex"], label: [1, "label"] }, outputs: { selectedIndex: "selectedIndexChange" }, decls: 2, vars: 0, consts: [["type", "button", "role", "tab", "ripple", "", 1, "tab", 3, "id", "tabIndex"], ["type", "button", "role", "tab", "ripple", "", 1, "tab", 3, "click", "id", "tabIndex"]], template: function TabsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275repeaterCreate(0, TabsComponent_For_1_Template, 2, 5, "button", 0, \u0275\u0275repeaterTrackByIndex);
    }
    if (rf & 2) {
      \u0275\u0275repeater(ctx.labels());
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TabsComponent, [{
    type: Component,
    args: [{
      selector: "app-tabs",
      template: `
        @for (label of labels(); track $index) {
            <button
                type="button"
                role="tab"
                class="tab"
                ripple
                [id]="tabId($index)"
                [attr.aria-selected]="$index === selectedIndex()"
                [attr.aria-controls]="
                    $index === selectedIndex() ? panelId($index) : null
                "
                [tabIndex]="$index === selectedIndex() ? 0 : -1"
                (click)="selectedIndex.set($index)"
            >
                {{ label }}
            </button>
        }
    `,
      host: {
        role: "tablist",
        "[attr.aria-label]": "label()",
        class: "tabs",
        "(keydown)": "onKeydown($event)"
      }
    }]
  }], () => [], { labels: [{ type: Input, args: [{ isSignal: true, alias: "labels", required: false }] }], selectedIndex: [{ type: Input, args: [{ isSignal: true, alias: "selectedIndex", required: false }] }, { type: Output, args: ["selectedIndexChange"] }], label: [{ type: Input, args: [{ isSignal: true, alias: "label", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TabsComponent, { className: "TabsComponent", filePath: "src/app/ui/controls/tabs.component.ts", lineNumber: 48 });
})();

export {
  TabsComponent
};
//# debugId=75f35cd0-c01e-5711-ad46-fe87f5d20663
//# sourceMappingURL=chunk-H2FI2HNA.js.map
