import {
  ResourceNamePipe
} from "./chunk-WOCL6M2Y.js";
import {
  TranslatePipe
} from "./chunk-LOVYFBPX.js";
import {
  PlaceDriverRole
} from "./chunk-AWXRCAV3.js";
import {
  AsyncPipe
} from "./chunk-RICEPD7D.js";
import {
  Component,
  Input,
  computed,
  input,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵreadContextLet,
  ɵɵstoreLet,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-SS35FG4L.js";

// src/app/ui/item-list-label.component.ts
function ItemListLabelComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 2);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "USERS.DELETED"), " ");
  }
}
function ItemListLabelComponent_Conditional_5_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "resourceName");
    \u0275\u0275pipe(2, "async");
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const row_r1 = \u0275\u0275readContextLet(0);
    \u0275\u0275textInterpolate1(" \xB7 ", \u0275\u0275pipeBind1(2, 4, \u0275\u0275pipeBind2(1, 1, row_r1.parent_id, "zone")) || row_r1.parent_id, " ");
  }
}
function ItemListLabelComponent_Conditional_5_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const row_r1 = \u0275\u0275readContextLet(0);
    \u0275\u0275textInterpolate1(" \xB7 ", row_r1.name, " ");
  }
}
function ItemListLabelComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 3)(1, "span", 5);
    \u0275\u0275text(2);
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(3, ItemListLabelComponent_Conditional_5_Conditional_3_Template, 3, 6);
    \u0275\u0275conditionalCreate(4, ItemListLabelComponent_Conditional_5_Conditional_4_Template, 1, 1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    const row_r1 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r1.id);
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r1.parent_id ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r1.name && row_r1.name !== ctx_r1.name() ? 4 : -1);
  }
}
function ItemListLabelComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 4);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.detail(), " ");
  }
}
var ItemListLabelComponent = class _ItemListLabelComponent {
  item = input.required(
    ...ngDevMode ? [{ debugName: "item" }] : (
      /* istanbul ignore next */
      []
    )
  );
  route = input.required(
    ...ngDevMode ? [{ debugName: "route" }] : (
      /* istanbul ignore next */
      []
    )
  );
  name = computed(
    () => {
      const row = this.item();
      return row.display_name || row.custom_name || row.name || "<Unnamed>";
    },
    ...ngDevMode ? [{ debugName: "name" }] : (
      /* istanbul ignore next */
      []
    )
  );
  detail = computed(
    () => {
      const row = this.item();
      const extra = this._extra();
      return row.name && row.name !== this.name() ? `${row.name} \xB7 ${extra}` : extra;
    },
    ...ngDevMode ? [{ debugName: "detail" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _extra() {
    const row = this.item();
    if (this.route() === "modules") {
      if (row.role === PlaceDriverRole.Service)
        return row.uri || row.id;
      if (row.role === PlaceDriverRole.Logic)
        return [row.control_system?.name, row.control_system_id].filter(Boolean).join(" | ") || row.id;
      return row.ip || row.id;
    }
    if (this.route() === "repositories")
      return row.repo_type || row.id;
    return row.id;
  }
  static \u0275fac = function ItemListLabelComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ItemListLabelComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ItemListLabelComponent, selectors: [["item-list-label"]], hostAttrs: [1, "block", "min-w-0"], inputs: { item: [1, "item"], route: [1, "route"] }, decls: 7, vars: 4, consts: [[1, "flex", "min-w-0", "items-center", "gap-2"], [1, "min-w-0", "flex-1", "truncate"], [1, "bg-error", "text-error-content", "shrink-0", "rounded-full", "px-2", "py-0.5", "text-xs"], ["extra", "", 1, "mt-1", "overflow-x-auto", "text-xs", "whitespace-nowrap", "opacity-75"], ["extra", "", 1, "mono", "mt-1", "truncate", "text-xs", "opacity-75"], [1, "mono"]], template: function ItemListLabelComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275declareLet(0);
      \u0275\u0275domElementStart(1, "div", 0)(2, "p", 1);
      \u0275\u0275text(3);
      \u0275\u0275domElementEnd();
      \u0275\u0275conditionalCreate(4, ItemListLabelComponent_Conditional_4_Template, 3, 3, "span", 2);
      \u0275\u0275domElementEnd();
      \u0275\u0275conditionalCreate(5, ItemListLabelComponent_Conditional_5_Template, 5, 3, "div", 3)(6, ItemListLabelComponent_Conditional_6_Template, 2, 1, "div", 4);
    }
    if (rf & 2) {
      const row_r3 = \u0275\u0275storeLet(ctx.item());
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.name());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.route() === "users" && row_r3.deleted ? 4 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.route() === "zones" ? 5 : 6);
    }
  }, dependencies: [AsyncPipe, ResourceNamePipe, TranslatePipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ItemListLabelComponent, [{
    type: Component,
    args: [{
      selector: "item-list-label",
      host: { class: "block min-w-0" },
      imports: [AsyncPipe, ResourceNamePipe, TranslatePipe],
      template: `
        @let row = item();
        <div class="flex min-w-0 items-center gap-2">
            <p class="min-w-0 flex-1 truncate">{{ name() }}</p>
            @if (route() === 'users' && row.deleted) {
                <span
                    class="bg-error text-error-content shrink-0 rounded-full px-2 py-0.5 text-xs"
                >
                    {{ 'USERS.DELETED' | translate }}
                </span>
            }
        </div>
        @if (route() === 'zones') {
            <!-- A touch user can scroll a long ID without opening the record. -->
            <div
                extra
                class="mt-1 overflow-x-auto text-xs whitespace-nowrap opacity-75"
            >
                <span class="mono">{{ row.id }}</span>
                @if (row.parent_id) {
                    \xB7
                    {{
                        (row.parent_id | resourceName: 'zone' | async) ||
                            row.parent_id
                    }}
                }
                @if (row.name && row.name !== name()) {
                    \xB7 {{ row.name }}
                }
            </div>
        } @else {
            <div extra class="mono mt-1 truncate text-xs opacity-75">
                {{ detail() }}
            </div>
        }
    `
    }]
  }], null, { item: [{ type: Input, args: [{ isSignal: true, alias: "item", required: true }] }], route: [{ type: Input, args: [{ isSignal: true, alias: "route", required: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ItemListLabelComponent, { className: "ItemListLabelComponent", filePath: "src/app/ui/item-list-label.component.ts", lineNumber: 60 });
})();

export {
  ItemListLabelComponent
};
//# debugId=dcbf6e3a-82b1-5791-b04d-d9ad87977183
//# sourceMappingURL=chunk-ESVCDUUH.js.map
