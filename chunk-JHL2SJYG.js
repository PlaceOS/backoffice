import {
  DateFromPipe
} from "./chunk-Y2QRBCZH.js";
import {
  formatDateTime
} from "./chunk-KGXKPED3.js";
import {
  TooltipDirective
} from "./chunk-YKSJMJQR.js";
import {
  Component,
  Input,
  computed,
  input,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-T5QDWZ72.js";

// src/app/ui/relative-time.component.ts
var RelativeTimeComponent = class _RelativeTimeComponent {
  /** Time in milliseconds */
  time = input.required(
    ...ngDevMode ? [{ debugName: "time" }] : (
      /* istanbul ignore next */
      []
    )
  );
  iso = computed(
    () => new Date(this.time()).toISOString(),
    ...ngDevMode ? [{ debugName: "iso" }] : (
      /* istanbul ignore next */
      []
    )
  );
  absolute = computed(
    () => formatDateTime(this.time()),
    ...ngDevMode ? [{ debugName: "absolute" }] : (
      /* istanbul ignore next */
      []
    )
  );
  static \u0275fac = function RelativeTimeComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RelativeTimeComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RelativeTimeComponent, selectors: [["app-relative-time"]], inputs: { time: [1, "time"] }, decls: 3, vars: 5, consts: [[1, "select-text", 3, "appTooltip"]], template: function RelativeTimeComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "time", 0);
      \u0275\u0275text(1);
      \u0275\u0275pipe(2, "dateFrom");
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275property("appTooltip", ctx.absolute());
      \u0275\u0275attribute("datetime", ctx.iso());
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 3, ctx.time()), " ");
    }
  }, dependencies: [TooltipDirective, DateFromPipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RelativeTimeComponent, [{
    type: Component,
    args: [{
      selector: "app-relative-time",
      template: `
        <time
            class="select-text"
            [attr.datetime]="iso()"
            [appTooltip]="absolute()"
        >
            {{ time() | dateFrom }}
        </time>
    `,
      imports: [TooltipDirective, DateFromPipe]
    }]
  }], null, { time: [{ type: Input, args: [{ isSignal: true, alias: "time", required: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RelativeTimeComponent, { className: "RelativeTimeComponent", filePath: "src/app/ui/relative-time.component.ts", lineNumber: 23 });
})();

export {
  RelativeTimeComponent
};
//# debugId=a3d37583-692e-5966-8b65-c2c1954b12d9
//# sourceMappingURL=chunk-JHL2SJYG.js.map
