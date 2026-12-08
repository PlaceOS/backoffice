import {
  DomainStateService
} from "./chunk-XKRJT45S.js";
import "./chunk-RLZRUWOS.js";
import {
  SimpleTableComponent
} from "./chunk-JMPNXVPU.js";
import "./chunk-BTZKDZA5.js";
import "./chunk-2JOZDCGF.js";
import "./chunk-YW557C2F.js";
import "./chunk-MDMOADGU.js";
import "./chunk-YW3LI7CW.js";
import "./chunk-2HJAZUDD.js";
import "./chunk-W5HAYPJF.js";
import "./chunk-RTN7MIAH.js";
import "./chunk-KVBO52IO.js";
import "./chunk-JZT43TP2.js";
import "./chunk-WKU6NAJG.js";
import "./chunk-45KSUBOM.js";
import "./chunk-W5TIFF77.js";
import "./chunk-5LKTQZED.js";
import "./chunk-K7VAID6Z.js";
import "./chunk-DELJJCIJ.js";
import {
  ProgressBarComponent
} from "./chunk-WEBCAYCN.js";
import "./chunk-MVEFWTB4.js";
import "./chunk-J7UIOKFA.js";
import "./chunk-J24VJC73.js";
import "./chunk-APPOM3BM.js";
import "./chunk-TCQX5TOL.js";
import "./chunk-T3FLJUD4.js";
import {
  notifySuccess
} from "./chunk-HRDPZXMX.js";
import "./chunk-USWNIZOI.js";
import "./chunk-N43NTTQN.js";
import "./chunk-A6VGRDHN.js";
import "./chunk-SRTXX4K5.js";
import "./chunk-XNCZCMET.js";
import "./chunk-OTF7M54K.js";
import "./chunk-KD2DQPJY.js";
import "./chunk-L32UNL5T.js";
import "./chunk-FPML376G.js";
import "./chunk-7YP2WRT3.js";
import "./chunk-AY4XICOG.js";
import "./chunk-XTSGXPDQ.js";
import "./chunk-3NHYYNWQ.js";
import "./chunk-VVR274MA.js";
import {
  TranslatePipe
} from "./chunk-MFC6L22K.js";
import {
  i18n
} from "./chunk-C4A2JXCY.js";
import "./chunk-SGELKTWT.js";
import "./chunk-WBNSBJJ6.js";
import {
  copyToClipboard
} from "./chunk-Y2QSYZTA.js";
import {
  IconComponent
} from "./chunk-VSSORW3N.js";
import "./chunk-MPVATYYR.js";
import {
  TooltipDirective
} from "./chunk-YKSJMJQR.js";
import "./chunk-MYWDYMDC.js";
import "./chunk-2566FKCY.js";
import "./chunk-A5R57BAV.js";
import {
  Component,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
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
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction7,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵresolveWindow,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-T5QDWZ72.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// src/app/domains/domain-applications.component.ts
var _c0 = (a0) => ({ key: "name", sticky: "start", name: "Name", content: a0 });
var _c1 = (a0, a1) => ({ key: "redirect_uri", priority: 3, name: a0, content: a1, size: "20rem" });
var _c2 = (a0, a1) => ({ key: "uid", priority: 2, name: a0, content: a1, size: "17rem" });
var _c3 = (a0, a1) => ({ key: "secret", priority: 5, name: a0, content: a1 });
var _c4 = (a0) => ({ key: "scopes", priority: 4, name: "Scopes", content: a0 });
var _c5 = (a0, a1) => ({ key: "subsystems", priority: 6, name: a0, content: a1 });
var _c6 = (a0, a1) => ({ key: "actions", sticky: "end", name: a0, hide_name: true, size: "6rem", sortable: false, content: a1 });
var _c7 = (a0, a1, a2, a3, a4, a5, a6) => [a0, a1, a2, a3, a4, a5, a6];
var _c8 = () => [];
function DomainApplicationsComponent_ng_template_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r1 = ctx.row;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r1.name);
  }
}
function DomainApplicationsComponent_ng_template_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r2 = ctx.row;
    \u0275\u0275property("href", row_r2.redirect_uri, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r2.redirect_uri, " ");
  }
}
function DomainApplicationsComponent_ng_template_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r3 = ctx.row;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r3.uid);
  }
}
function DomainApplicationsComponent_ng_template_20_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 20);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "DOMAINS.SECRET_HIDDEN"));
  }
}
function DomainApplicationsComponent_ng_template_20_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r5 = \u0275\u0275nextContext().row;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r5.secret);
  }
}
function DomainApplicationsComponent_ng_template_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 16)(1, "button", 17);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("click", function DomainApplicationsComponent_ng_template_20_Template_button_click_1_listener() {
      const row_r5 = \u0275\u0275restoreView(_r4).row;
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.copySecret(row_r5));
    });
    \u0275\u0275elementStart(3, "icon");
    \u0275\u0275text(4, "content_copy");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "button", 18);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275listener("mousedown", function DomainApplicationsComponent_ng_template_20_Template_button_mousedown_5_listener() {
      const row_r5 = \u0275\u0275restoreView(_r4).row;
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.setShowSecret(row_r5.id, true));
    })("touchstart", function DomainApplicationsComponent_ng_template_20_Template_button_touchstart_5_listener() {
      const row_r5 = \u0275\u0275restoreView(_r4).row;
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.setShowSecret(row_r5.id, true));
    })("mouseup", function DomainApplicationsComponent_ng_template_20_Template_button_mouseup_5_listener() {
      const row_r5 = \u0275\u0275restoreView(_r4).row;
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.setShowSecret(row_r5.id, false));
    }, \u0275\u0275resolveWindow)("touchend", function DomainApplicationsComponent_ng_template_20_Template_button_touchend_5_listener() {
      const row_r5 = \u0275\u0275restoreView(_r4).row;
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.setShowSecret(row_r5.id, false));
    }, \u0275\u0275resolveWindow);
    \u0275\u0275elementStart(7, "icon");
    \u0275\u0275text(8, "visibility");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 19);
    \u0275\u0275conditionalCreate(10, DomainApplicationsComponent_ng_template_20_Conditional_10_Template, 3, 3, "span", 20);
    \u0275\u0275conditionalCreate(11, DomainApplicationsComponent_ng_template_20_Conditional_11_Template, 2, 1, "span");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r5 = ctx.row;
    const ctx_r5 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(2, 4, "DOMAINS.COPY_SECRET"));
    \u0275\u0275advance(4);
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(6, 6, "DOMAINS.VIEW_SECRET"));
    \u0275\u0275advance(5);
    \u0275\u0275conditional(!ctx_r5.show_secret()[row_r5.id] ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r5.show_secret()[row_r5.id] ? 11 : -1);
  }
}
function DomainApplicationsComponent_ng_template_22_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const subsystem_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(subsystem_r7);
  }
}
function DomainApplicationsComponent_ng_template_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275repeaterCreate(1, DomainApplicationsComponent_ng_template_22_For_2_Template, 2, 1, "span", 22, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r8 = ctx.row;
    \u0275\u0275advance();
    \u0275\u0275repeater(row_r8.subsystems || \u0275\u0275pureFunction0(0, _c8));
  }
}
function DomainApplicationsComponent_ng_template_24_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const scope_r9 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(scope_r9);
  }
}
function DomainApplicationsComponent_ng_template_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23);
    \u0275\u0275repeaterCreate(1, DomainApplicationsComponent_ng_template_24_For_2_Template, 2, 1, "span", 22, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r10 = ctx.row;
    const ctx_r5 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r5.scopeList(row_r10));
  }
}
function DomainApplicationsComponent_ng_template_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 24)(1, "button", 17);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("click", function DomainApplicationsComponent_ng_template_26_Template_button_click_1_listener() {
      const row_r12 = \u0275\u0275restoreView(_r11).row;
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.editApplication(row_r12));
    });
    \u0275\u0275elementStart(3, "icon");
    \u0275\u0275text(4, "edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "button", 25);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275listener("click", function DomainApplicationsComponent_ng_template_26_Template_button_click_5_listener() {
      const row_r12 = \u0275\u0275restoreView(_r11).row;
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.removeApplication(row_r12));
    });
    \u0275\u0275elementStart(7, "icon");
    \u0275\u0275text(8, "delete");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(2, 2, "DOMAINS.APPLICATION_EDIT"));
    \u0275\u0275advance(4);
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(6, 4, "DOMAINS.APPLICATION_REMOVE"));
  }
}
var DomainApplicationsComponent = class _DomainApplicationsComponent {
  _service = inject(DomainStateService);
  /** List of applications associated with the active domain */
  applications = this._service.applications;
  loading = this._service.loading;
  show_secret = signal(
    {},
    ...ngDevMode ? [{ debugName: "show_secret" }] : (
      /* istanbul ignore next */
      []
    )
  );
  newApplication = () => this._service.editApplication();
  editApplication = (item) => this._service.editApplication(item);
  removeApplication = (item) => this._service.deleteApplication(item);
  scopeList = (item) => `${item.scopes || ""}`.split(/\s+/).filter((_) => !!_);
  get item() {
    return this._service.active_item;
  }
  copySecret(item) {
    this.setShowSecret(item.id, false);
    copyToClipboard(item.secret);
    notifySuccess(i18n("DOMAINS.COPIED_SECRET"));
  }
  setShowSecret(id, value) {
    if (!!this.show_secret()[id] === value)
      return;
    this.show_secret.update((state) => __spreadProps(__spreadValues({}, state), { [id]: value }));
  }
  static \u0275fac = function DomainApplicationsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DomainApplicationsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DomainApplicationsComponent, selectors: [["domain-applications"]], decls: 28, vars: 48, consts: [["name_template", ""], ["redirect_template", ""], ["client_id_template", ""], ["secret_template", ""], ["subsystems_template", ""], ["scopes_template", ""], ["actions_template", ""], [1, "flex", "h-full", "w-full", "flex-col"], ["header", "", 1, "px-4", "pt-4"], ["btn", "", 1, "mb-4", "w-full", "sm:w-40", 3, "click"], [1, "h-1/2", "w-full", "flex-1", "overflow-auto", "px-4", "pb-4"], ["mode", "indeterminate", 1, "w-full"], [1, "block", "text-sm", 3, "data", "columns", "sortable", "empty_message"], [1, "px-4", "py-3", "font-medium"], ["target", "_blank", 1, "block", "max-w-full", "truncate", "px-4", "py-3", "font-mono", "text-xs", "underline", 3, "href"], [1, "px-4", "py-3", "font-mono", "text-xs"], [1, "flex", "items-center", "gap-2", "px-2", "py-1"], ["icon", "", "default", "", "ripple", "", 3, "click", "appTooltip"], ["icon", "", "default", "", "ripple", "", 3, "mousedown", "touchstart", "mouseup", "touchend", "appTooltip"], [1, "font-mono", "text-xs"], [1, "bg-base-200", "rounded-sm", "p-2"], ["role", "list", "aria-label", "Subsystems", 1, "flex", "max-w-80", "flex-wrap", "gap-1", "px-4", "py-3"], ["tag", "", "role", "listitem"], ["role", "list", "aria-label", "Scopes", 1, "flex", "max-w-80", "flex-wrap", "gap-1", "px-4", "py-3"], [1, "mx-auto", "flex", "items-center", "gap-1", "px-2", "py-1"], ["icon", "", "default", "", "error", "", "ripple", "", 3, "click", "appTooltip"]], template: function DomainApplicationsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 7)(1, "div", 8)(2, "button", 9);
      \u0275\u0275listener("click", function DomainApplicationsComponent_Template_button_click_2_listener() {
        return ctx.newApplication();
      });
      \u0275\u0275text(3);
      \u0275\u0275pipe(4, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(5, "div", 10);
      \u0275\u0275element(6, "app-progress-bar", 11)(7, "simple-table", 12);
      \u0275\u0275pipe(8, "translate");
      \u0275\u0275pipe(9, "translate");
      \u0275\u0275pipe(10, "translate");
      \u0275\u0275pipe(11, "translate");
      \u0275\u0275pipe(12, "translate");
      \u0275\u0275pipe(13, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(14, DomainApplicationsComponent_ng_template_14_Template, 2, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(16, DomainApplicationsComponent_ng_template_16_Template, 2, 2, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(18, DomainApplicationsComponent_ng_template_18_Template, 2, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(20, DomainApplicationsComponent_ng_template_20_Template, 12, 8, "ng-template", null, 3, \u0275\u0275templateRefExtractor)(22, DomainApplicationsComponent_ng_template_22_Template, 3, 1, "ng-template", null, 4, \u0275\u0275templateRefExtractor)(24, DomainApplicationsComponent_ng_template_24_Template, 3, 0, "ng-template", null, 5, \u0275\u0275templateRefExtractor)(26, DomainApplicationsComponent_ng_template_26_Template, 9, 6, "ng-template", null, 6, \u0275\u0275templateRefExtractor);
    }
    if (rf & 2) {
      const name_template_r13 = \u0275\u0275reference(15);
      const redirect_template_r14 = \u0275\u0275reference(17);
      const client_id_template_r15 = \u0275\u0275reference(19);
      const secret_template_r16 = \u0275\u0275reference(21);
      const subsystems_template_r17 = \u0275\u0275reference(23);
      const scopes_template_r18 = \u0275\u0275reference(25);
      const actions_template_r19 = \u0275\u0275reference(27);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 7, "DOMAINS.APPLICATION_NEW"), " ");
      \u0275\u0275advance(3);
      \u0275\u0275classProp("invisible", ctx.loading() !== true);
      \u0275\u0275advance();
      \u0275\u0275property("data", ctx.applications)("columns", \u0275\u0275pureFunction7(40, _c7, \u0275\u0275pureFunction1(21, _c0, name_template_r13), \u0275\u0275pureFunction2(23, _c1, \u0275\u0275pipeBind1(8, 9, "DOMAINS.FIELD_REDIRECT_URI"), redirect_template_r14), \u0275\u0275pureFunction2(26, _c2, \u0275\u0275pipeBind1(9, 11, "DOMAINS.FIELD_CLIENT_ID"), client_id_template_r15), \u0275\u0275pureFunction2(29, _c3, \u0275\u0275pipeBind1(10, 13, "DOMAINS.FIELD_CLIENT_SECRET"), secret_template_r16), \u0275\u0275pureFunction1(32, _c4, scopes_template_r18), \u0275\u0275pureFunction2(34, _c5, \u0275\u0275pipeBind1(11, 15, "DOMAINS.APP_SUBSYSTEMS"), subsystems_template_r17), \u0275\u0275pureFunction2(37, _c6, \u0275\u0275pipeBind1(12, 17, "COMMON.ACTIONS"), actions_template_r19)))("sortable", true)("empty_message", \u0275\u0275pipeBind1(13, 19, "DOMAINS.APPLICATIONS_EMPTY"));
    }
  }, dependencies: [
    ProgressBarComponent,
    TooltipDirective,
    SimpleTableComponent,
    IconComponent,
    TranslatePipe
  ], styles: ["\n[_nghost-%COMP%] {\n  height: 100%;\n  width: 100%;\n}\n[role=table][_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  min-width: 56rem;\n}\n/*# sourceMappingURL=domain-applications.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DomainApplicationsComponent, [{
    type: Component,
    args: [{ selector: "domain-applications", template: `
        <div class="flex h-full w-full flex-col">
            <div header class="px-4 pt-4">
                <button
                    btn
                    class="mb-4 w-full sm:w-40"
                    (click)="newApplication()"
                >
                    {{ 'DOMAINS.APPLICATION_NEW' | translate }}
                </button>
            </div>
            <div class="h-1/2 w-full flex-1 overflow-auto px-4 pb-4">
                <app-progress-bar
                    mode="indeterminate"
                    class="w-full"
                    [class.invisible]="loading() !== true"
                />
                <simple-table
                    class="block text-sm"
                    [data]="applications"
                    [columns]="[
                        {
                            key: 'name',
                            sticky: 'start',
                            name: 'Name',
                            content: name_template,
                        },
                        {
                            key: 'redirect_uri',
                            priority: 3,
                            name: 'DOMAINS.FIELD_REDIRECT_URI' | translate,
                            content: redirect_template,
                            size: '20rem',
                        },
                        {
                            key: 'uid',
                            priority: 2,
                            name: 'DOMAINS.FIELD_CLIENT_ID' | translate,
                            content: client_id_template,
                            size: '17rem',
                        },
                        {
                            key: 'secret',
                            priority: 5,
                            name: 'DOMAINS.FIELD_CLIENT_SECRET' | translate,
                            content: secret_template,
                        },
                        {
                            key: 'scopes',
                            priority: 4,
                            name: 'Scopes',
                            content: scopes_template,
                        },
                        {
                            key: 'subsystems',
                            priority: 6,
                            name: 'DOMAINS.APP_SUBSYSTEMS' | translate,
                            content: subsystems_template,
                        },
                        {
                            key: 'actions',
                            sticky: 'end',
                            name: 'COMMON.ACTIONS' | translate,
                            hide_name: true,
                            size: '6rem',
                            sortable: false,
                            content: actions_template,
                        },
                    ]"
                    [sortable]="true"
                    [empty_message]="'DOMAINS.APPLICATIONS_EMPTY' | translate"
                />
            </div>
        </div>
        <ng-template #name_template let-row="row">
            <div class="px-4 py-3 font-medium">{{ row.name }}</div>
        </ng-template>
        <ng-template #redirect_template let-row="row">
            <a
                [href]="row.redirect_uri"
                target="_blank"
                class="block max-w-full truncate px-4 py-3 font-mono text-xs underline"
            >
                {{ row.redirect_uri }}
            </a>
        </ng-template>
        <ng-template #client_id_template let-row="row">
            <div class="px-4 py-3 font-mono text-xs">{{ row.uid }}</div>
        </ng-template>
        <ng-template #secret_template let-row="row">
            <div class="flex items-center gap-2 px-2 py-1">
                <button
                    icon
                    default
                    ripple
                    (click)="copySecret(row)"
                    [appTooltip]="'DOMAINS.COPY_SECRET' | translate"
                >
                    <icon>content_copy</icon>
                </button>
                <button
                    icon
                    default
                    ripple
                    (mousedown)="setShowSecret(row.id, true)"
                    (touchstart)="setShowSecret(row.id, true)"
                    (window:mouseup)="setShowSecret(row.id, false)"
                    (window:touchend)="setShowSecret(row.id, false)"
                    [appTooltip]="'DOMAINS.VIEW_SECRET' | translate"
                >
                    <icon>visibility</icon>
                </button>
                <div class="font-mono text-xs">
                    @if (!show_secret()[row.id]) {
                        <span class="bg-base-200 rounded-sm p-2">{{
                            'DOMAINS.SECRET_HIDDEN' | translate
                        }}</span>
                    }
                    @if (show_secret()[row.id]) {
                        <span>{{ row.secret }}</span>
                    }
                </div>
            </div>
        </ng-template>
        <ng-template #subsystems_template let-row="row">
            <div
                class="flex max-w-80 flex-wrap gap-1 px-4 py-3"
                role="list"
                aria-label="Subsystems"
            >
                @for (subsystem of row.subsystems || []; track subsystem) {
                    <span tag role="listitem">{{ subsystem }}</span>
                }
            </div>
        </ng-template>
        <ng-template #scopes_template let-row="row">
            <div
                class="flex max-w-80 flex-wrap gap-1 px-4 py-3"
                role="list"
                aria-label="Scopes"
            >
                @for (scope of scopeList(row); track scope) {
                    <span tag role="listitem">{{ scope }}</span>
                }
            </div>
        </ng-template>
        <ng-template #actions_template let-row="row">
            <div class="mx-auto flex items-center gap-1 px-2 py-1">
                <button
                    icon
                    default
                    ripple
                    [appTooltip]="'DOMAINS.APPLICATION_EDIT' | translate"
                    (click)="editApplication(row)"
                >
                    <icon>edit</icon>
                </button>
                <button
                    icon
                    default
                    error
                    ripple
                    [appTooltip]="'DOMAINS.APPLICATION_REMOVE' | translate"
                    (click)="removeApplication(row)"
                >
                    <icon>delete</icon>
                </button>
            </div>
        </ng-template>
    `, imports: [
      ProgressBarComponent,
      TooltipDirective,
      SimpleTableComponent,
      IconComponent,
      TranslatePipe
    ], styles: ["/* angular:styles/component:css;17bc51cfbb521883;/home/runner/work/backoffice/backoffice/src/app/domains/domain-applications.component.ts */\n:host {\n  height: 100%;\n  width: 100%;\n}\n[role=table] > div {\n  min-width: 56rem;\n}\n/*# sourceMappingURL=domain-applications.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DomainApplicationsComponent, { className: "DomainApplicationsComponent", filePath: "src/app/domains/domain-applications.component.ts", lineNumber: 207 });
})();
export {
  DomainApplicationsComponent
};
//# debugId=da128c9d-27be-573d-8e7e-bb2bdd156b39
//# sourceMappingURL=chunk-TEGZOFBW.js.map
