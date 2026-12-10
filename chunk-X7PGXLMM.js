import {
  dismissToast,
  pauseToast,
  resumeToast,
  toasts
} from "./chunk-PFBYCF3F.js";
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
import "./chunk-YKSJMJQR.js";
import "./chunk-MYWDYMDC.js";
import {
  LiveAnnouncer,
  Overlay,
  TemplatePortal
} from "./chunk-2566FKCY.js";
import "./chunk-A5R57BAV.js";
import {
  Component,
  DestroyRef,
  TemplateRef,
  ViewChild,
  ViewContainerRef,
  effect,
  inject,
  setClassMetadata,
  untracked,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵanimateEnter,
  ɵɵanimateLeave,
  ɵɵattribute,
  ɵɵclassMap,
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
  ɵɵproperty,
  ɵɵqueryAdvance,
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
  ɵɵviewQuerySignal
} from "./chunk-T5QDWZ72.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// src/app/ui/controls/toast-outlet.component.ts
var _c0 = ["panel"];
var _forTrack0 = ($index, $item) => $item.id;
function ToastOutletComponent_ng_template_0_For_3_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 10);
    \u0275\u0275listener("click", function ToastOutletComponent_ng_template_0_For_3_Conditional_8_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const toast_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.act(toast_r2));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const toast_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", toast_r2.action, " ");
  }
}
function ToastOutletComponent_ng_template_0_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275animateLeave("toast-leave");
    \u0275\u0275animateEnter("toast-enter");
    \u0275\u0275elementStart(1, "div", 4)(2, "div", 5, 1);
    \u0275\u0275listener("mouseenter", function ToastOutletComponent_ng_template_0_For_3_Template_div_mouseenter_2_listener() {
      const toast_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.pause(toast_r2));
    })("focusin", function ToastOutletComponent_ng_template_0_For_3_Template_div_focusin_2_listener() {
      const toast_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.pause(toast_r2));
    })("mouseleave", function ToastOutletComponent_ng_template_0_For_3_Template_div_mouseleave_2_listener() {
      const toast_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const toast_el_r4 = \u0275\u0275reference(3);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.resume(toast_r2, toast_el_r4));
    })("focusout", function ToastOutletComponent_ng_template_0_For_3_Template_div_focusout_2_listener($event) {
      const toast_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const toast_el_r4 = \u0275\u0275reference(3);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.resume(toast_r2, toast_el_r4, $event.relatedTarget));
    });
    \u0275\u0275elementStart(4, "div", 6);
    \u0275\u0275element(5, "icon", 7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 8);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(8, ToastOutletComponent_ng_template_0_For_3_Conditional_8_Template, 2, 1, "button", 9);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const toast_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275classMap(toast_r2.type);
    \u0275\u0275advance(3);
    \u0275\u0275property("icon", ctx_r2.iconFor(toast_r2.type));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(toast_r2.message);
    \u0275\u0275advance();
    \u0275\u0275conditional(toast_r2.action ? 8 : -1);
  }
}
function ToastOutletComponent_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275repeaterCreate(2, ToastOutletComponent_ng_template_0_For_3_Template, 9, 5, "div", 3, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 1, "COMMON.NOTIFICATIONS"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.list());
  }
}
var TOAST_ICONS = {
  success: { content: "done" },
  info: { content: "info" },
  error: { content: "error" },
  warn: { content: "warning" },
  warning: { content: "warning" },
  pending: { content: "pending" }
};
var ToastOutletComponent = class _ToastOutletComponent {
  _overlay = inject(Overlay);
  _announcer = inject(LiveAnnouncer);
  _panel = viewChild.required("panel", __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_panel" } : (
    /* istanbul ignore next */
    {}
  )), { read: TemplateRef }));
  _overlay_ref = this._overlay.create({
    positionStrategy: this._overlay.position().global().centerHorizontally().bottom("0"),
    panelClass: "toast-pane"
  });
  /** Id of the newest toast shown so far */
  _last_id = -1;
  list = toasts;
  constructor() {
    const view_container = inject(ViewContainerRef);
    effect(() => {
      const list = this.list();
      const newest = list[list.length - 1];
      if (!newest || newest.id === this._last_id)
        return;
      this._last_id = newest.id;
      if (!this._overlay_ref.hasAttached()) {
        this._overlay_ref.attach(new TemplatePortal(this._panel(), view_container));
      } else {
        this._moveToTop();
      }
      untracked(() => this._announcer.announce(newest.message, newest.type === "error" ? "assertive" : "polite"));
    });
    inject(DestroyRef).onDestroy(() => this._overlay_ref.dispose());
  }
  /** Move the pane above the dialogs opened after it */
  _moveToTop() {
    const host = this._overlay_ref.hostElement;
    const parent = host.parentElement;
    if (!parent || !host.nextSibling)
      return;
    if (typeof parent.moveBefore === "function") {
      parent.moveBefore(host, null);
    } else {
      parent.appendChild(host);
    }
  }
  /** Icon to show at the start of a toast of the given type */
  iconFor(type) {
    return TOAST_ICONS[type] ?? TOAST_ICONS["info"];
  }
  pause(toast) {
    pauseToast(toast.id);
  }
  /**
   * Start the toast timer again once neither the pointer nor the focus is
   * on the toast. `next_focus` is the element that gets focus next, if any.
   */
  resume(toast, element, next_focus) {
    const focused = next_focus instanceof Node ? element.contains(next_focus) : element.contains(document.activeElement);
    if (focused || element.matches(":hover"))
      return;
    resumeToast(toast.id);
  }
  act(toast) {
    toast.on_action();
    dismissToast(toast.id);
  }
  static \u0275fac = function ToastOutletComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ToastOutletComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ToastOutletComponent, selectors: [["app-toast-outlet"]], viewQuery: function ToastOutletComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx._panel, _c0, 5, TemplateRef);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance();
    }
  }, decls: 2, vars: 0, consts: [["panel", ""], ["toast_el", ""], ["role", "region", 1, "toast-stack"], [1, "toast-slot"], [1, "toast-clip"], [1, "toast", 3, "mouseenter", "focusin", "mouseleave", "focusout"], [1, "toast-icon"], [3, "icon"], [1, "toast-message"], ["type", "button"], ["type", "button", 3, "click"]], template: function ToastOutletComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275template(0, ToastOutletComponent_ng_template_0_Template, 4, 3, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    }
  }, dependencies: [IconComponent, TranslatePipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ToastOutletComponent, [{
    type: Component,
    args: [{
      selector: "app-toast-outlet",
      template: `
        <ng-template #panel>
            <div
                class="toast-stack"
                role="region"
                [attr.aria-label]="'COMMON.NOTIFICATIONS' | translate"
            >
                @for (toast of list(); track toast.id) {
                    <div
                        class="toast-slot"
                        animate.enter="toast-enter"
                        animate.leave="toast-leave"
                    >
                        <div class="toast-clip">
                            <div
                                #toast_el
                                class="toast"
                                [class]="toast.type"
                                (mouseenter)="pause(toast)"
                                (focusin)="pause(toast)"
                                (mouseleave)="resume(toast, toast_el)"
                                (focusout)="
                                    resume(
                                        toast,
                                        toast_el,
                                        $event.relatedTarget
                                    )
                                "
                            >
                                <div class="toast-icon">
                                    <icon [icon]="iconFor(toast.type)" />
                                </div>
                                <span class="toast-message">{{
                                    toast.message
                                }}</span>
                                @if (toast.action) {
                                    <button type="button" (click)="act(toast)">
                                        {{ toast.action }}
                                    </button>
                                }
                            </div>
                        </div>
                    </div>
                }
            </div>
        </ng-template>
    `,
      imports: [IconComponent, TranslatePipe]
    }]
  }], () => [], { _panel: [{ type: ViewChild, args: ["panel", __spreadProps(__spreadValues({}, {
    read: TemplateRef
  }), { isSignal: true })] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ToastOutletComponent, { className: "ToastOutletComponent", filePath: "src/app/ui/controls/toast-outlet.component.ts", lineNumber: 94 });
})();
export {
  ToastOutletComponent
};
//# debugId=f3cf9230-f4ef-5068-af61-51ef8fb7ae6c
//# sourceMappingURL=chunk-X7PGXLMM.js.map
