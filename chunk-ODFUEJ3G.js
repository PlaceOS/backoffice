import {
  DriverStateService
} from "./chunk-65U5RSB7.js";
import "./chunk-4DPWEEXT.js";
import {
  MarkdownPipe
} from "./chunk-XCYHTTBH.js";
import {
  ItemTimestampsComponent
} from "./chunk-B5UR6NTE.js";
import {
  SettingsFormComponent
} from "./chunk-6CRYYZ5I.js";
import "./chunk-XG2UHBKE.js";
import "./chunk-XGPANFPL.js";
import "./chunk-RHN3OXNU.js";
import "./chunk-WIPCOUVN.js";
import "./chunk-S2SB26WJ.js";
import "./chunk-OQTL7VNL.js";
import "./chunk-QCXUCRNS.js";
import "./chunk-CHA4OOP2.js";
import {
  ResourceNamePipe
} from "./chunk-WOCL6M2Y.js";
import {
  refocusIfLost
} from "./chunk-ZLI2MDQJ.js";
import "./chunk-TPDHL3PI.js";
import "./chunk-73ZIQ5ZT.js";
import {
  ActiveItemService
} from "./chunk-JGLRBVEL.js";
import "./chunk-T4UC4IGR.js";
import "./chunk-I7FF7CU7.js";
import "./chunk-YMSLEYPF.js";
import "./chunk-6I4MOTJB.js";
import "./chunk-RTHU4XEB.js";
import "./chunk-GWY5SFIC.js";
import "./chunk-WKU6NAJG.js";
import "./chunk-MJKMSE2U.js";
import "./chunk-LNZW7QPO.js";
import "./chunk-5MHTSNXM.js";
import {
  SpinnerComponent
} from "./chunk-TLCQIXCX.js";
import {
  copyText
} from "./chunk-EBMIEMLI.js";
import "./chunk-MNUUZ7A5.js";
import "./chunk-7JKRY253.js";
import "./chunk-3FV4IYV2.js";
import "./chunk-7IWEKDQ7.js";
import "./chunk-2ULLNPDE.js";
import {
  RouterLink,
  RouterModule
} from "./chunk-3LEOF4YV.js";
import "./chunk-XCGD35EN.js";
import "./chunk-CCRTAEU6.js";
import "./chunk-WXEPIGRB.js";
import "./chunk-ZQCGAG5H.js";
import "./chunk-KKZJTZNE.js";
import "./chunk-GHADS22E.js";
import "./chunk-OTF7M54K.js";
import "./chunk-L2Q22MKN.js";
import "./chunk-ZLNYX3MW.js";
import "./chunk-4DP4D7UR.js";
import "./chunk-SPYPJVZM.js";
import {
  TranslatePipe
} from "./chunk-LOVYFBPX.js";
import {
  i18n
} from "./chunk-NH77SELP.js";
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
import {
  AsyncPipe
} from "./chunk-RICEPD7D.js";
import {
  Component,
  Injector,
  ViewChild,
  inject,
  setClassMetadata,
  viewChild,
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
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵqueryAdvance,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuerySignal
} from "./chunk-SS35FG4L.js";
import "./chunk-RQBZITXC.js";

// src/app/drivers/driver-about.component.ts
var _c0 = ["settings_section"];
var _c1 = (a0) => ["/repositories", a0, "about"];
function DriverAboutComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 19)(4, "a", 20);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 3, "DRIVERS.DEFAULT_URI"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("href", ctx_r0.item().default_uri, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.item().default_uri);
  }
}
function DriverAboutComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 21);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "DRIVERS.DEFAULT_PORT"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.item().default_port, " ");
  }
}
function DriverAboutComponent_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "hr", 22);
    \u0275\u0275elementStart(1, "div", 23)(2, "h3", 24);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "div", 25);
    \u0275\u0275pipe(6, "markdown");
    \u0275\u0275pipe(7, "async");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "COMMON.FIELD_DESCRIPTION"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("innerHTML", \u0275\u0275pipeBind1(7, 6, \u0275\u0275pipeBind1(6, 4, ctx_r0.item()?.description)), \u0275\u0275sanitizeHtml);
  }
}
function DriverAboutComponent_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 16, 0);
    \u0275\u0275element(2, "a-settings-form", 26);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("merge", true)("id", ctx_r0.item().id)("settings", ctx_r0.item().settings);
  }
}
function DriverAboutComponent_Conditional_52_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 17)(1, "p");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 27);
    \u0275\u0275listener("click", function DriverAboutComponent_Conditional_52_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r2);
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
function DriverAboutComponent_Conditional_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275element(1, "app-spinner", 28);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 1, "DRIVERS.LOADING_SETTINGS"));
  }
}
var DriverAboutComponent = class _DriverAboutComponent {
  _service = inject(DriverStateService);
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
  updateDriver = () => this._service.updateDriver();
  recompile = () => this._service.recompileDriver();
  reload = () => this._service.reloadDriver();
  item = this._service.item;
  copyCommit() {
    void copyText(this.item()?.commit || "", i18n("COMMON.COMMIT_HASH_COPIED"));
  }
  static \u0275fac = function DriverAboutComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DriverAboutComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DriverAboutComponent, selectors: [["driver-about"]], viewQuery: function DriverAboutComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx._settings_section, _c0, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance();
    }
  }, decls: 54, vars: 48, consts: [["settings_section", ""], [1, "p-4"], [1, "mb-4", "flex", "flex-col", "space-y-2", "sm:flex-row", "sm:space-y-0", "sm:space-x-2"], [1, "flex-1", "sm:w-1/3"], [1, "border-base-200", "grid", "gap-2", "rounded-sm", "border", "p-4"], [1, "flex", "items-center", "text-sm", "font-medium"], [1, "text-sm", "underline", "select-text", 3, "routerLink"], [1, "mono", "truncate", "text-sm", "select-text"], [3, "created_at", "updated_at"], [1, "flex", "items-center", "overflow-hidden"], ["ripple", "", "type", "button", 1, "max-w-full", 3, "click", "appTooltip"], [1, "inline-block", "max-w-full", "truncate", "text-xs", "select-all"], [1, "mono", "truncate", "text-sm", "select-text", 3, "appTooltip"], [1, "mx-auto", "mt-2", "flex", "items-center", "justify-between", "space-x-2"], ["icon", "", "default", "", "ripple", "", 3, "click", "appTooltip"], [1, "my-4"], ["tabindex", "-1", 1, "outline-none", "focus-visible:outline-2", "focus-visible:outline-offset-2", "focus-visible:outline-solid"], ["role", "alert", 1, "flex", "flex-col", "items-center", "gap-4", "p-8"], [1, "flex", "flex-col", "items-center", "justify-center"], [1, "overflow-hidden", "underline", "select-all"], ["target", "_blank", 1, "mono", "block", "w-full", "truncate", "text-sm", 3, "href"], [1, "mono", "text-sm", "select-text"], [1, "text-base-300", "my-4"], [1, "border-base-200", "w-full", "rounded-sm", "border"], [1, "bg-base-200", "w-full", "rounded-sm", "p-4", "text-lg", "font-medium"], [1, "markdown", "selectable", "w-full", "overflow-auto", "p-4", "text-sm", 3, "innerHTML"], [3, "merge", "id", "settings"], ["btn", "", "type", "button", 3, "click"], ["diameter", "48", 1, "mb-4"]], template: function DriverAboutComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 1)(1, "section", 2)(2, "div", 3)(3, "div", 4);
      \u0275\u0275conditionalCreate(4, DriverAboutComponent_Conditional_4_Template, 6, 5);
      \u0275\u0275conditionalCreate(5, DriverAboutComponent_Conditional_5_Template, 5, 4);
      \u0275\u0275elementStart(6, "div", 5);
      \u0275\u0275text(7);
      \u0275\u0275pipe(8, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "div")(10, "a", 6);
      \u0275\u0275text(11);
      \u0275\u0275pipe(12, "resourceName");
      \u0275\u0275pipe(13, "async");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(14, "div", 5);
      \u0275\u0275text(15);
      \u0275\u0275pipe(16, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "div", 7);
      \u0275\u0275text(18);
      \u0275\u0275elementEnd();
      \u0275\u0275element(19, "item-timestamps", 8);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(20, "div", 3)(21, "div", 4)(22, "div", 5);
      \u0275\u0275text(23);
      \u0275\u0275pipe(24, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "div", 9)(26, "button", 10);
      \u0275\u0275pipe(27, "translate");
      \u0275\u0275listener("click", function DriverAboutComponent_Template_button_click_26_listener() {
        return ctx.copyCommit();
      });
      \u0275\u0275elementStart(28, "code", 11);
      \u0275\u0275text(29);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(30, "div", 5);
      \u0275\u0275text(31);
      \u0275\u0275pipe(32, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(33, "div", 9)(34, "div", 12);
      \u0275\u0275text(35);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(36, "div", 13)(37, "button", 14);
      \u0275\u0275pipe(38, "translate");
      \u0275\u0275listener("click", function DriverAboutComponent_Template_button_click_37_listener() {
        return ctx.updateDriver();
      });
      \u0275\u0275elementStart(39, "icon");
      \u0275\u0275text(40, "update");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(41, "button", 14);
      \u0275\u0275pipe(42, "translate");
      \u0275\u0275listener("click", function DriverAboutComponent_Template_button_click_41_listener() {
        return ctx.recompile();
      });
      \u0275\u0275elementStart(43, "icon");
      \u0275\u0275text(44, "build");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(45, "button", 14);
      \u0275\u0275pipe(46, "translate");
      \u0275\u0275listener("click", function DriverAboutComponent_Template_button_click_45_listener() {
        return ctx.reload();
      });
      \u0275\u0275elementStart(47, "icon");
      \u0275\u0275text(48, "refresh");
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275conditionalCreate(49, DriverAboutComponent_Conditional_49_Template, 8, 8);
      \u0275\u0275element(50, "hr", 15);
      \u0275\u0275conditionalCreate(51, DriverAboutComponent_Conditional_51_Template, 3, 3, "section", 16)(52, DriverAboutComponent_Conditional_52_Template, 7, 8, "div", 17)(53, DriverAboutComponent_Conditional_53_Template, 5, 3, "div", 18);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275styleProp("grid-template-columns", "6rem auto");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.item().default_uri ? 4 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.item().default_port ? 5 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 25, "REPOS.SINGULAR"), " ");
      \u0275\u0275advance(3);
      \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(46, _c1, ctx.item().repository_id));
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 30, \u0275\u0275pipeBind2(12, 27, ctx.item().repository_id, "repository")) || ctx.item().repository_id);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(16, 32, "DRIVERS.MODULE_NAME"), " ");
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", ctx.item()?.module_name, " ");
      \u0275\u0275advance();
      \u0275\u0275property("created_at", ctx.item().created_at)("updated_at", ctx.item().updated_at);
      \u0275\u0275advance(2);
      \u0275\u0275styleProp("grid-template-columns", "5.5rem auto");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(24, 34, "COMMON.GIT_COMMIT"), " ");
      \u0275\u0275advance(3);
      \u0275\u0275property("appTooltip", ctx.item().commit);
      \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(27, 36, "COMMON.COPY") + " " + ctx.item().commit);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", ctx.item().commit, " ");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(32, 38, "DRIVERS.FILENAME"), " ");
      \u0275\u0275advance(3);
      \u0275\u0275property("appTooltip", ctx.item().file_name);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.item().file_name, " ");
      \u0275\u0275advance(2);
      \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(38, 40, "COMMON.UPDATE"));
      \u0275\u0275advance(4);
      \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(42, 42, "DRIVERS.RECOMPILE"));
      \u0275\u0275advance(4);
      \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(46, 44, "DRIVERS.RELOAD"));
      \u0275\u0275advance(4);
      \u0275\u0275conditional(ctx.item()?.description ? 49 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.item().settings ? 51 : ctx.settings_error() ? 52 : 53);
    }
  }, dependencies: [
    SpinnerComponent,
    TooltipDirective,
    ItemTimestampsComponent,
    IconComponent,
    SettingsFormComponent,
    RouterModule,
    RouterLink,
    TranslatePipe,
    MarkdownPipe,
    ResourceNamePipe,
    AsyncPipe
  ], styles: ["\n[_nghost-%COMP%] {\n  height: 100%;\n  width: 100%;\n}\nlabel[_ngcontent-%COMP%] {\n  width: 6rem;\n}\n/*# sourceMappingURL=driver-about.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DriverAboutComponent, [{
    type: Component,
    args: [{ selector: "driver-about", template: `
        <div class="p-4">
            <section
                class="mb-4 flex flex-col space-y-2 sm:flex-row sm:space-y-0 sm:space-x-2"
            >
                <div class="flex-1 sm:w-1/3">
                    <div
                        class="border-base-200 grid gap-2 rounded-sm border p-4"
                        [style.gridTemplateColumns]="'6rem auto'"
                    >
                        @if (item().default_uri) {
                            <div class="flex items-center text-sm font-medium">
                                {{ 'DRIVERS.DEFAULT_URI' | translate }}
                            </div>
                            <div class="overflow-hidden underline select-all">
                                <a
                                    class="mono block w-full truncate text-sm"
                                    [href]="item().default_uri"
                                    target="_blank"
                                    >{{ item().default_uri }}</a
                                >
                            </div>
                        }
                        @if (item().default_port) {
                            <div class="flex items-center text-sm font-medium">
                                {{ 'DRIVERS.DEFAULT_PORT' | translate }}
                            </div>
                            <div class="mono text-sm select-text">
                                {{ item().default_port }}
                            </div>
                        }
                        <div class="flex items-center text-sm font-medium">
                            {{ 'REPOS.SINGULAR' | translate }}
                        </div>
                        <div>
                            <a
                                [routerLink]="[
                                    '/repositories',
                                    item().repository_id,
                                    'about',
                                ]"
                                class="text-sm underline select-text"
                            >
                                {{
                                    (item().repository_id
                                        | resourceName: 'repository'
                                        | async) || item().repository_id
                                }}</a
                            >
                        </div>
                        <div class="flex items-center text-sm font-medium">
                            {{ 'DRIVERS.MODULE_NAME' | translate }}
                        </div>
                        <div class="mono truncate text-sm select-text">
                            {{ item()?.module_name }}
                        </div>
                        <item-timestamps
                            [created_at]="item().created_at"
                            [updated_at]="item().updated_at"
                        />
                    </div>
                </div>
                <div class="flex-1 sm:w-1/3">
                    <div
                        class="border-base-200 grid gap-2 rounded-sm border p-4"
                        [style.gridTemplateColumns]="'5.5rem auto'"
                    >
                        <div class="flex items-center text-sm font-medium">
                            {{ 'COMMON.GIT_COMMIT' | translate }}
                        </div>
                        <div class="flex items-center overflow-hidden">
                            <button
                                ripple
                                type="button"
                                class="max-w-full"
                                [appTooltip]="item().commit"
                                [attr.aria-label]="
                                    ('COMMON.COPY' | translate) +
                                    ' ' +
                                    item().commit
                                "
                                (click)="copyCommit()"
                            >
                                <code
                                    class="inline-block max-w-full truncate text-xs select-all"
                                >
                                    {{ item().commit }}
                                </code>
                            </button>
                        </div>
                        <div class="flex items-center text-sm font-medium">
                            {{ 'DRIVERS.FILENAME' | translate }}
                        </div>
                        <div class="flex items-center overflow-hidden">
                            <div
                                class="mono truncate text-sm select-text"
                                [appTooltip]="item().file_name"
                            >
                                {{ item().file_name }}
                            </div>
                        </div>
                        <div
                            class="mx-auto mt-2 flex items-center justify-between space-x-2"
                        >
                            <button
                                icon
                                default
                                ripple
                                [appTooltip]="'COMMON.UPDATE' | translate"
                                (click)="updateDriver()"
                            >
                                <icon>update</icon>
                            </button>
                            <button
                                icon
                                default
                                ripple
                                [appTooltip]="'DRIVERS.RECOMPILE' | translate"
                                (click)="recompile()"
                            >
                                <icon>build</icon>
                            </button>
                            <button
                                icon
                                default
                                ripple
                                [appTooltip]="'DRIVERS.RELOAD' | translate"
                                (click)="reload()"
                            >
                                <icon>refresh</icon>
                            </button>
                        </div>
                    </div>
                </div>
            </section>
            @if (item()?.description) {
                <hr class="text-base-300 my-4" />
                <div class="border-base-200 w-full rounded-sm border">
                    <h3
                        class="bg-base-200 w-full rounded-sm p-4 text-lg font-medium"
                    >
                        {{ 'COMMON.FIELD_DESCRIPTION' | translate }}
                    </h3>
                    <div
                        class="markdown selectable w-full overflow-auto p-4 text-sm"
                        [innerHTML]="item()?.description | markdown | async"
                    ></div>
                </div>
            }
            <hr class="my-4" />
            @if (item().settings) {
                <section
                    #settings_section
                    tabindex="-1"
                    class="outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid"
                >
                    <a-settings-form
                        [merge]="true"
                        [id]="item().id"
                        [settings]="item().settings"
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
                <div class="flex flex-col items-center justify-center">
                    <app-spinner class="mb-4" diameter="48" />
                    <p>{{ 'DRIVERS.LOADING_SETTINGS' | translate }}</p>
                </div>
            }
        </div>
    `, imports: [
      SpinnerComponent,
      TooltipDirective,
      ItemTimestampsComponent,
      IconComponent,
      TranslatePipe,
      SettingsFormComponent,
      MarkdownPipe,
      ResourceNamePipe,
      RouterModule,
      AsyncPipe
    ], styles: ["/* angular:styles/component:css;dbaa0f367382d68f;/home/runner/work/backoffice/backoffice/src/app/drivers/driver-about.component.ts */\n:host {\n  height: 100%;\n  width: 100%;\n}\nlabel {\n  width: 6rem;\n}\n/*# sourceMappingURL=driver-about.component.css.map */\n"] }]
  }], null, { _settings_section: [{ type: ViewChild, args: ["settings_section", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DriverAboutComponent, { className: "DriverAboutComponent", filePath: "src/app/drivers/driver-about.component.ts", lineNumber: 234 });
})();
export {
  DriverAboutComponent
};
//# debugId=4c634959-3d65-542c-b7c1-08f70350d12f
//# sourceMappingURL=chunk-ODFUEJ3G.js.map
