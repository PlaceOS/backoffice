import {
  takeUntilDestroyed
} from "./chunk-MJKMSE2U.js";
import {
  openConfirmModal
} from "./chunk-5MHTSNXM.js";
import {
  SpinnerComponent
} from "./chunk-TLCQIXCX.js";
import {
  DialogTitleDirective
} from "./chunk-4DP4D7UR.js";
import {
  Dialog,
  DialogRef
} from "./chunk-SPYPJVZM.js";
import {
  TranslatePipe
} from "./chunk-LOVYFBPX.js";
import {
  i18n
} from "./chunk-NH77SELP.js";
import {
  IconComponent
} from "./chunk-C53DEHYR.js";
import {
  Component,
  DestroyRef,
  ElementRef,
  Input,
  Output,
  filter,
  inject,
  input,
  merge,
  model,
  output,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-SS35FG4L.js";

// src/app/ui/fullscreen-modal-shell.component.ts
var _c0 = ["*"];
function FullscreenModalShellComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 8);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("click", function FullscreenModalShellComponent_Conditional_5_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 1, "COMMON.CLOSE"));
  }
}
function FullscreenModalShellComponent_Conditional_8_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 9);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.validation(), " ");
  }
}
function FullscreenModalShellComponent_Conditional_8_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275text(1, " Alt \u21E7 S ");
    \u0275\u0275elementEnd();
  }
}
function FullscreenModalShellComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "footer", 6);
    \u0275\u0275conditionalCreate(1, FullscreenModalShellComponent_Conditional_8_Conditional_1_Template, 2, 1, "p", 9);
    \u0275\u0275elementStart(2, "button", 10);
    \u0275\u0275listener("click", function FullscreenModalShellComponent_Conditional_8_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.save.emit());
    });
    \u0275\u0275elementStart(3, "div", 11)(4, "div");
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275element(7, "div", 12);
    \u0275\u0275conditionalCreate(8, FullscreenModalShellComponent_Conditional_8_Conditional_8_Template, 2, 0, "div", 13);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.validation() ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.disable_confirm());
    \u0275\u0275attribute("aria-keyshortcuts", ctx_r1.confirm_text() ? null : "Alt+Shift+S");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.confirm_text() || \u0275\u0275pipeBind1(6, 5, "COMMON.SAVE"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(!ctx_r1.confirm_text() ? 8 : -1);
  }
}
function FullscreenModalShellComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275element(1, "app-spinner", 14);
    \u0275\u0275elementStart(2, "p", 15);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("diameter", 32);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.loading());
  }
}
var EDIT_EVENTS = ["input", "change", "click", "keydown"];
var NAVIGATION_KEYS = /* @__PURE__ */ new Set([
  "Tab",
  "Escape",
  "Shift",
  "Control",
  "Alt",
  "Meta"
]);
var FullscreenModalShellComponent = class _FullscreenModalShellComponent {
  _dialog_ref = inject(DialogRef, { optional: true });
  _dialog = inject(Dialog);
  _confirming = false;
  /** Set once the user edits a field, so closing asks before it drops them */
  touched = false;
  /**
   * Whether a form event may have changed a value. Selects, chips and +/-
   * counters change values without input events, so clicks on buttons or
   * selects and non-navigation keys count as edits too.
   */
  _isEdit(event) {
    const target = event.target;
    if (!target?.closest?.("main") || target.closest("[select-search]"))
      return false;
    if (event instanceof KeyboardEvent) {
      return !NAVIGATION_KEYS.has(event.key);
    }
    if (event.type === "click") {
      return !!target.closest('button, [role="combobox"]');
    }
    return true;
  }
  validation = model(
    "",
    ...ngDevMode ? [{ debugName: "validation" }] : (
      /* istanbul ignore next */
      []
    )
  );
  viewport = signal(
    null,
    ...ngDevMode ? [{ debugName: "viewport" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Text shown over the form while it saves. Closing is blocked meanwhile */
  loading = input(
    "",
    ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  heading = input(
    "Fullscreen Modal",
    ...ngDevMode ? [{ debugName: "heading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  confirm_text = input(
    "",
    ...ngDevMode ? [{ debugName: "confirm_text" }] : (
      /* istanbul ignore next */
      []
    )
  );
  hide_confirm = input(
    false,
    ...ngDevMode ? [{ debugName: "hide_confirm" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Disable the save button, e.g. until required choices are made */
  disable_confirm = input(
    false,
    ...ngDevMode ? [{ debugName: "disable_confirm" }] : (
      /* istanbul ignore next */
      []
    )
  );
  save = output();
  constructor() {
    const host = inject(ElementRef).nativeElement;
    const mark = (event) => {
      if (!this._isEdit(event))
        return;
      this.touched = true;
      if (event.type === "input" || event.type === "change")
        this.validation.set("");
    };
    for (const type of EDIT_EVENTS) {
      host.addEventListener(type, mark, true);
    }
    const viewport = window.visualViewport;
    const resize = () => {
      if (!viewport)
        return;
      const { height, width, offsetTop, offsetLeft } = viewport;
      this.viewport.set({ height, width, offsetTop, offsetLeft });
    };
    resize();
    viewport?.addEventListener("resize", resize);
    viewport?.addEventListener("scroll", resize);
    inject(DestroyRef).onDestroy(() => {
      viewport?.removeEventListener("resize", resize);
      viewport?.removeEventListener("scroll", resize);
      for (const type of EDIT_EVENTS) {
        host.removeEventListener(type, mark, true);
      }
    });
    const ref = this._dialog_ref;
    if (!ref)
      return;
    ref.disableClose = true;
    merge(ref.backdropClick, ref.keydownEvents.pipe(filter((e) => e.key === "Escape"))).pipe(takeUntilDestroyed()).subscribe(() => this.close());
  }
  /**
   * Close the modal, asking first if there are unsaved changes. A modal
   * without a save button has nothing to save, so it does not ask.
   */
  async close() {
    if (!this._dialog_ref || this.loading() || this._confirming)
      return;
    if (this.touched && !this.hide_confirm()) {
      this._confirming = true;
      const details = await openConfirmModal({
        title: i18n("COMMON.DISCARD_CHANGES"),
        content: i18n("COMMON.DISCARD_CHANGES_MSG"),
        icon: { type: "icon", content: "edit_off" },
        confirm_text: i18n("COMMON.DISCARD")
      }, this._dialog);
      this._confirming = false;
      if (details.reason !== "done")
        return;
      details.close();
    }
    this._dialog_ref.close();
  }
  static \u0275fac = function FullscreenModalShellComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FullscreenModalShellComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FullscreenModalShellComponent, selectors: [["fullscreen-modal-shell"], ["", "fs-modal-shell", ""]], hostAttrs: [1, "block", "h-dvh", "w-screen", "overflow-hidden"], inputs: { validation: [1, "validation"], loading: [1, "loading"], heading: [1, "heading"], confirm_text: [1, "confirm_text"], hide_confirm: [1, "hide_confirm"], disable_confirm: [1, "disable_confirm"] }, outputs: { validation: "validationChange", save: "save" }, ngContentSelectors: _c0, decls: 10, vars: 12, consts: [[1, "bg-base-200", "relative", "flex", "h-dvh", "w-screen", "flex-col", "items-center", "overflow-hidden"], [1, "border-base-300", "bg-base-100", "absolute", "top-0", "mx-auto", "h-full", "w-160", "max-w-full", "border-x"], [1, "border-base-300", "bg-base-100", "z-10", "mx-auto", "flex", "w-160", "max-w-full", "shrink-0", "items-center", "justify-between", "border-x", "border-b"], ["appDialogTitle", "", 1, "text-xl", "font-medium"], ["icon", "", "ripple", ""], [1, "z-0", "mx-auto", "min-h-0", "w-156", "max-w-full", "flex-1", "overflow-auto", "p-2"], [1, "border-base-300", "bg-base-100", "z-10", "mx-auto", "flex", "w-160", "max-w-full", "shrink-0", "items-center", "justify-end", "gap-3", "border-x", "border-t"], [1, "bg-base-100/80", "absolute", "inset-0", "z-20", "flex", "flex-col", "items-center", "justify-center", "space-y-2", "p-12"], ["icon", "", "ripple", "", 3, "click"], ["role", "alert", "tabindex", "0", 1, "min-w-0", "flex-1", "overflow-auto", "text-sm", "wrap-anywhere", "text-(--error-text)"], ["btn", "", "ripple", "", 1, "shrink-0", 3, "click", "disabled"], [1, "flex", "items-center", "space-x-2"], [1, "flex-1"], ["aria-hidden", "true", 1, "keycap"], [3, "diameter"], [1, "text-center"]], template: function FullscreenModalShellComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275projectionDef();
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "div", 1);
      \u0275\u0275elementStart(2, "header", 2)(3, "h2", 3);
      \u0275\u0275text(4);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(5, FullscreenModalShellComponent_Conditional_5_Template, 4, 3, "button", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "main", 5);
      \u0275\u0275projection(7);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(8, FullscreenModalShellComponent_Conditional_8_Template, 9, 7, "footer", 6);
      \u0275\u0275conditionalCreate(9, FullscreenModalShellComponent_Conditional_9_Template, 4, 2, "div", 7);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275styleProp("height", ctx.viewport()?.height, "px")("width", ctx.viewport()?.width, "px")("top", ctx.viewport()?.offsetTop, "px")("left", ctx.viewport()?.offsetLeft, "px");
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1(" ", ctx.heading(), " ");
      \u0275\u0275advance();
      \u0275\u0275conditional(!ctx.loading() ? 5 : -1);
      \u0275\u0275advance(3);
      \u0275\u0275conditional(!ctx.loading() && !ctx.hide_confirm() ? 8 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.loading() ? 9 : -1);
    }
  }, dependencies: [
    SpinnerComponent,
    DialogTitleDirective,
    IconComponent,
    TranslatePipe
  ], styles: ["\n[_nghost-%COMP%]    > div[_ngcontent-%COMP%] {\n  container-type: size;\n}\nheader[_ngcontent-%COMP%], \nfooter[_ngcontent-%COMP%] {\n  padding: 1rem 1.5rem;\n}\nfooter[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  max-height: 20cqh;\n}\n@container (width >= 40rem) {\n  footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n    min-width: 8rem;\n    padding-right: 0.5rem;\n  }\n}\n@container (width < 40rem) {\n  footer[_ngcontent-%COMP%] {\n    padding: 0.75rem;\n  }\n  footer[_ngcontent-%COMP%]   .keycap[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n@container (height < 24rem) {\n  header[_ngcontent-%COMP%], \n   footer[_ngcontent-%COMP%] {\n    padding: 0.25rem 0.5rem;\n  }\n  header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n    overflow: hidden;\n    white-space: nowrap;\n    text-overflow: ellipsis;\n  }\n  footer[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    max-height: min(3rem, 32cqh);\n  }\n}\n/*# sourceMappingURL=fullscreen-modal-shell.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FullscreenModalShellComponent, [{
    type: Component,
    args: [{ selector: "fullscreen-modal-shell,[fs-modal-shell]", host: { class: "block h-dvh w-screen overflow-hidden" }, template: `
        <div
            class="bg-base-200 relative flex h-dvh w-screen flex-col items-center overflow-hidden"
            [style.height.px]="viewport()?.height"
            [style.width.px]="viewport()?.width"
            [style.top.px]="viewport()?.offsetTop"
            [style.left.px]="viewport()?.offsetLeft"
        >
            <div
                class="border-base-300 bg-base-100 absolute top-0 mx-auto h-full w-160 max-w-full border-x"
            ></div>
            <header
                class="border-base-300 bg-base-100 z-10 mx-auto flex w-160 max-w-full shrink-0 items-center justify-between border-x border-b"
            >
                <h2 appDialogTitle class="text-xl font-medium">
                    {{ heading() }}
                </h2>
                @if (!loading()) {
                    <button
                        icon
                        ripple
                        [attr.aria-label]="'COMMON.CLOSE' | translate"
                        (click)="close()"
                    >
                        <icon>close</icon>
                    </button>
                }
            </header>
            <main
                class="z-0 mx-auto min-h-0 w-156 max-w-full flex-1 overflow-auto p-2"
            >
                <ng-content />
            </main>
            @if (!loading() && !hide_confirm()) {
                <footer
                    class="border-base-300 bg-base-100 z-10 mx-auto flex w-160 max-w-full shrink-0 items-center justify-end gap-3 border-x border-t"
                >
                    @if (validation()) {
                        <p
                            role="alert"
                            tabindex="0"
                            class="min-w-0 flex-1 overflow-auto text-sm wrap-anywhere text-(--error-text)"
                        >
                            {{ validation() }}
                        </p>
                    }
                    <button
                        btn
                        ripple
                        class="shrink-0"
                        [disabled]="disable_confirm()"
                        [attr.aria-keyshortcuts]="
                            confirm_text() ? null : 'Alt+Shift+S'
                        "
                        (click)="save.emit()"
                    >
                        <div class="flex items-center space-x-2">
                            <div>
                                {{
                                    confirm_text() ||
                                        ('COMMON.SAVE' | translate)
                                }}
                            </div>
                            <div class="flex-1"></div>
                            @if (!confirm_text()) {
                                <div
                                    class="keycap"
                                    aria-hidden="true"
                                >
                                    Alt \u21E7 S
                                </div>
                            }
                        </div>
                    </button>
                </footer>
            }
            @if (loading()) {
                <div
                    class="bg-base-100/80 absolute inset-0 z-20 flex flex-col items-center justify-center space-y-2 p-12"
                >
                    <app-spinner [diameter]="32" />
                    <p class="text-center">{{ loading() }}</p>
                </div>
            }
        </div>
    `, imports: [
      SpinnerComponent,
      DialogTitleDirective,
      TranslatePipe,
      IconComponent
    ], styles: ["/* angular:styles/component:css;d509a6d1bc687ca6;/home/runner/work/backoffice/backoffice/src/app/ui/fullscreen-modal-shell.component.ts */\n:host > div {\n  container-type: size;\n}\nheader,\nfooter {\n  padding: 1rem 1.5rem;\n}\nfooter p {\n  max-height: 20cqh;\n}\n@container (width >= 40rem) {\n  footer button {\n    min-width: 8rem;\n    padding-right: 0.5rem;\n  }\n}\n@container (width < 40rem) {\n  footer {\n    padding: 0.75rem;\n  }\n  footer .keycap {\n    display: none;\n  }\n}\n@container (height < 24rem) {\n  header,\n  footer {\n    padding: 0.25rem 0.5rem;\n  }\n  header h2 {\n    overflow: hidden;\n    white-space: nowrap;\n    text-overflow: ellipsis;\n  }\n  footer p {\n    max-height: min(3rem, 32cqh);\n  }\n}\n/*# sourceMappingURL=fullscreen-modal-shell.component.css.map */\n"] }]
  }], () => [], { validation: [{ type: Input, args: [{ isSignal: true, alias: "validation", required: false }] }, { type: Output, args: ["validationChange"] }], loading: [{ type: Input, args: [{ isSignal: true, alias: "loading", required: false }] }], heading: [{ type: Input, args: [{ isSignal: true, alias: "heading", required: false }] }], confirm_text: [{ type: Input, args: [{ isSignal: true, alias: "confirm_text", required: false }] }], hide_confirm: [{ type: Input, args: [{ isSignal: true, alias: "hide_confirm", required: false }] }], disable_confirm: [{ type: Input, args: [{ isSignal: true, alias: "disable_confirm", required: false }] }], save: [{ type: Output, args: ["save"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FullscreenModalShellComponent, { className: "FullscreenModalShellComponent", filePath: "src/app/ui/fullscreen-modal-shell.component.ts", lineNumber: 171 });
})();

export {
  FullscreenModalShellComponent
};
//# debugId=3625d0a0-3dc1-5649-90d2-987b141779cf
//# sourceMappingURL=chunk-6I4MOTJB.js.map
