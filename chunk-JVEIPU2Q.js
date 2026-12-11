import {
  TenancyStatusComponent
} from "./chunk-LGCNKTH5.js";
import {
  MarkdownPipe
} from "./chunk-XCYHTTBH.js";
import {
  formatDateTime
} from "./chunk-KGXKPED3.js";
import {
  FullscreenModalShellComponent
} from "./chunk-MDBIN5PT.js";
import "./chunk-MJKMSE2U.js";
import "./chunk-46NC5AQQ.js";
import "./chunk-T6Y5GCXL.js";
import {
  copyText
} from "./chunk-LGGNVU5I.js";
import {
  tenancyAvailable
} from "./chunk-7IWEKDQ7.js";
import {
  describeError
} from "./chunk-2ULLNPDE.js";
import {
  notifyError
} from "./chunk-XCGD35EN.js";
import {
  VERSION
} from "./chunk-PCK3AA6T.js";
import "./chunk-KKZJTZNE.js";
import "./chunk-GHADS22E.js";
import "./chunk-OTF7M54K.js";
import "./chunk-4DP4D7UR.js";
import {
  DIALOG_DATA,
  Dialog
} from "./chunk-SPYPJVZM.js";
import {
  TranslatePipe
} from "./chunk-GKLOLKFG.js";
import {
  i18n
} from "./chunk-6EUHOSCC.js";
import {
  root_exports
} from "./chunk-6SNQLZ3Q.js";
import {
  orThrow
} from "./chunk-AWXRCAV3.js";
import "./chunk-RLM3T7XG.js";
import {
  IconComponent
} from "./chunk-C53DEHYR.js";
import "./chunk-DJYN7XWB.js";
import "./chunk-TELGIODZ.js";
import "./chunk-4IYQH6AG.js";
import "./chunk-644V7FIB.js";
import {
  AsyncPipe,
  SlicePipe
} from "./chunk-RICEPD7D.js";
import {
  Component,
  Pipe,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefinePipe,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind3,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-SS35FG4L.js";
import "./chunk-RQBZITXC.js";

// src/app/overlays/changelog-modal.component.ts
function ChangelogModalComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 1);
    \u0275\u0275pipe(1, "markdown");
    \u0275\u0275pipe(2, "async");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("innerHTML", \u0275\u0275pipeBind1(2, 3, \u0275\u0275pipeBind1(1, 1, ctx_r0.changelog)), \u0275\u0275sanitizeHtml);
  }
}
function ChangelogModalComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "icon", 3);
    \u0275\u0275text(2, "playlist_remove");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 4);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 1, "COMMON.CHANGELOG_EMPTY"), " ");
  }
}
var ChangelogModalComponent = class _ChangelogModalComponent {
  _data = inject(DIALOG_DATA);
  changelog = this._data.changelog;
  static \u0275fac = function ChangelogModalComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ChangelogModalComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ChangelogModalComponent, selectors: [["changelog-modal"]], decls: 4, vars: 5, consts: [[3, "heading", "hide_confirm"], [1, "markdown", "changelog", "items-start", 3, "innerHTML"], [1, "flex", "h-[50vh]", "w-full", "flex-col", "items-center", "justify-center", "space-y-4"], [1, "text-7xl"], [1, "text"]], template: function ChangelogModalComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "fullscreen-modal-shell", 0);
      \u0275\u0275pipe(1, "translate");
      \u0275\u0275conditionalCreate(2, ChangelogModalComponent_Conditional_2_Template, 3, 5, "div", 1)(3, ChangelogModalComponent_Conditional_3_Template, 6, 3, "div", 2);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275property("heading", \u0275\u0275pipeBind1(1, 3, "COMMON.CHANGELOG"))("hide_confirm", true);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.changelog ? 2 : 3);
    }
  }, dependencies: [
    FullscreenModalShellComponent,
    IconComponent,
    AsyncPipe,
    MarkdownPipe,
    TranslatePipe
  ], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ChangelogModalComponent, [{
    type: Component,
    args: [{ selector: "changelog-modal", template: `
        <fullscreen-modal-shell
            [heading]="'COMMON.CHANGELOG' | translate"
            [hide_confirm]="true"
        >
            @if (changelog) {
                <div
                    class="markdown changelog items-start"
                    [innerHTML]="changelog | markdown | async"
                ></div>
            } @else {
                <div
                    class="flex h-[50vh] w-full flex-col items-center justify-center space-y-4"
                >
                    <icon class="text-7xl">playlist_remove</icon>
                    <div class="text">
                        {{ 'COMMON.CHANGELOG_EMPTY' | translate }}
                    </div>
                </div>
            }
        </fullscreen-modal-shell>
    `, imports: [
      FullscreenModalShellComponent,
      AsyncPipe,
      MarkdownPipe,
      TranslatePipe,
      IconComponent
    ] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ChangelogModalComponent, { className: "ChangelogModalComponent", filePath: "src/app/overlays/changelog-modal.component.ts", lineNumber: 47 });
})();

// src/app/ui/pipes/date-time.pipe.ts
var DateTimePipe = class _DateTimePipe {
  transform(time) {
    return time ? formatDateTime(time) : "";
  }
  static \u0275fac = function DateTimePipe_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DateTimePipe)();
  };
  static \u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "dateTime", type: _DateTimePipe, pure: true });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DateTimePipe, [{
    type: Pipe,
    args: [{ name: "dateTime" }]
  }], null, null);
})();

// src/app/admin/details.component.ts
function PlaceDetailsComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 22);
    \u0275\u0275listener("click", function PlaceDetailsComponent_Conditional_10_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.changelog(ctx_r1.backoffice_logs()));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "ADMIN.VIEW_CHANGELOG"), " ");
  }
}
function PlaceDetailsComponent_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "h3", 3);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(4, "app-tenancy-status", 23);
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "TENANCY.TITLE"), " ");
  }
}
function PlaceDetailsComponent_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "code", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.backend_version(), " ");
  }
}
function PlaceDetailsComponent_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 22);
    \u0275\u0275listener("click", function PlaceDetailsComponent_Conditional_48_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.changelog(ctx_r1.changelog_data()));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "ADMIN.VIEW_CHANGELOG"), " ");
  }
}
function PlaceDetailsComponent_Conditional_50_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24)(1, "h3", 25);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 26)(4, "div", 27);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div")(8, "code");
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "slice");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 27);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div")(15, "code");
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 27);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div")(21, "code");
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 27);
    \u0275\u0275text(24);
    \u0275\u0275pipe(25, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 28);
    \u0275\u0275text(27);
    \u0275\u0275pipe(28, "dateTime");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const api_r4 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", api_r4.service, " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("grid-template-columns", "7.5rem auto");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 11, "COMMON.GIT_COMMIT"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind3(10, 13, api_r4.commit, 0, 8));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 17, "COMMON.VERSION"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(api_r4.version);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(19, 19, "ADMIN.PLATFORM"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(api_r4.platform_version);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(25, 21, "ADMIN.BUILT_AT"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(28, 23, api_r4.build_time), " ");
  }
}
function PlaceDetailsComponent_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, PlaceDetailsComponent_Conditional_50_For_1_Template, 29, 25, "div", 24, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r1.api_details());
  }
}
function PlaceDetailsComponent_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21)(1, "div", 29);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "ADMIN.BACKEND_SERVICES_EMPTY"), " ");
  }
}
var PlaceDetailsComponent = class _PlaceDetailsComponent {
  tenancy_available = tenancyAvailable;
  _dialog = inject(Dialog);
  /** Current details about the API */
  api_details = signal(
    [],
    ...ngDevMode ? [{ debugName: "api_details" }] : (
      /* istanbul ignore next */
      []
    )
  );
  changelog_data = signal(
    "",
    ...ngDevMode ? [{ debugName: "changelog_data" }] : (
      /* istanbul ignore next */
      []
    )
  );
  backend_version = signal(
    "",
    ...ngDevMode ? [{ debugName: "backend_version" }] : (
      /* istanbul ignore next */
      []
    )
  );
  backoffice_logs = signal(
    "",
    ...ngDevMode ? [{ debugName: "backoffice_logs" }] : (
      /* istanbul ignore next */
      []
    )
  );
  get backoffice_version() {
    return VERSION?.stamp || "";
  }
  get backoffice_tag() {
    return VERSION?.tag || "";
  }
  get backoffice_hash() {
    return VERSION?.hash || "";
  }
  get backoffice_build() {
    return formatDateTime(VERSION.time);
  }
  ngOnInit() {
    this.loadApiDetails();
    this.loadPlatformDetails();
  }
  changelog(log) {
    this._dialog.open(ChangelogModalComponent, {
      data: { changelog: log }
    });
  }
  copy(name, content) {
    void copyText(content, i18n("ADMIN.COPIED", { name }));
  }
  async loadApiDetails() {
    const details = await root_exports.clusterVersion().then(orThrow).catch((err) => {
      notifyError(i18n("ADMIN.BACKEND_SERVICES_ERROR", {
        error: describeError(err)
      }));
      return [];
    });
    this.api_details.set(details);
  }
  async loadPlatformDetails() {
    void this.loadBackofficeChangelog();
    const platform = await root_exports.platformInfo().then(orThrow).catch((err) => {
      notifyError(i18n("ADMIN.BACKEND_SERVICES_ERROR", {
        error: describeError(err)
      }));
      return null;
    });
    if (!platform)
      return;
    const { changelog, version } = platform;
    this.changelog_data.set((changelog ?? "").replace("# Changelog\n\n", ""));
    this.backend_version.set(version);
  }
  /** Loads the backoffice changelog from GitHub. Failure only hides the link. */
  async loadBackofficeChangelog() {
    const response = await fetch("https://raw.githubusercontent.com/PlaceOS/backoffice/develop/CHANGELOG.md").catch(() => null);
    if (!response?.ok)
      return;
    this.backoffice_logs.set(await response.text().catch(() => ""));
  }
  static \u0275fac = function PlaceDetailsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PlaceDetailsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PlaceDetailsComponent, selectors: [["app-engine-details"]], decls: 52, vars: 38, consts: [[1, "my-4", "flex", "items-center", "justify-between", "space-x-2"], [1, "text-2xl"], [1, "bg-base-200", "mb-4", "flex", "items-center", "space-x-2", "rounded-sm", "px-4", "py-2"], [1, "text-lg", "font-medium"], [1, "mono", "ml-2", "opacity-60"], [1, "flex-1"], [1, "p-2", "text-xs", "underline"], [1, "border-base-200", "mb-4", "inline-grid", "gap-2", "rounded-sm", "border", "p-4"], ["for", "version", 1, "flex", "items-center", "text-sm", "font-medium"], [1, "flex", "items-center", "space-x-2"], ["ripple", "", "type", "button", 3, "click"], ["name", "version"], ["ripple", "", "type", "button", 1, "ml-2", 3, "click"], ["name", "tag"], ["for", "hash", 1, "flex", "items-center", "text-sm", "font-medium"], ["name", "hash"], ["for", "build-time", 1, "flex", "items-center", "text-sm", "font-medium"], ["ripple", "", "type", "button", "name", "build-time", 1, "text-left", "text-sm", 3, "click"], [1, "bg-base-200", "flex", "items-center", "space-x-4", "rounded-sm", "px-4", "py-2"], [1, "bg-base-300"], [1, "-mx-2", "flex", "flex-wrap", "py-2"], [1, "flex", "w-full", "flex-col", "items-center", "justify-center", "p-24"], [1, "p-2", "text-xs", "underline", 3, "click"], [1, "mb-4", "block"], [1, "border-base-200", "bg-base-100", "m-2", "min-w-[40%]", "flex-1", "overflow-hidden", "rounded-sm", "border"], [1, "mono", "border-base-200", "w-full", "border-b", "px-4", "py-2"], [1, "inline-grid", "gap-2", "p-4"], [1, "flex", "items-center", "text-sm", "font-medium"], [1, "text-sm"], [1, "border-base-300", "bg-base-200", "rounded-lg", "border", "p-4", "opacity-30"]], template: function PlaceDetailsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "h2", 1);
      \u0275\u0275text(2, "Backoffice & PlaceOS Details");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(3, "div", 2)(4, "h3", 3);
      \u0275\u0275text(5);
      \u0275\u0275pipe(6, "translate");
      \u0275\u0275elementStart(7, "span", 4);
      \u0275\u0275text(8, "Backoffice");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(9, "div", 5);
      \u0275\u0275conditionalCreate(10, PlaceDetailsComponent_Conditional_10_Template, 3, 3, "button", 6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "section", 7)(12, "div", 8);
      \u0275\u0275text(13);
      \u0275\u0275pipe(14, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "div", 9)(16, "button", 10);
      \u0275\u0275pipe(17, "translate");
      \u0275\u0275listener("click", function PlaceDetailsComponent_Template_button_click_16_listener() {
        return ctx.copy("version", ctx.backoffice_version);
      });
      \u0275\u0275elementStart(18, "code", 11);
      \u0275\u0275text(19);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(20, "button", 12);
      \u0275\u0275pipe(21, "translate");
      \u0275\u0275listener("click", function PlaceDetailsComponent_Template_button_click_20_listener() {
        return ctx.copy("tag", ctx.backoffice_tag);
      });
      \u0275\u0275elementStart(22, "code", 13);
      \u0275\u0275text(23);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(24, "div", 14);
      \u0275\u0275text(25);
      \u0275\u0275pipe(26, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "div")(28, "button", 10);
      \u0275\u0275pipe(29, "translate");
      \u0275\u0275listener("click", function PlaceDetailsComponent_Template_button_click_28_listener() {
        return ctx.copy("hash", ctx.backoffice_hash);
      });
      \u0275\u0275elementStart(30, "code", 15);
      \u0275\u0275text(31);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(32, "div", 16);
      \u0275\u0275text(33);
      \u0275\u0275pipe(34, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(35, "div")(36, "button", 17);
      \u0275\u0275pipe(37, "translate");
      \u0275\u0275listener("click", function PlaceDetailsComponent_Template_button_click_36_listener() {
        return ctx.copy("build time", ctx.backoffice_build);
      });
      \u0275\u0275text(38);
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(39, PlaceDetailsComponent_Conditional_39_Template, 5, 3);
      \u0275\u0275elementStart(40, "div", 18)(41, "div", 3);
      \u0275\u0275text(42);
      \u0275\u0275pipe(43, "translate");
      \u0275\u0275elementStart(44, "span", 4);
      \u0275\u0275text(45, "API");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(46, PlaceDetailsComponent_Conditional_46_Template, 2, 1, "code", 19);
      \u0275\u0275element(47, "div", 5);
      \u0275\u0275conditionalCreate(48, PlaceDetailsComponent_Conditional_48_Template, 3, 3, "button", 6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(49, "section", 20);
      \u0275\u0275conditionalCreate(50, PlaceDetailsComponent_Conditional_50_Template, 2, 0)(51, PlaceDetailsComponent_Conditional_51_Template, 4, 3, "div", 21);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 20, "ADMIN.APPLICATION_DETAILS"), " ");
      \u0275\u0275advance(5);
      \u0275\u0275conditional(ctx.backoffice_logs() ? 10 : -1);
      \u0275\u0275advance();
      \u0275\u0275styleProp("grid-template-columns", "6.5rem auto");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 22, "COMMON.VERSION"), " ");
      \u0275\u0275advance(3);
      \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(17, 24, "COMMON.COPY") + " " + ctx.backoffice_version);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", ctx.backoffice_version, " ");
      \u0275\u0275advance();
      \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(21, 26, "COMMON.COPY") + " " + ctx.backoffice_tag);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", ctx.backoffice_tag, " ");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(26, 28, "COMMON.GIT_COMMIT"), " ");
      \u0275\u0275advance(3);
      \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(29, 30, "COMMON.COPY") + " " + ctx.backoffice_hash);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.backoffice_hash);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(34, 32, "ADMIN.BUILD"), " ");
      \u0275\u0275advance(3);
      \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(37, 34, "COMMON.COPY") + " " + ctx.backoffice_build);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", ctx.backoffice_build, " ");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.tenancy_available() ? 39 : -1);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(43, 36, "ADMIN.BACKEND_SERVICES"), " ");
      \u0275\u0275advance(4);
      \u0275\u0275conditional(ctx.backend_version() ? 46 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.changelog_data() ? 48 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.api_details().length > 0 ? 50 : 51);
    }
  }, dependencies: [TenancyStatusComponent, DateTimePipe, TranslatePipe, SlicePipe], styles: ["\n[_nghost-%COMP%] {\n  position: absolute;\n  top: 0;\n  left: 0;\n  padding: 1rem;\n  width: 100%;\n  height: 100%;\n  overflow: auto;\n}\n/*# sourceMappingURL=details.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PlaceDetailsComponent, [{
    type: Component,
    args: [{ selector: "app-engine-details", template: `
        <div class="my-4 flex items-center justify-between space-x-2">
            <h2 class="text-2xl">Backoffice & PlaceOS Details</h2>
        </div>
        <div
            class="bg-base-200 mb-4 flex items-center space-x-2 rounded-sm px-4 py-2"
        >
            <h3 class="text-lg font-medium">
                {{ 'ADMIN.APPLICATION_DETAILS' | translate }}
                <span class="mono ml-2 opacity-60">Backoffice</span>
            </h3>
            <div class="flex-1"></div>
            @if (backoffice_logs()) {
                <button
                    class="p-2 text-xs underline"
                    (click)="changelog(backoffice_logs())"
                >
                    {{ 'ADMIN.VIEW_CHANGELOG' | translate }}
                </button>
            }
        </div>
        <section
            class="border-base-200 mb-4 inline-grid gap-2 rounded-sm border p-4"
            [style.gridTemplateColumns]="'6.5rem auto'"
        >
            <div class="flex items-center text-sm font-medium" for="version">
                {{ 'COMMON.VERSION' | translate }}
            </div>
            <div class="flex items-center space-x-2">
                <button
                    ripple
                    type="button"
                    [attr.aria-label]="
                        ('COMMON.COPY' | translate) + ' ' + backoffice_version
                    "
                    (click)="copy('version', backoffice_version)"
                >
                    <code name="version">
                        {{ backoffice_version }}
                    </code>
                </button>
                <button
                    ripple
                    type="button"
                    class="ml-2"
                    [attr.aria-label]="
                        ('COMMON.COPY' | translate) + ' ' + backoffice_tag
                    "
                    (click)="copy('tag', backoffice_tag)"
                >
                    <code name="tag">
                        {{ backoffice_tag }}
                    </code>
                </button>
            </div>
            <div class="flex items-center text-sm font-medium" for="hash">
                {{ 'COMMON.GIT_COMMIT' | translate }}
            </div>
            <div>
                <button
                    ripple
                    type="button"
                    [attr.aria-label]="
                        ('COMMON.COPY' | translate) + ' ' + backoffice_hash
                    "
                    (click)="copy('hash', backoffice_hash)"
                >
                    <code name="hash">{{ backoffice_hash }}</code>
                </button>
            </div>
            <div class="flex items-center text-sm font-medium" for="build-time">
                {{ 'ADMIN.BUILD' | translate }}
            </div>
            <div>
                <button
                    ripple
                    type="button"
                    name="build-time"
                    class="text-left text-sm"
                    [attr.aria-label]="
                        ('COMMON.COPY' | translate) + ' ' + backoffice_build
                    "
                    (click)="copy('build time', backoffice_build)"
                >
                    {{ backoffice_build }}
                </button>
            </div>
        </section>
        @if (tenancy_available()) {
            <div
                class="bg-base-200 mb-4 flex items-center space-x-2 rounded-sm px-4 py-2"
            >
                <h3 class="text-lg font-medium">
                    {{ 'TENANCY.TITLE' | translate }}
                </h3>
            </div>
            <app-tenancy-status class="mb-4 block" />
        }
        <div
            class="bg-base-200 flex items-center space-x-4 rounded-sm px-4 py-2"
        >
            <div class="text-lg font-medium">
                {{ 'ADMIN.BACKEND_SERVICES' | translate }}
                <span class="mono ml-2 opacity-60">API</span>
            </div>
            @if (backend_version()) {
                <code class="bg-base-300">
                    {{ backend_version() }}
                </code>
            }
            <div class="flex-1"></div>
            @if (changelog_data()) {
                <button
                    class="p-2 text-xs underline"
                    (click)="changelog(changelog_data())"
                >
                    {{ 'ADMIN.VIEW_CHANGELOG' | translate }}
                </button>
            }
        </div>
        <section class="-mx-2 flex flex-wrap py-2">
            @if (api_details().length > 0) {
                @for (api of api_details(); track $index) {
                    <div
                        class="border-base-200 bg-base-100 m-2 min-w-[40%] flex-1 overflow-hidden rounded-sm border"
                    >
                        <h3
                            class="mono border-base-200 w-full border-b px-4 py-2"
                        >
                            {{ api.service }}
                        </h3>
                        <div
                            class="inline-grid gap-2 p-4"
                            [style.gridTemplateColumns]="'7.5rem auto'"
                        >
                            <div class="flex items-center text-sm font-medium">
                                {{ 'COMMON.GIT_COMMIT' | translate }}
                            </div>
                            <div>
                                <code>{{ api.commit | slice: 0 : 8 }}</code>
                            </div>
                            <div class="flex items-center text-sm font-medium">
                                {{ 'COMMON.VERSION' | translate }}
                            </div>
                            <div>
                                <code>{{ api.version }}</code>
                            </div>
                            <div class="flex items-center text-sm font-medium">
                                {{ 'ADMIN.PLATFORM' | translate }}
                            </div>
                            <div>
                                <code>{{ api.platform_version }}</code>
                            </div>
                            <div class="flex items-center text-sm font-medium">
                                {{ 'ADMIN.BUILT_AT' | translate }}
                            </div>
                            <div class="text-sm">
                                {{ api.build_time | dateTime }}
                            </div>
                        </div>
                    </div>
                }
            } @else {
                <div
                    class="flex w-full flex-col items-center justify-center p-24"
                >
                    <div
                        class="border-base-300 bg-base-200 rounded-lg border p-4 opacity-30"
                    >
                        {{ 'ADMIN.BACKEND_SERVICES_EMPTY' | translate }}
                    </div>
                </div>
            }
        </section>
    `, imports: [DateTimePipe, TranslatePipe, SlicePipe, TenancyStatusComponent], styles: ["/* angular:styles/component:css;383297e32172c201;/home/runner/work/backoffice/backoffice/src/app/admin/details.component.ts */\n:host {\n  position: absolute;\n  top: 0;\n  left: 0;\n  padding: 1rem;\n  width: 100%;\n  height: 100%;\n  overflow: auto;\n}\n/*# sourceMappingURL=details.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PlaceDetailsComponent, { className: "PlaceDetailsComponent", filePath: "src/app/admin/details.component.ts", lineNumber: 228 });
})();
export {
  PlaceDetailsComponent
};
//# debugId=8153d6cc-2429-5206-9aa4-46ef5cb00db2
//# sourceMappingURL=chunk-JVEIPU2Q.js.map
