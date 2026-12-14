import {
  SimpleTableComponent
} from "./chunk-3DVJVAYC.js";
import "./chunk-YEE5WZYT.js";
import {
  reportInvalidForm
} from "./chunk-4CCR6YDL.js";
import {
  FullscreenModalShellComponent
} from "./chunk-6I4MOTJB.js";
import {
  mapLimit
} from "./chunk-GWY5SFIC.js";
import "./chunk-MJKMSE2U.js";
import {
  HotkeysService
} from "./chunk-LNZW7QPO.js";
import {
  confirmAndRun
} from "./chunk-5MHTSNXM.js";
import "./chunk-TLCQIXCX.js";
import "./chunk-EBMIEMLI.js";
import {
  ProgressBarComponent
} from "./chunk-4CE4BPPS.js";
import "./chunk-7JKRY253.js";
import "./chunk-7IWEKDQ7.js";
import {
  describeError,
  readError
} from "./chunk-2ULLNPDE.js";
import "./chunk-3LEOF4YV.js";
import {
  notifyError,
  notifySuccess
} from "./chunk-XCGD35EN.js";
import {
  AsyncHandler
} from "./chunk-ZQCGAG5H.js";
import "./chunk-KKZJTZNE.js";
import {
  newItem,
  toBody
} from "./chunk-GHADS22E.js";
import "./chunk-OTF7M54K.js";
import {
  SettingsToggleComponent
} from "./chunk-3SZARLHF.js";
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
  FormField,
  form,
  required,
  submit
} from "./chunk-L2Q22MKN.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NG_VALUE_ACCESSOR,
  NgControlStatus,
  NgModel,
  NumberValueAccessor
} from "./chunk-ZLNYX3MW.js";
import {
  DialogCloseDirective,
  DialogTitleDirective
} from "./chunk-4DP4D7UR.js";
import {
  DIALOG_DATA,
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
  SignagePlugin,
  repositories_exports,
  signage_plugins_exports
} from "./chunk-6SNQLZ3Q.js";
import {
  PlaceRepositoryType,
  orThrow,
  orThrowPage
} from "./chunk-AWXRCAV3.js";
import "./chunk-RLM3T7XG.js";
import {
  IconComponent
} from "./chunk-C53DEHYR.js";
import {
  SafePipe
} from "./chunk-DJYN7XWB.js";
import {
  TooltipDirective
} from "./chunk-TELGIODZ.js";
import "./chunk-4IYQH6AG.js";
import "./chunk-644V7FIB.js";
import "./chunk-RICEPD7D.js";
import {
  Component,
  DOCUMENT,
  Input,
  Output,
  ViewChild,
  computed,
  effect,
  forwardRef,
  inject,
  input,
  model,
  output,
  setClassMetadata,
  signal,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵNgOnChangesFeature,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomProperty,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵgetInheritedFactory,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction7,
  ɵɵqueryAdvance,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeResourceUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuerySignal
} from "./chunk-SS35FG4L.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// src/app/admin/signage-plugins/signage-plugin-embed.component.ts
var _c0 = ["plugin_el"];
function SignagePluginEmbedComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElement(0, "iframe", 1, 0);
    \u0275\u0275pipe(2, "safe");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275domProperty("title", ctx_r0.plugin()?.name)("src", \u0275\u0275pipeBind2(2, 2, ctx.href, "resource"), \u0275\u0275sanitizeResourceUrl);
  }
}
var SIGNAGE_PLUGIN_API_VERSION = "signage-plugin/v1";
function resolveSignagePluginUrl(uri, base_uri) {
  if (!uri)
    return null;
  try {
    const url = new URL(uri, base_uri);
    return ["http:", "https:"].includes(url.protocol) ? url : null;
  } catch {
    return null;
  }
}
var SignagePluginEmbedComponent = class _SignagePluginEmbedComponent extends AsyncHandler {
  _document = inject(DOCUMENT);
  plugin = input(
    null,
    ...ngDevMode ? [{ debugName: "plugin" }] : (
      /* istanbul ignore next */
      []
    )
  );
  config = input(
    null,
    ...ngDevMode ? [{ debugName: "config" }] : (
      /* istanbul ignore next */
      []
    )
  );
  play = input(
    0,
    ...ngDevMode ? [{ debugName: "play" }] : (
      /* istanbul ignore next */
      []
    )
  );
  details = model(
    null,
    ...ngDevMode ? [{ debugName: "details" }] : (
      /* istanbul ignore next */
      []
    )
  );
  schema = model(
    {},
    ...ngDevMode ? [{ debugName: "schema" }] : (
      /* istanbul ignore next */
      []
    )
  );
  status = model(
    "unknown",
    ...ngDevMode ? [{ debugName: "status" }] : (
      /* istanbul ignore next */
      []
    )
  );
  plugin_error = output();
  _plugin_el = viewChild(
    "plugin_el",
    ...ngDevMode ? [{ debugName: "_plugin_el" }] : (
      /* istanbul ignore next */
      []
    )
  );
  plugin_url = computed(
    () => resolveSignagePluginUrl(this.plugin()?.uri, this._document.baseURI),
    ...ngDevMode ? [{ debugName: "plugin_url" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _handle_messages = (e) => this._handleMessage(e);
  ngOnInit() {
    this._setupChannels();
  }
  ngOnChanges(changes) {
    if (changes.play && this.play())
      this.send("play");
    if (changes.config && this.config())
      this.send("config", this.config());
  }
  send(type, payload = null) {
    this._plugin_el()?.nativeElement?.contentWindow?.postMessage({ api: SIGNAGE_PLUGIN_API_VERSION, type, payload }, "*");
  }
  _setupChannels() {
    if (!this.plugin()?.uri)
      return;
    this.subscription("channel", () => window.removeEventListener("message", this._handle_messages));
    window.addEventListener("message", this._handle_messages);
  }
  _handleMessage(event) {
    const frame_window = this._plugin_el()?.nativeElement?.contentWindow;
    if (!frame_window || event.source !== frame_window)
      return;
    const msg = event.data;
    if (!msg || msg.api !== SIGNAGE_PLUGIN_API_VERSION || typeof msg.type !== "string")
      return;
    this.status.set(msg.type);
    switch (msg.type) {
      case "loaded":
        this.details.set(msg.payload);
        this.schema.set(msg.payload?.config_schema);
        break;
      case "error":
        this.plugin_error.emit(msg.payload);
        break;
    }
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275SignagePluginEmbedComponent_BaseFactory;
    return function SignagePluginEmbedComponent_Factory(__ngFactoryType__) {
      return (\u0275SignagePluginEmbedComponent_BaseFactory || (\u0275SignagePluginEmbedComponent_BaseFactory = \u0275\u0275getInheritedFactory(_SignagePluginEmbedComponent)))(__ngFactoryType__ || _SignagePluginEmbedComponent);
    };
  })();
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SignagePluginEmbedComponent, selectors: [["signage-plugin-embed"]], viewQuery: function SignagePluginEmbedComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx._plugin_el, _c0, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance();
    }
  }, inputs: { plugin: [1, "plugin"], config: [1, "config"], play: [1, "play"], details: [1, "details"], schema: [1, "schema"], status: [1, "status"] }, outputs: { details: "detailsChange", schema: "schemaChange", status: "statusChange", plugin_error: "plugin_error" }, features: [\u0275\u0275InheritDefinitionFeature, \u0275\u0275NgOnChangesFeature], decls: 1, vars: 1, consts: [["plugin_el", ""], ["sandbox", "allow-scripts", "referrerpolicy", "no-referrer", 3, "title", "src"]], template: function SignagePluginEmbedComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, SignagePluginEmbedComponent_Conditional_0_Template, 3, 5, "iframe", 1);
    }
    if (rf & 2) {
      let tmp_0_0;
      \u0275\u0275conditional((tmp_0_0 = ctx.plugin_url()) ? 0 : -1, tmp_0_0);
    }
  }, dependencies: [SafePipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SignagePluginEmbedComponent, [{
    type: Component,
    args: [{ selector: "signage-plugin-embed", template: `
        @if (plugin_url(); as plugin_url) {
            <iframe
                #plugin_el
                sandbox="allow-scripts"
                referrerpolicy="no-referrer"
                [title]="plugin()?.name"
                [src]="plugin_url.href | safe: 'resource'"
            >
            </iframe>
        }
    `, imports: [SafePipe] }]
  }], null, { plugin: [{ type: Input, args: [{ isSignal: true, alias: "plugin", required: false }] }], config: [{ type: Input, args: [{ isSignal: true, alias: "config", required: false }] }], play: [{ type: Input, args: [{ isSignal: true, alias: "play", required: false }] }], details: [{ type: Input, args: [{ isSignal: true, alias: "details", required: false }] }, { type: Output, args: ["detailsChange"] }], schema: [{ type: Input, args: [{ isSignal: true, alias: "schema", required: false }] }, { type: Output, args: ["schemaChange"] }], status: [{ type: Input, args: [{ isSignal: true, alias: "status", required: false }] }, { type: Output, args: ["statusChange"] }], plugin_error: [{ type: Output, args: ["plugin_error"] }], _plugin_el: [{ type: ViewChild, args: ["plugin_el", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SignagePluginEmbedComponent, { className: "SignagePluginEmbedComponent", filePath: "src/app/admin/signage-plugins/signage-plugin-embed.component.ts", lineNumber: 98 });
})();

// src/app/admin/signage-plugins/signage-plugins.utilities.ts
function generateSignagePluginFormModel(plugin) {
  return {
    name: plugin?.name || "",
    description: plugin?.description || "",
    plugin_type: plugin?.plugin_type || "plugin",
    uri: plugin?.uri || "",
    playback_type: plugin?.playback_type || "static",
    enabled: plugin?.enabled ?? true,
    defaults: plugin?.defaults || {}
  };
}
var applySignagePluginFormSchema = (path) => {
  required(path.name);
  required(path.uri);
};
function probeSignagePlugin(uri, options = {}) {
  const url = resolveSignagePluginUrl(uri, document.baseURI);
  if (!url || options.signal?.aborted) return Promise.resolve(null);
  return new Promise((resolve) => {
    const frame = document.createElement("iframe");
    frame.setAttribute("sandbox", "allow-scripts");
    frame.referrerPolicy = "no-referrer";
    frame.style.cssText = "position: fixed; left: -10000px; width: 1px; height: 1px; border: 0;";
    const finish = (result) => {
      clearTimeout(timer);
      window.removeEventListener("message", onMessage);
      options.signal?.removeEventListener("abort", onAbort);
      frame.remove();
      resolve(result);
    };
    const onAbort = () => finish(null);
    const onMessage = (event) => {
      if (event.source !== frame.contentWindow) return;
      const msg = event.data;
      if (msg?.api !== SIGNAGE_PLUGIN_API_VERSION) return;
      if (msg.type === "loaded") {
        const payload = msg.payload;
        const name = payload?.plugin?.name;
        if (typeof name !== "string" || !name.trim())
          return finish(null);
        const type = payload.plugin.type === "widget" ? "widget" : "plugin";
        finish(__spreadProps(__spreadValues({}, payload), { plugin: __spreadProps(__spreadValues({}, payload.plugin), { type }) }));
      } else if (msg.type === "error" && msg.payload?.fatal) {
        finish(null);
      }
    };
    const timer = setTimeout(onAbort, options.timeout_ms ?? 1e4);
    window.addEventListener("message", onMessage);
    options.signal?.addEventListener("abort", onAbort);
    frame.src = url.href;
    document.body.appendChild(frame);
  });
}

// src/app/admin/signage-plugins/signage-plugin-import-modal.component.ts
var _c02 = ["repository_search"];
var _c1 = () => ({ standalone: true });
var _c2 = () => ({ name: "repositories" });
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.uri;
function SignagePluginImportModalComponent_For_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 10);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const repo_r1 = ctx.$implicit;
    \u0275\u0275property("value", repo_r1.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", repo_r1.name, " ");
  }
}
function SignagePluginImportModalComponent_For_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 15);
    \u0275\u0275listener("click", function SignagePluginImportModalComponent_For_25_Template_button_click_0_listener() {
      const probe_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selectPlugin(probe_r4));
    });
    \u0275\u0275elementStart(1, "div", 16)(2, "div", 17);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 18);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 19);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "icon", 20);
    \u0275\u0275text(9, "chevron_right");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const probe_r4 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", probe_r4.details.plugin.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", probe_r4.uri, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", probe_r4.details.plugin.type, " ");
  }
}
function SignagePluginImportModalComponent_ForEmpty_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, ctx_r1.empty_message()), " ");
  }
}
var PROBE_LIMIT = 6;
var SignagePluginImportModalComponent = class _SignagePluginImportModalComponent extends AsyncHandler {
  _repository_search_el = viewChild(
    "repository_search",
    ...ngDevMode ? [{ debugName: "_repository_search_el" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _dialog_ref = inject(DialogRef);
  repositories = signal(
    [],
    ...ngDevMode ? [{ debugName: "repositories" }] : (
      /* istanbul ignore next */
      []
    )
  );
  repository_id = signal(
    "",
    ...ngDevMode ? [{ debugName: "repository_id" }] : (
      /* istanbul ignore next */
      []
    )
  );
  repository_filter = signal(
    "",
    ...ngDevMode ? [{ debugName: "repository_filter" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Repositories that match the search. The selected one always shows. */
  filtered_repositories = computed(
    () => {
      const search = this.repository_filter().trim().toLowerCase();
      if (!search)
        return this.repositories();
      const selected = this.repository_id();
      return this.repositories().filter((repo) => repo.id === selected || repo.name.toLowerCase().includes(search));
    },
    ...ngDevMode ? [{ debugName: "filtered_repositories" }] : (
      /* istanbul ignore next */
      []
    )
  );
  loading_files = signal(
    false,
    ...ngDevMode ? [{ debugName: "loading_files" }] : (
      /* istanbul ignore next */
      []
    )
  );
  probes = signal(
    [],
    ...ngDevMode ? [{ debugName: "probes" }] : (
      /* istanbul ignore next */
      []
    )
  );
  plugins = computed(
    () => this.probes().filter((probe) => probe.status === "valid"),
    ...ngDevMode ? [{ debugName: "plugins" }] : (
      /* istanbul ignore next */
      []
    )
  );
  progress = computed(
    () => {
      const probes = this.probes();
      if (!probes.length)
        return 100;
      const done = probes.filter((_) => _.status !== "loading").length;
      return done / probes.length * 100;
    },
    ...ngDevMode ? [{ debugName: "progress" }] : (
      /* istanbul ignore next */
      []
    )
  );
  empty_message = computed(
    () => {
      if (!this.repository_id())
        return "ADMIN.SIGNAGE_PLUGINS_IMPORT_SELECT_REPOSITORY";
      if (this.loading_files() || this.progress() < 100)
        return "ADMIN.SIGNAGE_PLUGINS_IMPORT_SEARCHING";
      return "ADMIN.SIGNAGE_PLUGINS_IMPORT_EMPTY";
    },
    ...ngDevMode ? [{ debugName: "empty_message" }] : (
      /* istanbul ignore next */
      []
    )
  );
  async ngOnInit() {
    try {
      const { data } = await repositories_exports.query({ limit: 1e3 }).then(orThrowPage);
      this.repositories.set(data.filter((repo) => repo.repo_type === PlaceRepositoryType.Interface));
    } catch (err) {
      this._notifyError(err);
    }
  }
  /** Clear the search and focus its input when the select opens */
  setRepositoryOpen(open) {
    if (!open)
      return;
    this.repository_filter.set("");
    this.timeout("focus_repository_search", () => this._repository_search_el()?.nativeElement.focus());
  }
  /** Find the HTML files in the repository and check which are plugins */
  async selectRepository(id) {
    const controller = new AbortController();
    this.subscription("probes", () => controller.abort());
    this.repository_id.set(id);
    this.probes.set([]);
    this.loading_files.set(true);
    let files = [];
    try {
      files = await repositories_exports.files({ id, pattern: "*.html" }).then(orThrow);
    } catch (err) {
      if (!controller.signal.aborted)
        this._notifyError(err);
    }
    if (controller.signal.aborted)
      return;
    this.loading_files.set(false);
    this.probes.set(files.map((uri) => ({ uri, status: "loading" })));
    await mapLimit(files, PROBE_LIMIT, async (uri) => {
      const details = await probeSignagePlugin(uri, {
        signal: controller.signal
      });
      if (controller.signal.aborted)
        return;
      this.probes.update((list) => list.map((probe) => probe.uri === uri ? {
        uri,
        details,
        status: details ? "valid" : "invalid"
      } : probe));
    });
  }
  selectPlugin(probe) {
    this._dialog_ref.close(newItem(SignagePlugin, {
      name: probe.details.plugin.name,
      uri: probe.uri,
      plugin_type: probe.details.plugin.type
    }));
  }
  _notifyError(err) {
    notifyError(i18n("ADMIN.SIGNAGE_PLUGINS_IMPORT_ERROR", {
      error: describeError(err)
    }));
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275SignagePluginImportModalComponent_BaseFactory;
    return function SignagePluginImportModalComponent_Factory(__ngFactoryType__) {
      return (\u0275SignagePluginImportModalComponent_BaseFactory || (\u0275SignagePluginImportModalComponent_BaseFactory = \u0275\u0275getInheritedFactory(_SignagePluginImportModalComponent)))(__ngFactoryType__ || _SignagePluginImportModalComponent);
    };
  })();
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SignagePluginImportModalComponent, selectors: [["signage-plugin-import-modal"]], viewQuery: function SignagePluginImportModalComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx._repository_search_el, _c02, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance();
    }
  }, features: [\u0275\u0275InheritDefinitionFeature], decls: 27, vars: 33, consts: [["repository_search", ""], [1, "bg-base-200", "mx-2", "mt-2", "flex", "items-center", "justify-between", "rounded-sm", "px-4", "py-2"], ["appDialogTitle", "", 1, "text-xl", "font-medium"], ["icon", "", "ripple", "", "appDialogClose", ""], [1, "flex", "h-[65vh]", "w-lg", "max-w-[calc(100vw-2rem)]", "flex-col", "px-4", "pt-4"], [1, "w-full"], [3, "valueChange", "openedChange", "placeholder", "value"], ["select-search", ""], ["type", "search", "name", "repository-search", 3, "ngModelChange", "mousedown", "click", "ngModel", "ngModelOptions", "placeholder"], ["select-empty", ""], [3, "value"], [3, "mode", "value"], [1, "flex-1", "space-y-2", "overflow-auto", "py-2"], ["ripple", "", 1, "border-base-300", "hover:bg-base-200", "flex", "w-full", "items-center", "gap-4", "rounded-sm", "border", "px-4", "py-2", "text-left"], [1, "bg-base-200", "rounded-sm", "p-8", "text-center", "text-sm", "opacity-60"], ["ripple", "", 1, "border-base-300", "hover:bg-base-200", "flex", "w-full", "items-center", "gap-4", "rounded-sm", "border", "px-4", "py-2", "text-left", 3, "click"], [1, "min-w-0", "flex-1"], [1, "truncate", "font-medium"], [1, "truncate", "font-mono", "text-xs", "opacity-60"], [1, "text-xs", "uppercase", "opacity-60"], [1, "text-xl"]], template: function SignagePluginImportModalComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 1)(1, "h3", 2);
      \u0275\u0275text(2);
      \u0275\u0275pipe(3, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "button", 3);
      \u0275\u0275pipe(5, "translate");
      \u0275\u0275elementStart(6, "icon");
      \u0275\u0275text(7, "close");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(8, "main", 4)(9, "app-form-field", 5)(10, "app-select", 6);
      \u0275\u0275pipe(11, "translate");
      \u0275\u0275listener("valueChange", function SignagePluginImportModalComponent_Template_app_select_valueChange_10_listener($event) {
        return ctx.selectRepository($event);
      })("openedChange", function SignagePluginImportModalComponent_Template_app_select_openedChange_10_listener($event) {
        return ctx.setRepositoryOpen($event);
      });
      \u0275\u0275elementStart(12, "div", 7)(13, "input", 8, 0);
      \u0275\u0275pipe(15, "translate");
      \u0275\u0275pipe(16, "translate");
      \u0275\u0275controlCreate();
      \u0275\u0275listener("ngModelChange", function SignagePluginImportModalComponent_Template_input_ngModelChange_13_listener($event) {
        return ctx.repository_filter.set($event);
      })("mousedown", function SignagePluginImportModalComponent_Template_input_mousedown_13_listener($event) {
        return $event.stopPropagation();
      })("click", function SignagePluginImportModalComponent_Template_input_click_13_listener($event) {
        return $event.stopPropagation();
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(17, "p", 9);
      \u0275\u0275text(18);
      \u0275\u0275pipe(19, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(20, SignagePluginImportModalComponent_For_21_Template, 2, 2, "app-option", 10, _forTrack0);
      \u0275\u0275elementEnd()();
      \u0275\u0275element(22, "app-progress-bar", 11);
      \u0275\u0275elementStart(23, "div", 12);
      \u0275\u0275repeaterCreate(24, SignagePluginImportModalComponent_For_25_Template, 10, 3, "button", 13, _forTrack1, false, SignagePluginImportModalComponent_ForEmpty_26_Template, 3, 3, "div", 14);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 14, "ADMIN.SIGNAGE_PLUGINS_IMPORT"), " ");
      \u0275\u0275advance(2);
      \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(5, 16, "COMMON.CLOSE"));
      \u0275\u0275advance(6);
      \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(11, 18, "ADMIN.SIGNAGE_PLUGINS_IMPORT_REPOSITORY"))("value", ctx.repository_id());
      \u0275\u0275advance(3);
      \u0275\u0275property("ngModel", ctx.repository_filter())("ngModelOptions", \u0275\u0275pureFunction0(29, _c1))("placeholder", \u0275\u0275pipeBind2(15, 20, "COMMON.SEARCH_FOR", \u0275\u0275pureFunction0(30, _c2)));
      \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind2(16, 23, "COMMON.SEARCH_FOR", \u0275\u0275pureFunction0(31, _c2)));
      \u0275\u0275control();
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(19, 26, "COMMON.SEARCH_EMPTY", \u0275\u0275pureFunction0(32, _c2)), " ");
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.filtered_repositories());
      \u0275\u0275advance(2);
      \u0275\u0275classProp("invisible", !ctx.loading_files() && ctx.progress() >= 100);
      \u0275\u0275property("mode", ctx.loading_files() ? "indeterminate" : "determinate")("value", ctx.progress());
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.plugins());
    }
  }, dependencies: [
    DialogCloseDirective,
    ProgressBarComponent,
    OptionComponent,
    SelectComponent,
    FormFieldComponent,
    DialogTitleDirective,
    FormsModule,
    DefaultValueAccessor,
    NgControlStatus,
    NgModel,
    IconComponent,
    TranslatePipe
  ], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SignagePluginImportModalComponent, [{
    type: Component,
    args: [{
      selector: "signage-plugin-import-modal",
      template: `
        <div
            class="bg-base-200 mx-2 mt-2 flex items-center justify-between rounded-sm px-4 py-2"
        >
            <h3 appDialogTitle class="text-xl font-medium">
                {{ 'ADMIN.SIGNAGE_PLUGINS_IMPORT' | translate }}
            </h3>
            <button
                icon
                ripple
                appDialogClose
                [attr.aria-label]="'COMMON.CLOSE' | translate"
            >
                <icon>close</icon>
            </button>
        </div>
        <main
            class="flex h-[65vh] w-lg max-w-[calc(100vw-2rem)] flex-col px-4 pt-4"
        >
            <app-form-field class="w-full">
                <app-select
                    [placeholder]="
                        'ADMIN.SIGNAGE_PLUGINS_IMPORT_REPOSITORY' | translate
                    "
                    [value]="repository_id()"
                    (valueChange)="selectRepository($event)"
                    (openedChange)="setRepositoryOpen($event)"
                >
                    <div select-search>
                        <input
                            #repository_search
                            type="search"
                            name="repository-search"
                            [ngModel]="repository_filter()"
                            [ngModelOptions]="{ standalone: true }"
                            (ngModelChange)="repository_filter.set($event)"
                            (mousedown)="$event.stopPropagation()"
                            (click)="$event.stopPropagation()"
                            [placeholder]="
                                'COMMON.SEARCH_FOR'
                                    | translate: { name: 'repositories' }
                            "
                            [attr.aria-label]="
                                'COMMON.SEARCH_FOR'
                                    | translate: { name: 'repositories' }
                            "
                        />
                    </div>
                    <p select-empty>
                        {{
                            'COMMON.SEARCH_EMPTY'
                                | translate: { name: 'repositories' }
                        }}
                    </p>
                    @for (repo of filtered_repositories(); track repo.id) {
                        <app-option [value]="repo.id">
                            {{ repo.name }}
                        </app-option>
                    }
                </app-select>
            </app-form-field>
            <app-progress-bar
                [mode]="loading_files() ? 'indeterminate' : 'determinate'"
                [value]="progress()"
                [class.invisible]="!loading_files() && progress() >= 100"
            />
            <div class="flex-1 space-y-2 overflow-auto py-2">
                @for (probe of plugins(); track probe.uri) {
                    <button
                        ripple
                        class="border-base-300 hover:bg-base-200 flex w-full items-center gap-4 rounded-sm border px-4 py-2 text-left"
                        (click)="selectPlugin(probe)"
                    >
                        <div class="min-w-0 flex-1">
                            <div class="truncate font-medium">
                                {{ probe.details.plugin.name }}
                            </div>
                            <div class="truncate font-mono text-xs opacity-60">
                                {{ probe.uri }}
                            </div>
                        </div>
                        <div class="text-xs uppercase opacity-60">
                            {{ probe.details.plugin.type }}
                        </div>
                        <icon class="text-xl">chevron_right</icon>
                    </button>
                } @empty {
                    <div
                        class="bg-base-200 rounded-sm p-8 text-center text-sm opacity-60"
                    >
                        {{ empty_message() | translate }}
                    </div>
                }
            </div>
        </main>
    `,
      imports: [
        DialogCloseDirective,
        ProgressBarComponent,
        OptionComponent,
        SelectComponent,
        FormFieldComponent,
        DialogTitleDirective,
        FormsModule,
        IconComponent,
        TranslatePipe
      ]
    }]
  }], null, { _repository_search_el: [{ type: ViewChild, args: ["repository_search", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SignagePluginImportModalComponent, { className: "SignagePluginImportModalComponent", filePath: "src/app/admin/signage-plugins/signage-plugin-import-modal.component.ts", lineNumber: 165 });
})();

// src/app/admin/signage-plugins/schema-form.component.ts
var _c03 = () => ({ standalone: true });
var _forTrack02 = ($index, $item) => $item.key;
var _forTrack12 = ($index, $item) => $item.value;
function SchemaFormComponent_Conditional_0_For_2_Case_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 3);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const field_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", field_r2.description, " ");
  }
}
function SchemaFormComponent_Conditional_0_For_2_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "settings-toggle", 2);
    \u0275\u0275controlCreate();
    \u0275\u0275listener("ngModelChange", function SchemaFormComponent_Conditional_0_For_2_Case_0_Template_settings_toggle_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const field_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.updateField(field_r2.key, $event));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(2, SchemaFormComponent_Conditional_0_For_2_Case_0_Conditional_2_Template, 2, 1, "p", 3);
  }
  if (rf & 2) {
    const field_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngModel", ctx_r2.fieldValue(field_r2.key))("disabled", ctx_r2.disabled())("ngModelOptions", \u0275\u0275pureFunction0(5, _c03));
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", field_r2.label, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(field_r2.description ? 2 : -1);
  }
}
function SchemaFormComponent_Conditional_0_For_2_Case_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 5);
    \u0275\u0275text(1, "*");
    \u0275\u0275elementEnd();
  }
}
function SchemaFormComponent_Conditional_0_For_2_Case_1_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext(2);
    const field_r2 = ctx_r4.$implicit;
    const $index_r6 = ctx_r4.$index;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("id", ctx_r2.fieldId($index_r6, "hint"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", field_r2.description, " ");
  }
}
function SchemaFormComponent_Conditional_0_For_2_Case_1_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 9);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const opt_r7 = ctx.$implicit;
    \u0275\u0275property("value", opt_r7.value);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", opt_r7.label, " ");
  }
}
function SchemaFormComponent_Conditional_0_For_2_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "label", 4);
    \u0275\u0275text(2);
    \u0275\u0275conditionalCreate(3, SchemaFormComponent_Conditional_0_For_2_Case_1_Conditional_3_Template, 2, 0, "span", 5);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, SchemaFormComponent_Conditional_0_For_2_Case_1_Conditional_4_Template, 2, 2, "p", 6);
    \u0275\u0275elementStart(5, "app-form-field", 7)(6, "app-select", 8);
    \u0275\u0275controlCreate();
    \u0275\u0275listener("ngModelChange", function SchemaFormComponent_Conditional_0_For_2_Case_1_Template_app_select_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r4);
      const field_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.updateField(field_r2.key, $event));
    });
    \u0275\u0275repeaterCreate(7, SchemaFormComponent_Conditional_0_For_2_Case_1_For_8_Template, 2, 2, "app-option", 9, _forTrack12);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    const field_r2 = ctx_r4.$implicit;
    const $index_r6 = ctx_r4.$index;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("for", ctx_r2.fieldId($index_r6))("id", ctx_r2.fieldId($index_r6, "label"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", field_r2.label, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(field_r2.required && ctx_r2.enforce_required() ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(field_r2.description ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("id", ctx_r2.fieldId($index_r6))("ngModel", ctx_r2.fieldValue(field_r2.key))("disabled", ctx_r2.disabled())("ngModelOptions", \u0275\u0275pureFunction0(12, _c03));
    \u0275\u0275attribute("aria-required", field_r2.required && ctx_r2.enforce_required() || null)("aria-labelledby", ctx_r2.fieldId($index_r6, "label"))("aria-describedby", field_r2.description ? ctx_r2.fieldId($index_r6, "hint") : null);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275repeater(field_r2.options);
  }
}
function SchemaFormComponent_Conditional_0_For_2_Case_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 5);
    \u0275\u0275text(1, "*");
    \u0275\u0275elementEnd();
  }
}
function SchemaFormComponent_Conditional_0_For_2_Case_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext(2);
    const field_r2 = ctx_r4.$implicit;
    const $index_r6 = ctx_r4.$index;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("id", ctx_r2.fieldId($index_r6, "hint"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", field_r2.description, " ");
  }
}
function SchemaFormComponent_Conditional_0_For_2_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "label", 4);
    \u0275\u0275text(2);
    \u0275\u0275conditionalCreate(3, SchemaFormComponent_Conditional_0_For_2_Case_2_Conditional_3_Template, 2, 0, "span", 5);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, SchemaFormComponent_Conditional_0_For_2_Case_2_Conditional_4_Template, 2, 2, "p", 6);
    \u0275\u0275elementStart(5, "app-form-field", 7)(6, "input", 10);
    \u0275\u0275controlCreate();
    \u0275\u0275listener("ngModelChange", function SchemaFormComponent_Conditional_0_For_2_Case_2_Template_input_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r8);
      const field_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.updateField(field_r2.key, $event));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    const field_r2 = ctx_r4.$implicit;
    const $index_r6 = ctx_r4.$index;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("for", ctx_r2.fieldId($index_r6))("id", ctx_r2.fieldId($index_r6, "label"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", field_r2.label, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(field_r2.required && ctx_r2.enforce_required() ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(field_r2.description ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("id", ctx_r2.fieldId($index_r6))("ngModel", ctx_r2.fieldValue(field_r2.key))("disabled", ctx_r2.disabled())("ngModelOptions", \u0275\u0275pureFunction0(12, _c03))("placeholder", field_r2.label);
    \u0275\u0275attribute("aria-required", field_r2.required && ctx_r2.enforce_required() || null)("aria-describedby", field_r2.description ? ctx_r2.fieldId($index_r6, "hint") : null);
    \u0275\u0275control();
  }
}
function SchemaFormComponent_Conditional_0_For_2_Case_3_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 5);
    \u0275\u0275text(1, "*");
    \u0275\u0275elementEnd();
  }
}
function SchemaFormComponent_Conditional_0_For_2_Case_3_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext(2);
    const field_r2 = ctx_r4.$implicit;
    const $index_r6 = ctx_r4.$index;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("id", ctx_r2.fieldId($index_r6, "hint"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", field_r2.description, " ");
  }
}
function SchemaFormComponent_Conditional_0_For_2_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "label", 4);
    \u0275\u0275text(2);
    \u0275\u0275conditionalCreate(3, SchemaFormComponent_Conditional_0_For_2_Case_3_Conditional_3_Template, 2, 0, "span", 5);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, SchemaFormComponent_Conditional_0_For_2_Case_3_Conditional_4_Template, 2, 2, "p", 6);
    \u0275\u0275elementStart(5, "app-form-field", 7)(6, "input", 11);
    \u0275\u0275controlCreate();
    \u0275\u0275listener("ngModelChange", function SchemaFormComponent_Conditional_0_For_2_Case_3_Template_input_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r9);
      const field_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.updateField(field_r2.key, $event));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    const field_r2 = ctx_r4.$implicit;
    const $index_r6 = ctx_r4.$index;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("for", ctx_r2.fieldId($index_r6))("id", ctx_r2.fieldId($index_r6, "label"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", field_r2.label, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(field_r2.required && ctx_r2.enforce_required() ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(field_r2.description ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("id", ctx_r2.fieldId($index_r6))("ngModel", ctx_r2.fieldValue(field_r2.key))("disabled", ctx_r2.disabled())("ngModelOptions", \u0275\u0275pureFunction0(12, _c03))("placeholder", field_r2.label);
    \u0275\u0275attribute("aria-required", field_r2.required && ctx_r2.enforce_required() || null)("aria-describedby", field_r2.description ? ctx_r2.fieldId($index_r6, "hint") : null);
    \u0275\u0275control();
  }
}
function SchemaFormComponent_Conditional_0_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, SchemaFormComponent_Conditional_0_For_2_Case_0_Template, 3, 6)(1, SchemaFormComponent_Conditional_0_For_2_Case_1_Template, 9, 13, "div", 1)(2, SchemaFormComponent_Conditional_0_For_2_Case_2_Template, 7, 13, "div", 1)(3, SchemaFormComponent_Conditional_0_For_2_Case_3_Template, 7, 13, "div", 1);
  }
  if (rf & 2) {
    let tmp_11_0;
    const field_r2 = ctx.$implicit;
    \u0275\u0275conditional((tmp_11_0 = field_r2.type) === "boolean" ? 0 : tmp_11_0 === "select" ? 1 : tmp_11_0 === "number" ? 2 : 3);
  }
}
function SchemaFormComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275repeaterCreate(1, SchemaFormComponent_Conditional_0_For_2_Template, 4, 1, null, null, _forTrack02);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.fields());
  }
}
var next_id = 0;
function parseSchemaFields(schema) {
  if (!schema?.properties)
    return [];
  const required_keys = schema.required || [];
  const properties = schema.properties;
  return Object.entries(properties).map(([key, prop]) => {
    const json_type = prop.type;
    const has_enum = Array.isArray(prop.enum);
    let type = "string";
    if (has_enum) {
      type = "select";
    } else if (json_type === "boolean") {
      type = "boolean";
    } else if (json_type === "number" || json_type === "integer") {
      type = "number";
    }
    const options = has_enum ? prop.enum.map((v) => ({
      label: String(v),
      value: v
    })) : void 0;
    return {
      key,
      type,
      label: prop.title || key,
      description: prop.description || "",
      required: required_keys.includes(key),
      default_value: prop.default ?? null,
      options
    };
  });
}
function buildFormFromFields(fields, defaults = {}) {
  const values = {};
  for (const field of fields) {
    values[field.key] = defaults[field.key] ?? field.default_value ?? null;
  }
  return values;
}
var SchemaFormComponent = class _SchemaFormComponent {
  schema = input(
    null,
    ...ngDevMode ? [{ debugName: "schema" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Whether schema-required fields must have values in this form context. */
  enforce_required = input(
    true,
    ...ngDevMode ? [{ debugName: "enforce_required" }] : (
      /* istanbul ignore next */
      []
    )
  );
  disabled = signal(
    false,
    ...ngDevMode ? [{ debugName: "disabled" }] : (
      /* istanbul ignore next */
      []
    )
  );
  fields = computed(
    () => {
      const s = this.schema();
      return s ? parseSchemaFields(s) : [];
    },
    ...ngDevMode ? [{ debugName: "fields" }] : (
      /* istanbul ignore next */
      []
    )
  );
  defaults_form = signal(
    null,
    ...ngDevMode ? [{ debugName: "defaults_form" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _on_change;
  _on_touch;
  _value = {};
  constructor() {
    effect(() => {
      const schema_fields = this.fields();
      if (!schema_fields.length) {
        this.defaults_form.set(null);
        return;
      }
      this._value = buildFormFromFields(schema_fields, this._value);
      this.defaults_form.set(this._value);
    });
  }
  writeValue(value) {
    this._value = value || {};
    this.defaults_form.set(buildFormFromFields(this.fields(), this._value));
  }
  registerOnChange(fn) {
    this._on_change = fn;
  }
  registerOnTouched(fn) {
    this._on_touch = fn;
  }
  setDisabledState(disabled) {
    this.disabled.set(disabled);
  }
  /** Prefix for the IDs that link each label and hint to its control */
  _id = `schema-form-${next_id++}`;
  /**
   * ID of the control for the field at `index`, or of its `label` or `hint`.
   * Schema keys can have spaces, so the ID uses the index.
   */
  fieldId(index, part) {
    return part ? `${this._id}-${index}-${part}` : `${this._id}-${index}`;
  }
  fieldValue(key) {
    return this.defaults_form()?.[key] ?? null;
  }
  updateField(key, value) {
    if (this.disabled())
      return;
    this._value = __spreadProps(__spreadValues({}, this.defaults_form() || {}), { [key]: value });
    this.defaults_form.set(this._value);
    this._on_change?.(this._value);
    this._on_touch?.();
  }
  /** Returns true if the generated defaults form is valid. */
  isValid() {
    if (!this.enforce_required())
      return true;
    const value = this.defaults_form() || {};
    return this.fields().every((field) => {
      if (!field.required)
        return true;
      const field_value = value[field.key];
      if (field_value == null)
        return false;
      if (typeof field_value === "string")
        return field_value.length > 0;
      if (Array.isArray(field_value))
        return field_value.length > 0;
      return true;
    });
  }
  static \u0275fac = function SchemaFormComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SchemaFormComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SchemaFormComponent, selectors: [["schema-form"]], inputs: { schema: [1, "schema"], enforce_required: [1, "enforce_required"] }, features: [\u0275\u0275ProvidersFeature([
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => _SchemaFormComponent),
      multi: true
    }
  ])], decls: 1, vars: 1, consts: [[1, "flex", "flex-col", "gap-2"], [1, "field"], [3, "ngModelChange", "ngModel", "disabled", "ngModelOptions"], [1, "mt-0", "text-xs", "opacity-60"], [3, "for", "id"], ["aria-hidden", "true"], [1, "mt-0", "text-xs", "opacity-60", 3, "id"], [1, "no-subscript", "w-full"], [3, "ngModelChange", "id", "ngModel", "disabled", "ngModelOptions"], [3, "value"], ["type", "number", 3, "ngModelChange", "id", "ngModel", "disabled", "ngModelOptions", "placeholder"], [3, "ngModelChange", "id", "ngModel", "disabled", "ngModelOptions", "placeholder"]], template: function SchemaFormComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, SchemaFormComponent_Conditional_0_Template, 3, 0, "div", 0);
    }
    if (rf & 2) {
      \u0275\u0275conditional(ctx.fields().length ? 0 : -1);
    }
  }, dependencies: [
    OptionComponent,
    SelectComponent,
    FormFieldComponent,
    FormsModule,
    DefaultValueAccessor,
    NumberValueAccessor,
    NgControlStatus,
    NgModel,
    SettingsToggleComponent
  ], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SchemaFormComponent, [{
    type: Component,
    args: [{ selector: "schema-form", template: `
        @if (fields().length) {
            <div class="flex flex-col gap-2">
                @for (field of fields(); track field.key) {
                    @switch (field.type) {
                        @case ('boolean') {
                            <settings-toggle
                                [ngModel]="fieldValue(field.key)"
                                [disabled]="disabled()"
                                (ngModelChange)="updateField(field.key, $event)"
                                [ngModelOptions]="{ standalone: true }"
                            >
                                {{ field.label }}
                            </settings-toggle>
                            @if (field.description) {
                                <p class="mt-0 text-xs opacity-60">
                                    {{ field.description }}
                                </p>
                            }
                        }
                        @case ('select') {
                            <div class="field">
                                <label
                                    [for]="fieldId($index)"
                                    [id]="fieldId($index, 'label')"
                                >
                                    {{ field.label }}
                                    @if (field.required && enforce_required()) {
                                        <span aria-hidden="true">*</span>
                                    }
                                </label>
                                @if (field.description) {
                                    <p
                                        class="mt-0 text-xs opacity-60"
                                        [id]="fieldId($index, 'hint')"
                                    >
                                        {{ field.description }}
                                    </p>
                                }
                                <app-form-field class="no-subscript w-full">
                                    <app-select
                                        [id]="fieldId($index)"
                                        [attr.aria-required]="
                                            (field.required &&
                                                enforce_required()) ||
                                            null
                                        "
                                        [attr.aria-labelledby]="
                                            fieldId($index, 'label')
                                        "
                                        [attr.aria-describedby]="
                                            field.description
                                                ? fieldId($index, 'hint')
                                                : null
                                        "
                                        [ngModel]="fieldValue(field.key)"
                                        [disabled]="disabled()"
                                        (ngModelChange)="
                                            updateField(field.key, $event)
                                        "
                                        [ngModelOptions]="{
                                            standalone: true,
                                        }"
                                    >
                                        @for (
                                            opt of field.options;
                                            track opt.value
                                        ) {
                                            <app-option [value]="opt.value">
                                                {{ opt.label }}
                                            </app-option>
                                        }
                                    </app-select>
                                </app-form-field>
                            </div>
                        }
                        @case ('number') {
                            <div class="field">
                                <label
                                    [for]="fieldId($index)"
                                    [id]="fieldId($index, 'label')"
                                >
                                    {{ field.label }}
                                    @if (field.required && enforce_required()) {
                                        <span aria-hidden="true">*</span>
                                    }
                                </label>
                                @if (field.description) {
                                    <p
                                        class="mt-0 text-xs opacity-60"
                                        [id]="fieldId($index, 'hint')"
                                    >
                                        {{ field.description }}
                                    </p>
                                }
                                <app-form-field class="no-subscript w-full">
                                    <input
                                        type="number"
                                        [id]="fieldId($index)"
                                        [attr.aria-required]="
                                            (field.required &&
                                                enforce_required()) ||
                                            null
                                        "
                                        [attr.aria-describedby]="
                                            field.description
                                                ? fieldId($index, 'hint')
                                                : null
                                        "
                                        [ngModel]="fieldValue(field.key)"
                                        [disabled]="disabled()"
                                        (ngModelChange)="
                                            updateField(field.key, $event)
                                        "
                                        [ngModelOptions]="{
                                            standalone: true,
                                        }"
                                        [placeholder]="field.label"
                                    />
                                </app-form-field>
                            </div>
                        }
                        @default {
                            <div class="field">
                                <label
                                    [for]="fieldId($index)"
                                    [id]="fieldId($index, 'label')"
                                >
                                    {{ field.label }}
                                    @if (field.required && enforce_required()) {
                                        <span aria-hidden="true">*</span>
                                    }
                                </label>
                                @if (field.description) {
                                    <p
                                        class="mt-0 text-xs opacity-60"
                                        [id]="fieldId($index, 'hint')"
                                    >
                                        {{ field.description }}
                                    </p>
                                }
                                <app-form-field class="no-subscript w-full">
                                    <input
                                        [id]="fieldId($index)"
                                        [attr.aria-required]="
                                            (field.required &&
                                                enforce_required()) ||
                                            null
                                        "
                                        [attr.aria-describedby]="
                                            field.description
                                                ? fieldId($index, 'hint')
                                                : null
                                        "
                                        [ngModel]="fieldValue(field.key)"
                                        [disabled]="disabled()"
                                        (ngModelChange)="
                                            updateField(field.key, $event)
                                        "
                                        [ngModelOptions]="{
                                            standalone: true,
                                        }"
                                        [placeholder]="field.label"
                                    />
                                </app-form-field>
                            </div>
                        }
                    }
                }
            </div>
        }
    `, providers: [
      {
        provide: NG_VALUE_ACCESSOR,
        useExisting: forwardRef(() => SchemaFormComponent),
        multi: true
      }
    ], imports: [
      OptionComponent,
      SelectComponent,
      FormFieldComponent,
      FormsModule,
      SettingsToggleComponent
    ] }]
  }], () => [], { schema: [{ type: Input, args: [{ isSignal: true, alias: "schema", required: false }] }], enforce_required: [{ type: Input, args: [{ isSignal: true, alias: "enforce_required", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SchemaFormComponent, { className: "SchemaFormComponent", filePath: "src/app/admin/signage-plugins/schema-form.component.ts", lineNumber: 278 });
})();

// src/app/admin/signage-plugins/signage-plugin-modal.component.ts
var _c04 = ["schema_form_el"];
function SignagePluginModalComponent_Conditional_2_Conditional_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23);
    \u0275\u0275element(1, "app-progress-bar", 27);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 1, "ADMIN.SIGNAGE_PLUGINS_SCHEMA_LOADING"));
  }
}
function SignagePluginModalComponent_Conditional_2_Conditional_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "ADMIN.SIGNAGE_PLUGINS_SCHEMA_ERROR"), " ");
  }
}
function SignagePluginModalComponent_Conditional_2_Conditional_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25)(1, "schema-form", 28, 0);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("schema", ctx_r0.schema())("enforce_required", false)("formField", ctx_r0.form.defaults);
    \u0275\u0275control();
  }
}
function SignagePluginModalComponent_Conditional_2_Conditional_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "ADMIN.SIGNAGE_PLUGINS_SCHEMA_EMPTY"), " ");
  }
}
function SignagePluginModalComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "form", 4);
    \u0275\u0275listener("submit", function SignagePluginModalComponent_Conditional_2_Template_form_submit_0_listener($event) {
      return $event.preventDefault();
    });
    \u0275\u0275elementStart(1, "div", 5)(2, "label", 6);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementStart(5, "span", 7);
    \u0275\u0275text(6, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "app-form-field")(8, "input", 8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 9);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "div", 5)(14, "label", 10);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "app-form-field")(18, "textarea", 11);
    \u0275\u0275pipe(19, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 5)(21, "label", 12);
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "app-form-field")(25, "app-select", 13);
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(26, "app-option", 14);
    \u0275\u0275text(27);
    \u0275\u0275pipe(28, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "app-option", 15);
    \u0275\u0275text(30);
    \u0275\u0275pipe(31, "translate");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(32, "div", 5)(33, "label", 16);
    \u0275\u0275text(34);
    \u0275\u0275pipe(35, "translate");
    \u0275\u0275elementStart(36, "span", 7);
    \u0275\u0275text(37, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "app-form-field")(39, "input", 17);
    \u0275\u0275pipe(40, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "div", 9);
    \u0275\u0275text(42);
    \u0275\u0275pipe(43, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(44, "div", 5)(45, "label", 18);
    \u0275\u0275text(46);
    \u0275\u0275pipe(47, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "app-form-field");
    \u0275\u0275element(49, "input", 19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(50, "div", 20)(51, "settings-toggle", 21);
    \u0275\u0275pipe(52, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(53, "div", 5)(54, "div", 22);
    \u0275\u0275text(55);
    \u0275\u0275pipe(56, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(57, SignagePluginModalComponent_Conditional_2_Conditional_57_Template, 5, 3, "div", 23);
    \u0275\u0275conditionalCreate(58, SignagePluginModalComponent_Conditional_2_Conditional_58_Template, 3, 3, "div", 24);
    \u0275\u0275conditionalCreate(59, SignagePluginModalComponent_Conditional_2_Conditional_59_Template, 3, 3, "div", 25);
    \u0275\u0275conditionalCreate(60, SignagePluginModalComponent_Conditional_2_Conditional_60_Template, 3, 3, "div", 26);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275classProp("error", ctx_r0.form.name().invalid() && ctx_r0.form.name().touched());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 28, "COMMON.FIELD_NAME"));
    \u0275\u0275advance(5);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(9, 30, "COMMON.FIELD_NAME"))("formField", ctx_r0.form.name);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 32, "ADMIN.SIGNAGE_PLUGINS_NAME_REQUIRED"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(16, 34, "COMMON.FIELD_DESCRIPTION"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(19, 36, "COMMON.FIELD_DESCRIPTION"))("formField", ctx_r0.form.description);
    \u0275\u0275control();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(23, 38, "ADMIN.SIGNAGE_PLUGINS_FIELD_TYPE"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("formField", ctx_r0.form.plugin_type);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(28, 40, "ADMIN.SIGNAGE_PLUGINS_TYPE_PLUGIN"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(31, 42, "ADMIN.SIGNAGE_PLUGINS_TYPE_WIDGET"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275classProp("error", ctx_r0.form.uri().invalid() && ctx_r0.form.uri().touched());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(35, 44, "ADMIN.SIGNAGE_PLUGINS_FIELD_URI"));
    \u0275\u0275advance(5);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(40, 46, "ADMIN.SIGNAGE_PLUGINS_FIELD_URI"))("formField", ctx_r0.form.uri);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(43, 48, "ADMIN.SIGNAGE_PLUGINS_URI_REQUIRED"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(47, 50, "ADMIN.SIGNAGE_PLUGINS_FIELD_PLAYBACK_TYPE"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("value", ctx_r0.playback_type_name());
    \u0275\u0275advance(2);
    \u0275\u0275property("label", \u0275\u0275pipeBind1(52, 52, "ADMIN.SIGNAGE_PLUGINS_FIELD_ENABLED"))("formField", ctx_r0.form.enabled);
    \u0275\u0275control();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(56, 54, "ADMIN.SIGNAGE_PLUGINS_FIELD_DEFAULTS"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.schema_loading() ? 57 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.schema_error() ? 58 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.has_schema() ? 59 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r0.schema_loading() && !ctx_r0.has_schema() && !ctx_r0.schema_error() ? 60 : -1);
  }
}
function SignagePluginModalComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "signage-plugin-embed", 29);
    \u0275\u0275listener("detailsChange", function SignagePluginModalComponent_Conditional_3_Template_signage_plugin_embed_detailsChange_1_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onPluginLoaded($event));
    })("schemaChange", function SignagePluginModalComponent_Conditional_3_Template_signage_plugin_embed_schemaChange_1_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onSchemaLoaded($event));
    })("plugin_error", function SignagePluginModalComponent_Conditional_3_Template_signage_plugin_embed_plugin_error_1_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onPluginError($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("plugin", ctx_r0.embed_plugin());
  }
}
var SignagePluginModalComponent = class _SignagePluginModalComponent extends AsyncHandler {
  _dialog_ref = inject(DialogRef);
  _data = inject(DIALOG_DATA);
  _hotkey = inject(HotkeysService);
  _schema_form_el = viewChild(
    "schema_form_el",
    ...ngDevMode ? [{ debugName: "_schema_form_el" }] : (
      /* istanbul ignore next */
      []
    )
  );
  edit;
  formModel = signal(
    generateSignagePluginFormModel(this._data.item),
    ...ngDevMode ? [{ debugName: "formModel" }] : (
      /* istanbul ignore next */
      []
    )
  );
  form = form(this.formModel, applySignagePluginFormSchema);
  validation = signal(
    "",
    ...ngDevMode ? [{ debugName: "validation" }] : (
      /* istanbul ignore next */
      []
    )
  );
  loading = signal(
    null,
    ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  plugin_uri = computed(
    () => this.formModel().uri,
    ...ngDevMode ? [{ debugName: "plugin_uri" }] : (
      /* istanbul ignore next */
      []
    )
  );
  embed_plugin = signal(
    null,
    ...ngDevMode ? [{ debugName: "embed_plugin" }] : (
      /* istanbul ignore next */
      []
    )
  );
  schema = signal(
    null,
    ...ngDevMode ? [{ debugName: "schema" }] : (
      /* istanbul ignore next */
      []
    )
  );
  has_schema = computed(
    () => Object.keys(this.schema() || {}).length > 0,
    ...ngDevMode ? [{ debugName: "has_schema" }] : (
      /* istanbul ignore next */
      []
    )
  );
  schema_loading = signal(
    false,
    ...ngDevMode ? [{ debugName: "schema_loading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  schema_error = signal(
    false,
    ...ngDevMode ? [{ debugName: "schema_error" }] : (
      /* istanbul ignore next */
      []
    )
  );
  playback_type = signal(
    "static",
    ...ngDevMode ? [{ debugName: "playback_type" }] : (
      /* istanbul ignore next */
      []
    )
  );
  playback_type_name = computed(
    () => {
      const playback_type = this.playback_type();
      switch (playback_type) {
        case "interactive":
          return i18n("ADMIN.SIGNAGE_PLUGINS_PLAYBACK_INTERACTIVE");
        case "playsthrough":
          return i18n("ADMIN.SIGNAGE_PLUGINS_PLAYBACK_PLAYSTHROUGH");
        default:
          return i18n("ADMIN.SIGNAGE_PLUGINS_PLAYBACK_STATIC");
      }
    },
    ...ngDevMode ? [{ debugName: "playback_type_name" }] : (
      /* istanbul ignore next */
      []
    )
  );
  constructor() {
    super();
    effect(() => {
      const uri = this.plugin_uri();
      this.timeout("uri_debounce", () => {
        if (uri) {
          this._loadPlugin(uri);
        } else {
          this.embed_plugin.set(null);
          this.schema.set(null);
          this.schema_loading.set(false);
          this.schema_error.set(false);
          this.playback_type.set("static");
          this.formModel.update((value) => __spreadProps(__spreadValues({}, value), {
            playback_type: "static"
          }));
        }
      }, 800);
    });
  }
  ngOnInit() {
    this.edit = !!this._data.item?.id;
    this.playback_type.set(this.formModel().playback_type || "static");
    this.subscription("save_key", this._hotkey.listen(["Alt", "Shift", "KeyS"], () => this.submit()));
  }
  onSchemaLoaded(config_schema) {
    this.schema_loading.set(false);
    this.schema_error.set(false);
    this.schema.set(config_schema ?? {});
  }
  onPluginLoaded(details) {
    const playback_type = this._resolvePlaybackType(details);
    if (!playback_type)
      return;
    this.playback_type.set(playback_type);
    this.formModel.update((value) => __spreadProps(__spreadValues({}, value), { playback_type }));
  }
  onPluginError(_error) {
    this.schema_loading.set(false);
    this.schema_error.set(true);
  }
  async submit() {
    const schema_form = this._schema_form_el();
    if (schema_form && !schema_form.isValid()) {
      return this.validation.set(i18n("ADMIN.SIGNAGE_PLUGINS_DEFAULTS_INVALID"));
    }
    await submit(this.form, async () => {
      this.loading.set(i18n("ADMIN.SIGNAGE_PLUGINS_SAVING"));
      const schema = this.schema();
      const values = this.formModel();
      const payload = __spreadProps(__spreadValues(__spreadValues({}, this._data.item), values), {
        params: schema ?? this._data.item?.params ?? {},
        // Only keep defaults for parameters in the loaded source schema.
        defaults: schema ? Object.fromEntries(Object.entries(values.defaults).filter(([key]) => Object.prototype.hasOwnProperty.call(schema.properties || {}, key))) : values.defaults
      });
      try {
        const result = await this._data.save(payload);
        notifySuccess(i18n("ADMIN.SIGNAGE_PLUGINS_SAVE_SUCCESS"));
        this._dialog_ref.close({
          reason: "done",
          metadata: { item: result }
        });
      } catch (err) {
        this.loading.set(null);
        notifyError(i18n("ADMIN.SIGNAGE_PLUGINS_SAVE_ERROR", {
          error: await readError(err)
        }));
      }
    });
    if (this.form().invalid()) {
      return this.validation.set(reportInvalidForm(this.form));
    }
  }
  _loadPlugin(uri) {
    this.schema.set(null);
    this.schema_loading.set(true);
    this.schema_error.set(false);
    this.embed_plugin.set(newItem(SignagePlugin, { uri }));
    this.timeout("schema_timeout", () => {
      if (this.schema_loading()) {
        this.schema_loading.set(false);
        this.schema_error.set(true);
      }
    }, 1e4);
  }
  _resolvePlaybackType(details) {
    const capabilities = details?.capabilities;
    if (!capabilities)
      return null;
    if (capabilities.static_media)
      return "static";
    if (capabilities.can_finish)
      return "playsthrough";
    return "interactive";
  }
  static \u0275fac = function SignagePluginModalComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SignagePluginModalComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SignagePluginModalComponent, selectors: [["signage-plugin-modal"]], viewQuery: function SignagePluginModalComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx._schema_form_el, _c04, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance();
    }
  }, features: [\u0275\u0275InheritDefinitionFeature], decls: 4, vars: 7, consts: [["schema_form_el", ""], [3, "validationChange", "save", "validation", "heading", "loading"], [1, "flex", "flex-col"], [1, "hidden"], [1, "flex", "flex-col", 3, "submit"], [1, "field"], ["for", "plugin-name"], ["aria-hidden", "true"], ["id", "plugin-name", 3, "placeholder", "formField"], ["error", ""], ["for", "plugin-description"], ["id", "plugin-description", 3, "placeholder", "formField"], ["for", "plugin-type", "id", "plugin-type-label"], ["id", "plugin-type", "aria-labelledby", "plugin-type-label", 3, "formField"], ["value", "plugin"], ["value", "widget"], ["for", "plugin-uri"], ["id", "plugin-uri", 3, "placeholder", "formField"], ["for", "playback-type"], ["id", "playback-type", "name", "playback-type", "readonly", "", 3, "value"], [1, "field", "mb-4"], [1, "w-full", 3, "label", "formField"], [1, "mb-2"], [1, "flex", "items-center", "space-x-2", "py-2", "text-sm", "opacity-60"], [1, "text-error", "bg-error/10", "rounded-sm", "px-4", "py-2", "text-sm"], [1, "bg-base-200/50", "mb-2", "rounded-sm", "p-2"], [1, "bg-base-200", "rounded-sm", "p-8", "text-center", "text-sm", "opacity-60"], ["mode", "indeterminate", 1, "w-48"], [3, "schema", "enforce_required", "formField"], [3, "detailsChange", "schemaChange", "plugin_error", "plugin"]], template: function SignagePluginModalComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "fullscreen-modal-shell", 1);
      \u0275\u0275pipe(1, "translate");
      \u0275\u0275twoWayListener("validationChange", function SignagePluginModalComponent_Template_fullscreen_modal_shell_validationChange_0_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.validation, $event) || (ctx.validation = $event);
        return $event;
      });
      \u0275\u0275listener("save", function SignagePluginModalComponent_Template_fullscreen_modal_shell_save_0_listener() {
        return ctx.submit();
      });
      \u0275\u0275conditionalCreate(2, SignagePluginModalComponent_Conditional_2_Template, 61, 56, "form", 2);
      \u0275\u0275conditionalCreate(3, SignagePluginModalComponent_Conditional_3_Template, 2, 1, "div", 3);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275twoWayProperty("validation", ctx.validation);
      \u0275\u0275property("heading", \u0275\u0275pipeBind1(1, 5, ctx.edit ? "ADMIN.SIGNAGE_PLUGINS_EDIT" : "ADMIN.SIGNAGE_PLUGINS_NEW"))("loading", ctx.loading());
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.form ? 2 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.embed_plugin() ? 3 : -1);
    }
  }, dependencies: [
    ProgressBarComponent,
    OptionComponent,
    SelectComponent,
    FormFieldComponent,
    FullscreenModalShellComponent,
    FormField,
    SchemaFormComponent,
    SettingsToggleComponent,
    SignagePluginEmbedComponent,
    TranslatePipe
  ], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SignagePluginModalComponent, [{
    type: Component,
    args: [{ selector: "signage-plugin-modal", template: `
        <fullscreen-modal-shell
            [(validation)]="validation"
            [heading]="
                (edit
                    ? 'ADMIN.SIGNAGE_PLUGINS_EDIT'
                    : 'ADMIN.SIGNAGE_PLUGINS_NEW'
                ) | translate
            "
            [loading]="loading()"
            (save)="submit()"
        >
            @if (form) {
                <form class="flex flex-col" (submit)="$event.preventDefault()">
                    <div class="field">
                        <label
                            for="plugin-name"
                            [class.error]="
                                form.name().invalid() && form.name().touched()
                            "
                        >
                            {{ 'COMMON.FIELD_NAME' | translate
                            }}<span aria-hidden="true">*</span>
                        </label>
                        <app-form-field>
                            <input
                                [placeholder]="'COMMON.FIELD_NAME' | translate"
                                id="plugin-name"
                                [formField]="form.name"
                            />
                            <div error>
                                {{
                                    'ADMIN.SIGNAGE_PLUGINS_NAME_REQUIRED'
                                        | translate
                                }}
                            </div>
                        </app-form-field>
                    </div>
                    <div class="field">
                        <label for="plugin-description">
                            {{ 'COMMON.FIELD_DESCRIPTION' | translate }}
                        </label>
                        <app-form-field>
                            <textarea
                                [placeholder]="
                                    'COMMON.FIELD_DESCRIPTION' | translate
                                "
                                id="plugin-description"
                                [formField]="form.description"
                            ></textarea>
                        </app-form-field>
                    </div>
                    <div class="field">
                        <label for="plugin-type" id="plugin-type-label">
                            {{ 'ADMIN.SIGNAGE_PLUGINS_FIELD_TYPE' | translate }}
                        </label>
                        <app-form-field>
                            <app-select
                                id="plugin-type"
                                aria-labelledby="plugin-type-label"
                                [formField]="form.plugin_type"
                            >
                                <app-option value="plugin">
                                    {{
                                        'ADMIN.SIGNAGE_PLUGINS_TYPE_PLUGIN'
                                            | translate
                                    }}
                                </app-option>
                                <app-option value="widget">
                                    {{
                                        'ADMIN.SIGNAGE_PLUGINS_TYPE_WIDGET'
                                            | translate
                                    }}
                                </app-option>
                            </app-select>
                        </app-form-field>
                    </div>
                    <div class="field">
                        <label
                            for="plugin-uri"
                            [class.error]="
                                form.uri().invalid() && form.uri().touched()
                            "
                        >
                            {{ 'ADMIN.SIGNAGE_PLUGINS_FIELD_URI' | translate
                            }}<span aria-hidden="true">*</span>
                        </label>
                        <app-form-field>
                            <input
                                [placeholder]="
                                    'ADMIN.SIGNAGE_PLUGINS_FIELD_URI'
                                        | translate
                                "
                                id="plugin-uri"
                                [formField]="form.uri"
                            />
                            <div error>
                                {{
                                    'ADMIN.SIGNAGE_PLUGINS_URI_REQUIRED'
                                        | translate
                                }}
                            </div>
                        </app-form-field>
                    </div>
                    <div class="field">
                        <label for="playback-type">
                            {{
                                'ADMIN.SIGNAGE_PLUGINS_FIELD_PLAYBACK_TYPE'
                                    | translate
                            }}
                        </label>
                        <app-form-field>
                            <input
                                id="playback-type"
                                name="playback-type"
                                [value]="playback_type_name()"
                                readonly
                            />
                        </app-form-field>
                    </div>
                    <div class="field mb-4">
                        <settings-toggle
                            class="w-full"
                            [label]="
                                'ADMIN.SIGNAGE_PLUGINS_FIELD_ENABLED'
                                    | translate
                            "
                            [formField]="form.enabled"
                        />
                    </div>
                    <!-- Schema / Defaults section -->
                    <div class="field">
                        <div class="mb-2">
                            {{
                                'ADMIN.SIGNAGE_PLUGINS_FIELD_DEFAULTS'
                                    | translate
                            }}
                        </div>
                        @if (schema_loading()) {
                            <div
                                class="flex items-center space-x-2 py-2 text-sm opacity-60"
                            >
                                <app-progress-bar
                                    mode="indeterminate"
                                    class="w-48"
                                />
                                <span>{{
                                    'ADMIN.SIGNAGE_PLUGINS_SCHEMA_LOADING'
                                        | translate
                                }}</span>
                            </div>
                        }
                        @if (schema_error()) {
                            <div
                                class="text-error bg-error/10 rounded-sm px-4 py-2 text-sm"
                            >
                                {{
                                    'ADMIN.SIGNAGE_PLUGINS_SCHEMA_ERROR'
                                        | translate
                                }}
                            </div>
                        }
                        @if (has_schema()) {
                            <div class="bg-base-200/50 mb-2 rounded-sm p-2">
                                <schema-form
                                    #schema_form_el
                                    [schema]="schema()"
                                    [enforce_required]="false"
                                    [formField]="form.defaults"
                                />
                            </div>
                        }
                        @if (
                            !schema_loading() &&
                            !has_schema() &&
                            !schema_error()
                        ) {
                            <div
                                class="bg-base-200 rounded-sm p-8 text-center text-sm opacity-60"
                            >
                                {{
                                    'ADMIN.SIGNAGE_PLUGINS_SCHEMA_EMPTY'
                                        | translate
                                }}
                            </div>
                        }
                    </div>
                </form>
            }
            <!-- Hidden embed to load plugin schema -->
            @if (embed_plugin()) {
                <div class="hidden">
                    <signage-plugin-embed
                        [plugin]="embed_plugin()"
                        (detailsChange)="onPluginLoaded($event)"
                        (schemaChange)="onSchemaLoaded($event)"
                        (plugin_error)="onPluginError($event)"
                    />
                </div>
            }
        </fullscreen-modal-shell>
    `, imports: [
      ProgressBarComponent,
      OptionComponent,
      SelectComponent,
      FormFieldComponent,
      FullscreenModalShellComponent,
      FormField,
      SchemaFormComponent,
      SettingsToggleComponent,
      SignagePluginEmbedComponent,
      TranslatePipe
    ] }]
  }], () => [], { _schema_form_el: [{ type: ViewChild, args: ["schema_form_el", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SignagePluginModalComponent, { className: "SignagePluginModalComponent", filePath: "src/app/admin/signage-plugins/signage-plugin-modal.component.ts", lineNumber: 266 });
})();

// src/app/admin/signage-plugins/signage-plugin-test-modal.component.ts
function SignagePluginTestModalComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275element(1, "app-progress-bar", 28);
    \u0275\u0275elementEnd();
  }
}
function SignagePluginTestModalComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "schema-form", 30);
    \u0275\u0275controlCreate();
    \u0275\u0275listener("ngModelChange", function SignagePluginTestModalComponent_Conditional_19_Template_schema_form_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onConfigChange($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 3, "COMMON.CONFIG"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("schema", ctx_r1.schema())("ngModel", ctx_r1.config_values());
    \u0275\u0275control();
  }
}
function SignagePluginTestModalComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "ADMIN.SIGNAGE_PLUGINS_TEST_NO_SCHEMA"), " ");
  }
}
function SignagePluginTestModalComponent_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "signage-plugin-embed", 31);
    \u0275\u0275twoWayListener("detailsChange", function SignagePluginTestModalComponent_Conditional_49_Template_signage_plugin_embed_detailsChange_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.details, $event) || (ctx_r1.details = $event);
      return \u0275\u0275resetView($event);
    })("schemaChange", function SignagePluginTestModalComponent_Conditional_49_Template_signage_plugin_embed_schemaChange_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.embed_schema, $event) || (ctx_r1.embed_schema = $event);
      return \u0275\u0275resetView($event);
    })("statusChange", function SignagePluginTestModalComponent_Conditional_49_Template_signage_plugin_embed_statusChange_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.embed_status, $event) || (ctx_r1.embed_status = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("plugin_error", function SignagePluginTestModalComponent_Conditional_49_Template_signage_plugin_embed_plugin_error_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onPluginError($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("plugin", ctx_r1.plugin())("config", ctx_r1.active_config())("play", ctx_r1.play_counter());
    \u0275\u0275twoWayProperty("details", ctx_r1.details)("schema", ctx_r1.embed_schema)("status", ctx_r1.embed_status);
  }
}
function SignagePluginTestModalComponent_Conditional_50_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 35);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.plugin_error().code, " ");
  }
}
function SignagePluginTestModalComponent_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27)(1, "div", 32)(2, "icon", 33);
    \u0275\u0275text(3, "error");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 34);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, SignagePluginTestModalComponent_Conditional_50_Conditional_6_Template, 2, 1, "p", 35);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r1.plugin_error().message, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.plugin_error().code ? 6 : -1);
  }
}
var SignagePluginTestModalComponent = class _SignagePluginTestModalComponent extends AsyncHandler {
  _dialog_ref = inject(DialogRef);
  _data = inject(DIALOG_DATA);
  sidebar_open = signal(
    true,
    ...ngDevMode ? [{ debugName: "sidebar_open" }] : (
      /* istanbul ignore next */
      []
    )
  );
  schema_loading = signal(
    false,
    ...ngDevMode ? [{ debugName: "schema_loading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  schema = signal(
    null,
    ...ngDevMode ? [{ debugName: "schema" }] : (
      /* istanbul ignore next */
      []
    )
  );
  config_values = signal(
    {},
    ...ngDevMode ? [{ debugName: "config_values" }] : (
      /* istanbul ignore next */
      []
    )
  );
  active_config = signal(
    null,
    ...ngDevMode ? [{ debugName: "active_config" }] : (
      /* istanbul ignore next */
      []
    )
  );
  play_counter = signal(
    0,
    ...ngDevMode ? [{ debugName: "play_counter" }] : (
      /* istanbul ignore next */
      []
    )
  );
  plugin_error = signal(
    null,
    ...ngDevMode ? [{ debugName: "plugin_error" }] : (
      /* istanbul ignore next */
      []
    )
  );
  status = signal(
    "unknown",
    ...ngDevMode ? [{ debugName: "status" }] : (
      /* istanbul ignore next */
      []
    )
  );
  details = null;
  embed_schema = {};
  embed_status = "unknown";
  plugin() {
    return this._data.item;
  }
  ngOnInit() {
    this.schema_loading.set(true);
    this.interval("sync_status", () => {
      this.status.set(this.embed_status);
      if (this.embed_schema && Object.keys(this.embed_schema).length > 0) {
        if (!this.schema()) {
          this.schema.set(this.embed_schema);
          this.schema_loading.set(false);
          if (this._data.item?.defaults) {
            this.config_values.set(__spreadValues({}, this._data.item.defaults));
          }
        }
      }
    }, 200);
    this.timeout("schema_timeout", () => {
      if (this.schema_loading()) {
        this.schema_loading.set(false);
      }
    }, 1e4);
  }
  onConfigChange(values) {
    this.config_values.set(values);
  }
  sendConfig() {
    this.plugin_error.set(null);
    const payload = {
      instance_id: `test-${Date.now()}`,
      config: this.config_values()
    };
    this.active_config.set(payload);
  }
  sendPlay() {
    this.plugin_error.set(null);
    this.play_counter.set(this.play_counter() + 1);
  }
  onPluginError(error) {
    this.plugin_error.set(error);
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275SignagePluginTestModalComponent_BaseFactory;
    return function SignagePluginTestModalComponent_Factory(__ngFactoryType__) {
      return (\u0275SignagePluginTestModalComponent_BaseFactory || (\u0275SignagePluginTestModalComponent_BaseFactory = \u0275\u0275getInheritedFactory(_SignagePluginTestModalComponent)))(__ngFactoryType__ || _SignagePluginTestModalComponent);
    };
  })();
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SignagePluginTestModalComponent, selectors: [["signage-plugin-test-modal"]], features: [\u0275\u0275InheritDefinitionFeature], decls: 51, vars: 43, consts: [[1, "flex", "h-dvh", "w-screen", "overflow-hidden"], [1, "border-base-300", "bg-base-100", "relative", "flex", "h-full", "shrink-0", "flex-col", "border-r", "transition-[width]", "duration-200"], [1, "flex", "h-full", "w-96", "flex-col", "overflow-hidden"], [1, "border-base-300", "flex", "items-center", "justify-between", "border-b", "px-4", "py-3"], [1, "text-lg", "font-medium"], [1, "border-base-300", "border-b", "px-4", "py-3"], [1, "flex", "w-full", "items-center", "justify-between", "gap-4"], [1, "text-sm", "font-medium"], [1, "flex", "items-center", "gap-2"], [1, "h-2", "w-2", "rounded-full"], [1, "text-xs", "uppercase"], [1, "mt-1", "truncate", "font-mono", "text-xs", "opacity-60"], [1, "flex-1", "overflow-auto", "px-4", "py-3"], [1, "flex", "items-center", "gap-2", "py-2", "text-sm", "opacity-60"], [1, "bg-base-200", "rounded-sm", "p-6", "text-center", "text-sm", "opacity-60"], [1, "border-base-300", "flex", "items-center", "gap-2", "border-t", "px-4", "py-3"], ["btn", "", "ripple", "", 1, "flex-1", 3, "click", "disabled"], [1, "flex", "items-center", "justify-center", "gap-2"], [1, "text-lg"], [1, "pr-2"], ["icon", "", "ripple", "", 1, "bg-base-100", "border-base-300", "absolute", "bottom-4", "left-2", "z-20", "border", "shadow-md", "transition-[left]", "duration-200", 3, "click"], [1, "bg-base-200", "relative", "flex", "flex-1", "flex-col", "overflow-hidden"], [1, "bg-base-100", "border-base-300", "flex", "items-center", "justify-between", "border-b", "px-4", "py-2"], ["appDialogTitle", "", 1, "text-xl", "font-medium"], ["icon", "", "ripple", "", "appDialogClose", ""], [1, "relative", "flex-1", "overflow-hidden", "p-2"], [1, "block", "h-full", "w-full", "[&>iframe]:h-full", "[&>iframe]:w-full", "[&>iframe]:rounded-lg", "[&>iframe]:border-0", 3, "plugin", "config", "play", "details", "schema", "status"], [1, "bg-error/10", "border-error", "absolute", "inset-4", "flex", "items-center", "justify-center", "rounded-sm", "border"], ["mode", "indeterminate", 1, "w-full"], [1, "mb-2", "block", "text-sm", "font-medium"], [3, "ngModelChange", "schema", "ngModel"], [1, "block", "h-full", "w-full", "[&>iframe]:h-full", "[&>iframe]:w-full", "[&>iframe]:rounded-lg", "[&>iframe]:border-0", 3, "detailsChange", "schemaChange", "statusChange", "plugin_error", "plugin", "config", "play", "details", "schema", "status"], [1, "text-center"], [1, "text-error", "mb-2", "text-4xl"], [1, "text-error", "text-sm", "font-medium"], [1, "mt-1", "font-mono", "text-xs", "opacity-60"]], template: function SignagePluginTestModalComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "aside", 1)(2, "div", 2)(3, "header", 3)(4, "h3", 4);
      \u0275\u0275text(5);
      \u0275\u0275pipe(6, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "div", 5)(8, "div", 6)(9, "div", 7);
      \u0275\u0275text(10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "div", 8);
      \u0275\u0275element(12, "div", 9);
      \u0275\u0275elementStart(13, "span", 10);
      \u0275\u0275text(14);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(15, "div", 11);
      \u0275\u0275text(16);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(17, "div", 12);
      \u0275\u0275conditionalCreate(18, SignagePluginTestModalComponent_Conditional_18_Template, 2, 0, "div", 13);
      \u0275\u0275conditionalCreate(19, SignagePluginTestModalComponent_Conditional_19_Template, 4, 5);
      \u0275\u0275conditionalCreate(20, SignagePluginTestModalComponent_Conditional_20_Template, 3, 3, "div", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "footer", 15)(22, "button", 16);
      \u0275\u0275listener("click", function SignagePluginTestModalComponent_Template_button_click_22_listener() {
        return ctx.sendConfig();
      });
      \u0275\u0275elementStart(23, "div", 17)(24, "icon", 18);
      \u0275\u0275text(25, "send");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "div", 19);
      \u0275\u0275text(27);
      \u0275\u0275pipe(28, "translate");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(29, "button", 16);
      \u0275\u0275listener("click", function SignagePluginTestModalComponent_Template_button_click_29_listener() {
        return ctx.sendPlay();
      });
      \u0275\u0275elementStart(30, "div", 17)(31, "icon", 18);
      \u0275\u0275text(32, "play_arrow");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(33, "div", 19);
      \u0275\u0275text(34);
      \u0275\u0275pipe(35, "translate");
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275elementStart(36, "button", 20);
      \u0275\u0275listener("click", function SignagePluginTestModalComponent_Template_button_click_36_listener() {
        return ctx.sidebar_open.set(!ctx.sidebar_open());
      });
      \u0275\u0275elementStart(37, "icon");
      \u0275\u0275text(38);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(39, "main", 21)(40, "header", 22)(41, "h2", 23);
      \u0275\u0275text(42);
      \u0275\u0275pipe(43, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(44, "button", 24);
      \u0275\u0275pipe(45, "translate");
      \u0275\u0275elementStart(46, "icon");
      \u0275\u0275text(47, "close");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(48, "div", 25);
      \u0275\u0275conditionalCreate(49, SignagePluginTestModalComponent_Conditional_49_Template, 1, 6, "signage-plugin-embed", 26);
      \u0275\u0275conditionalCreate(50, SignagePluginTestModalComponent_Conditional_50_Template, 7, 2, "div", 27);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275classProp("w-96", ctx.sidebar_open())("w-0", !ctx.sidebar_open());
      \u0275\u0275advance();
      \u0275\u0275classProp("invisible", !ctx.sidebar_open());
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 33, "ADMIN.SIGNAGE_PLUGINS_TEST_CONFIG"), " ");
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1(" ", ctx.plugin().name, " ");
      \u0275\u0275advance(2);
      \u0275\u0275classProp("bg-success", ctx.status() === "ready" || ctx.status() === "loaded")("bg-error", ctx.status() === "error")("bg-warning", ctx.status() === "unknown")("bg-info", ctx.status() === "finished");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.status());
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", ctx.plugin().uri, " ");
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.schema_loading() ? 18 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.schema() ? 19 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(!ctx.schema_loading() && !ctx.schema() ? 20 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.status() === "unknown");
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(28, 35, "ADMIN.SIGNAGE_PLUGINS_TEST_SEND"), " ");
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.status() === "unknown");
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(35, 37, "ADMIN.SIGNAGE_PLUGINS_TEST_PLAY"), " ");
      \u0275\u0275advance(2);
      \u0275\u0275styleProp("left", ctx.sidebar_open() ? "22.5rem" : "0.5rem");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.sidebar_open() ? "chevron_left" : "chevron_right");
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(43, 39, "ADMIN.SIGNAGE_PLUGINS_TEST_HEADING"), " \u2014 ", ctx.plugin().name, " ");
      \u0275\u0275advance(2);
      \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(45, 41, "COMMON.CLOSE"));
      \u0275\u0275advance(5);
      \u0275\u0275conditional(ctx.plugin()?.uri ? 49 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.plugin_error() ? 50 : -1);
    }
  }, dependencies: [
    DialogCloseDirective,
    ProgressBarComponent,
    DialogTitleDirective,
    FormsModule,
    NgControlStatus,
    NgModel,
    IconComponent,
    SchemaFormComponent,
    SignagePluginEmbedComponent,
    TranslatePipe
  ], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n/*# sourceMappingURL=signage-plugin-test-modal.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SignagePluginTestModalComponent, [{
    type: Component,
    args: [{ selector: "signage-plugin-test-modal", template: `
        <div class="flex h-dvh w-screen overflow-hidden">
            <!-- Sidebar -->
            <aside
                class="border-base-300 bg-base-100 relative flex h-full shrink-0 flex-col border-r transition-[width] duration-200"
                [class.w-96]="sidebar_open()"
                [class.w-0]="!sidebar_open()"
            >
                <div
                    class="flex h-full w-96 flex-col overflow-hidden"
                    [class.invisible]="!sidebar_open()"
                >
                    <!-- Sidebar header -->
                    <header
                        class="border-base-300 flex items-center justify-between border-b px-4 py-3"
                    >
                        <h3 class="text-lg font-medium">
                            {{
                                'ADMIN.SIGNAGE_PLUGINS_TEST_CONFIG' | translate
                            }}
                        </h3>
                    </header>

                    <!-- Plugin info -->
                    <div class="border-base-300 border-b px-4 py-3">
                        <div
                            class="flex w-full items-center justify-between gap-4"
                        >
                            <div class="text-sm font-medium">
                                {{ plugin().name }}
                            </div>
                            <div class="flex items-center gap-2">
                                <div
                                    class="h-2 w-2 rounded-full"
                                    [class.bg-success]="
                                        status() === 'ready' ||
                                        status() === 'loaded'
                                    "
                                    [class.bg-error]="status() === 'error'"
                                    [class.bg-warning]="status() === 'unknown'"
                                    [class.bg-info]="status() === 'finished'"
                                ></div>
                                <span class="text-xs uppercase">{{
                                    status()
                                }}</span>
                            </div>
                        </div>
                        <div class="mt-1 truncate font-mono text-xs opacity-60">
                            {{ plugin().uri }}
                        </div>
                    </div>

                    <!-- Config form -->
                    <div class="flex-1 overflow-auto px-4 py-3">
                        @if (schema_loading()) {
                            <div
                                class="flex items-center gap-2 py-2 text-sm opacity-60"
                            >
                                <app-progress-bar
                                    mode="indeterminate"
                                    class="w-full"
                                />
                            </div>
                        }
                        @if (schema()) {
                            <div class="mb-2 block text-sm font-medium">
                                {{ 'COMMON.CONFIG' | translate }}
                            </div>
                            <schema-form
                                [schema]="schema()"
                                [ngModel]="config_values()"
                                (ngModelChange)="onConfigChange($event)"
                            />
                        }
                        @if (!schema_loading() && !schema()) {
                            <div
                                class="bg-base-200 rounded-sm p-6 text-center text-sm opacity-60"
                            >
                                {{
                                    'ADMIN.SIGNAGE_PLUGINS_TEST_NO_SCHEMA'
                                        | translate
                                }}
                            </div>
                        }
                    </div>

                    <!-- Sidebar actions -->
                    <footer
                        class="border-base-300 flex items-center gap-2 border-t px-4 py-3"
                    >
                        <button
                            btn
                            ripple
                            class="flex-1"
                            (click)="sendConfig()"
                            [disabled]="status() === 'unknown'"
                        >
                            <div class="flex items-center justify-center gap-2">
                                <icon class="text-lg">send</icon>
                                <div class="pr-2">
                                    {{
                                        'ADMIN.SIGNAGE_PLUGINS_TEST_SEND'
                                            | translate
                                    }}
                                </div>
                            </div>
                        </button>
                        <button
                            btn
                            ripple
                            class="flex-1"
                            (click)="sendPlay()"
                            [disabled]="status() === 'unknown'"
                        >
                            <div class="flex items-center justify-center gap-2">
                                <icon class="text-lg">play_arrow</icon>
                                <div class="pr-2">
                                    {{
                                        'ADMIN.SIGNAGE_PLUGINS_TEST_PLAY'
                                            | translate
                                    }}
                                </div>
                            </div>
                        </button>
                    </footer>
                </div>
            </aside>

            <!-- Sidebar toggle (always visible) -->
            <button
                icon
                ripple
                class="bg-base-100 border-base-300 absolute bottom-4 left-2 z-20 border shadow-md transition-[left] duration-200"
                [style.left]="sidebar_open() ? '22.5rem' : '0.5rem'"
                (click)="sidebar_open.set(!sidebar_open())"
            >
                <icon>{{
                    sidebar_open() ? 'chevron_left' : 'chevron_right'
                }}</icon>
            </button>

            <!-- Main content: plugin preview -->
            <main
                class="bg-base-200 relative flex flex-1 flex-col overflow-hidden"
            >
                <!-- Top bar -->
                <header
                    class="bg-base-100 border-base-300 flex items-center justify-between border-b px-4 py-2"
                >
                    <h2 appDialogTitle class="text-xl font-medium">
                        {{ 'ADMIN.SIGNAGE_PLUGINS_TEST_HEADING' | translate }}
                        &mdash; {{ plugin().name }}
                    </h2>
                    <button
                        icon
                        ripple
                        appDialogClose
                        [attr.aria-label]="'COMMON.CLOSE' | translate"
                    >
                        <icon>close</icon>
                    </button>
                </header>

                <!-- Plugin embed area -->
                <div class="relative flex-1 overflow-hidden p-2">
                    @if (plugin()?.uri) {
                        <signage-plugin-embed
                            class="block h-full w-full [&>iframe]:h-full [&>iframe]:w-full [&>iframe]:rounded-lg [&>iframe]:border-0"
                            [plugin]="plugin()"
                            [config]="active_config()"
                            [play]="play_counter()"
                            [(details)]="details"
                            [(schema)]="embed_schema"
                            [(status)]="embed_status"
                            (plugin_error)="onPluginError($event)"
                        />
                    }

                    <!-- Error overlay -->
                    @if (plugin_error()) {
                        <div
                            class="bg-error/10 border-error absolute inset-4 flex items-center justify-center rounded-sm border"
                        >
                            <div class="text-center">
                                <icon class="text-error mb-2 text-4xl"
                                    >error</icon
                                >
                                <p class="text-error text-sm font-medium">
                                    {{ plugin_error().message }}
                                </p>
                                @if (plugin_error().code) {
                                    <p
                                        class="mt-1 font-mono text-xs opacity-60"
                                    >
                                        {{ plugin_error().code }}
                                    </p>
                                }
                            </div>
                        </div>
                    }
                </div>
            </main>
        </div>
    `, imports: [
      DialogCloseDirective,
      ProgressBarComponent,
      DialogTitleDirective,
      FormsModule,
      IconComponent,
      TranslatePipe,
      SchemaFormComponent,
      SignagePluginEmbedComponent
    ], styles: ["/* angular:styles/component:css;e51d9a1b256b8a97;/home/runner/work/backoffice/backoffice/src/app/admin/signage-plugins/signage-plugin-test-modal.component.ts */\n:host {\n  display: block;\n}\n/*# sourceMappingURL=signage-plugin-test-modal.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SignagePluginTestModalComponent, { className: "SignagePluginTestModalComponent", filePath: "src/app/admin/signage-plugins/signage-plugin-test-modal.component.ts", lineNumber: 249 });
})();

// src/app/admin/signage-plugins/signage-plugins.component.ts
var _c05 = (a0) => ({ key: "name", sticky: "start", name: a0 });
var _c12 = (a0, a1) => ({ key: "description", priority: 3, name: a0, content: a1 });
var _c22 = (a0, a1) => ({ key: "plugin_type", priority: 2, name: a0, content: a1, size: "7rem" });
var _c3 = (a0, a1) => ({ key: "uri", priority: 4, name: a0, content: a1 });
var _c4 = (a0, a1) => ({ key: "playback_type", priority: 5, name: a0, content: a1, size: "8rem" });
var _c5 = (a0, a1) => ({ key: "enabled", name: a0, content: a1, size: "5rem" });
var _c6 = (a0, a1) => ({ key: "actions", sticky: "end", name: a0, hide_name: true, size: "8.5rem", content: a1, sortable: false });
var _c7 = (a0, a1, a2, a3, a4, a5, a6) => [a0, a1, a2, a3, a4, a5, a6];
function AdminSignagePluginsComponent_ng_template_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r1 = ctx.data;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", data_r1, " ");
  }
}
function AdminSignagePluginsComponent_ng_template_29_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 15);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "COMMON.DESCRIPTION_EMPTY"));
  }
}
function AdminSignagePluginsComponent_ng_template_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275text(1);
    \u0275\u0275conditionalCreate(2, AdminSignagePluginsComponent_ng_template_29_Conditional_2_Template, 3, 3, "span", 15);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r2 = ctx.data;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", data_r2, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(!data_r2 ? 2 : -1);
  }
}
function AdminSignagePluginsComponent_ng_template_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "span", 17);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const data_r3 = ctx.data;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(data_r3);
  }
}
function AdminSignagePluginsComponent_ng_template_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 18);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r4 = ctx.data;
    \u0275\u0275attribute("status-pill", data_r4 ? "success" : "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, data_r4 ? "COMMON.TRUE" : "COMMON.FALSE"), " ");
  }
}
function AdminSignagePluginsComponent_ng_template_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 19)(1, "button", 20);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275listener("click", function AdminSignagePluginsComponent_ng_template_35_Template_button_click_1_listener() {
      const row_r6 = \u0275\u0275restoreView(_r5).row;
      const ctx_r6 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r6.testPlugin(row_r6));
    });
    \u0275\u0275elementStart(4, "icon");
    \u0275\u0275text(5, "play_circle");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 20);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275listener("click", function AdminSignagePluginsComponent_ng_template_35_Template_button_click_6_listener() {
      const row_r6 = \u0275\u0275restoreView(_r5).row;
      const ctx_r6 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r6.editPlugin(row_r6));
    });
    \u0275\u0275elementStart(9, "icon");
    \u0275\u0275text(10, "edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "button", 21);
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275pipe(13, "translate");
    \u0275\u0275listener("click", function AdminSignagePluginsComponent_ng_template_35_Template_button_click_11_listener() {
      const row_r6 = \u0275\u0275restoreView(_r5).row;
      const ctx_r6 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r6.deletePlugin(row_r6));
    });
    \u0275\u0275elementStart(14, "icon");
    \u0275\u0275text(15, "delete");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const row_r6 = ctx.row;
    \u0275\u0275advance();
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(2, 6, "ADMIN.SIGNAGE_PLUGINS_TEST"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(3, 8, "ADMIN.SIGNAGE_PLUGINS_TEST") + ": " + row_r6.name);
    \u0275\u0275advance(5);
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(7, 10, "ADMIN.SIGNAGE_PLUGINS_EDIT"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(8, 12, "ADMIN.SIGNAGE_PLUGINS_EDIT") + ": " + row_r6.name);
    \u0275\u0275advance(5);
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(12, 14, "ADMIN.SIGNAGE_PLUGINS_REMOVE"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(13, 16, "ADMIN.SIGNAGE_PLUGINS_REMOVE") + ": " + row_r6.name);
  }
}
var AdminSignagePluginsComponent = class _AdminSignagePluginsComponent extends AsyncHandler {
  _dialog = inject(Dialog);
  loading = signal(
    false,
    ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  plugins = signal(
    [],
    ...ngDevMode ? [{ debugName: "plugins" }] : (
      /* istanbul ignore next */
      []
    )
  );
  ngOnInit() {
    this.loadPlugins();
  }
  /** Open the import wizard, then the new plugin form with the selected plugin details */
  importPlugin() {
    const ref = this._dialog.open(SignagePluginImportModalComponent);
    this.subscription("import_events", ref.closed.subscribe((item) => {
      if (item)
        this.newPlugin(item);
    }));
  }
  newPlugin(item = newItem(SignagePlugin)) {
    const ref = this._dialog.open(SignagePluginModalComponent, {
      data: {
        item,
        save: (data) => signage_plugins_exports.create({ body: toBody(SignagePlugin, data) }).then(orThrow)
      }
    });
    this.subscription("modal_events", ref.closed.subscribe((event) => {
      if (event?.reason !== "done")
        return;
      this.loadPlugins();
    }));
  }
  testPlugin(item) {
    this._dialog.open(SignagePluginTestModalComponent, {
      data: { item }
    });
  }
  editPlugin(item) {
    const ref = this._dialog.open(SignagePluginModalComponent, {
      data: {
        item,
        save: (updated) => signage_plugins_exports.update({
          id: item.id,
          body: toBody(SignagePlugin, updated)
        }).then(orThrow)
      }
    });
    this.subscription("modal_events", ref.closed.subscribe((event) => {
      if (event?.reason !== "done")
        return;
      this.loadPlugins();
    }));
  }
  async deletePlugin(item) {
    if (!item)
      return;
    const removed = await confirmAndRun(this._dialog, {
      title: i18n("ADMIN.SIGNAGE_PLUGINS_REMOVE"),
      content: i18n("ADMIN.SIGNAGE_PLUGINS_REMOVE_MSG"),
      icon: { type: "icon", content: "delete" }
    }, {
      loading: i18n("ADMIN.SIGNAGE_PLUGINS_REMOVE_LOADING"),
      action: () => signage_plugins_exports.destroy({ id: item.id }).then(orThrow),
      error: (error) => i18n("ADMIN.SIGNAGE_PLUGINS_REMOVE_ERROR", { error }),
      success: i18n("ADMIN.SIGNAGE_PLUGINS_REMOVE_SUCCESS")
    });
    if (removed)
      this.loadPlugins();
  }
  async loadPlugins() {
    this.loading.set(true);
    try {
      const plugins = await signage_plugins_exports.query({}).then(orThrowPage).then((r) => [...r.data]);
      this.plugins.set(plugins);
    } catch (err) {
      notifyError(i18n("ADMIN.SIGNAGE_PLUGINS_LOAD_ERROR", {
        error: describeError(err)
      }));
    } finally {
      this.loading.set(false);
    }
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275AdminSignagePluginsComponent_BaseFactory;
    return function AdminSignagePluginsComponent_Factory(__ngFactoryType__) {
      return (\u0275AdminSignagePluginsComponent_BaseFactory || (\u0275AdminSignagePluginsComponent_BaseFactory = \u0275\u0275getInheritedFactory(_AdminSignagePluginsComponent)))(__ngFactoryType__ || _AdminSignagePluginsComponent);
    };
  })();
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminSignagePluginsComponent, selectors: [["admin-signage-plugins"]], features: [\u0275\u0275InheritDefinitionFeature], decls: 37, vars: 65, consts: [["mono_template", ""], ["description_template", ""], ["type_template", ""], ["enabled_template", ""], ["actions_template", ""], [1, "flex", "h-full", "w-full", "flex-col"], [1, "my-4", "flex", "items-center", "justify-between", "space-x-2", "px-4"], [1, "text-2xl"], [1, "flex", "items-center", "space-x-2"], ["icon", "", "default", "", "ripple", "", 1, "text-xl", 3, "click", "appTooltip"], [1, "h-1/2", "w-full", "flex-1", "overflow-auto", "px-4"], ["mode", "indeterminate", 1, "w-full"], [1, "block", "text-sm", 3, "data", "columns", "sortable", "empty_message"], [1, "max-w-[50vw]", "truncate", "px-4", "py-3", "font-mono", "text-xs"], [1, "px-4", "py-3", "text-xs"], [1, "opacity-60"], [1, "px-4"], ["tag", ""], [1, "ml-4"], [1, "flex", "items-center", "gap-1", "px-2", "py-1"], ["icon", "", "default", "", "ripple", "", 3, "click", "appTooltip"], ["icon", "", "default", "", "error", "", "ripple", "", 3, "click", "appTooltip"]], template: function AdminSignagePluginsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 5)(1, "div", 6)(2, "h2", 7);
      \u0275\u0275text(3);
      \u0275\u0275pipe(4, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div", 8)(6, "button", 9);
      \u0275\u0275pipe(7, "translate");
      \u0275\u0275pipe(8, "translate");
      \u0275\u0275listener("click", function AdminSignagePluginsComponent_Template_button_click_6_listener() {
        return ctx.importPlugin();
      });
      \u0275\u0275elementStart(9, "icon");
      \u0275\u0275text(10, "travel_explore");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(11, "button", 9);
      \u0275\u0275pipe(12, "translate");
      \u0275\u0275pipe(13, "translate");
      \u0275\u0275listener("click", function AdminSignagePluginsComponent_Template_button_click_11_listener() {
        return ctx.newPlugin();
      });
      \u0275\u0275elementStart(14, "icon");
      \u0275\u0275text(15, "add");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(16, "div", 10);
      \u0275\u0275element(17, "app-progress-bar", 11)(18, "simple-table", 12);
      \u0275\u0275pipe(19, "translate");
      \u0275\u0275pipe(20, "translate");
      \u0275\u0275pipe(21, "translate");
      \u0275\u0275pipe(22, "translate");
      \u0275\u0275pipe(23, "translate");
      \u0275\u0275pipe(24, "translate");
      \u0275\u0275pipe(25, "translate");
      \u0275\u0275pipe(26, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(27, AdminSignagePluginsComponent_ng_template_27_Template, 2, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(29, AdminSignagePluginsComponent_ng_template_29_Template, 3, 2, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(31, AdminSignagePluginsComponent_ng_template_31_Template, 3, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(33, AdminSignagePluginsComponent_ng_template_33_Template, 3, 4, "ng-template", null, 3, \u0275\u0275templateRefExtractor)(35, AdminSignagePluginsComponent_ng_template_35_Template, 16, 18, "ng-template", null, 4, \u0275\u0275templateRefExtractor);
    }
    if (rf & 2) {
      const mono_template_r8 = \u0275\u0275reference(28);
      const description_template_r9 = \u0275\u0275reference(30);
      const type_template_r10 = \u0275\u0275reference(32);
      const enabled_template_r11 = \u0275\u0275reference(34);
      const actions_template_r12 = \u0275\u0275reference(36);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 11, "ADMIN.SIGNAGE_PLUGINS_HEADER"), " ");
      \u0275\u0275advance(3);
      \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(7, 13, "ADMIN.SIGNAGE_PLUGINS_IMPORT"));
      \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(8, 15, "ADMIN.SIGNAGE_PLUGINS_IMPORT"));
      \u0275\u0275advance(5);
      \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(12, 17, "ADMIN.SIGNAGE_PLUGINS_ADD"));
      \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(13, 19, "ADMIN.SIGNAGE_PLUGINS_ADD"));
      \u0275\u0275advance(6);
      \u0275\u0275classProp("invisible", !ctx.loading());
      \u0275\u0275advance();
      \u0275\u0275property("data", ctx.plugins())("columns", \u0275\u0275pureFunction7(57, _c7, \u0275\u0275pureFunction1(37, _c05, \u0275\u0275pipeBind1(19, 21, "COMMON.FIELD_NAME")), \u0275\u0275pureFunction2(39, _c12, \u0275\u0275pipeBind1(20, 23, "COMMON.FIELD_DESCRIPTION"), description_template_r9), \u0275\u0275pureFunction2(42, _c22, \u0275\u0275pipeBind1(21, 25, "ADMIN.SIGNAGE_PLUGINS_FIELD_TYPE"), type_template_r10), \u0275\u0275pureFunction2(45, _c3, \u0275\u0275pipeBind1(22, 27, "ADMIN.SIGNAGE_PLUGINS_FIELD_URI"), mono_template_r8), \u0275\u0275pureFunction2(48, _c4, \u0275\u0275pipeBind1(23, 29, "ADMIN.SIGNAGE_PLUGINS_FIELD_PLAYBACK_TYPE"), type_template_r10), \u0275\u0275pureFunction2(51, _c5, \u0275\u0275pipeBind1(24, 31, "ADMIN.SIGNAGE_PLUGINS_FIELD_ENABLED"), enabled_template_r11), \u0275\u0275pureFunction2(54, _c6, \u0275\u0275pipeBind1(25, 33, "COMMON.ACTIONS"), actions_template_r12)))("sortable", true)("empty_message", \u0275\u0275pipeBind1(26, 35, "ADMIN.SIGNAGE_PLUGINS_LIST_EMPTY"));
    }
  }, dependencies: [
    ProgressBarComponent,
    TooltipDirective,
    IconComponent,
    SimpleTableComponent,
    TranslatePipe
  ], styles: ["\n[_nghost-%COMP%] {\n}\n/*# sourceMappingURL=signage-plugins.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminSignagePluginsComponent, [{
    type: Component,
    args: [{ selector: "admin-signage-plugins", template: `
        <div class="flex h-full w-full flex-col">
            <div class="my-4 flex items-center justify-between space-x-2 px-4">
                <h2 class="text-2xl">
                    {{ 'ADMIN.SIGNAGE_PLUGINS_HEADER' | translate }}
                </h2>
                <div class="flex items-center space-x-2">
                    <button
                        icon
                        default
                        ripple
                        class="text-xl"
                        (click)="importPlugin()"
                        [appTooltip]="
                            'ADMIN.SIGNAGE_PLUGINS_IMPORT' | translate
                        "
                        [attr.aria-label]="
                            'ADMIN.SIGNAGE_PLUGINS_IMPORT' | translate
                        "
                    >
                        <icon>travel_explore</icon>
                    </button>
                    <button
                        icon
                        default
                        ripple
                        class="text-xl"
                        (click)="newPlugin()"
                        [appTooltip]="'ADMIN.SIGNAGE_PLUGINS_ADD' | translate"
                        [attr.aria-label]="
                            'ADMIN.SIGNAGE_PLUGINS_ADD' | translate
                        "
                    >
                        <icon>add</icon>
                    </button>
                </div>
            </div>
            <div class="h-1/2 w-full flex-1 overflow-auto px-4">
                <app-progress-bar
                    mode="indeterminate"
                    class="w-full"
                    [class.invisible]="!loading()"
                />
                <simple-table
                    class="block text-sm"
                    [data]="plugins()"
                    [columns]="[
                        {
                            key: 'name',
                            sticky: 'start',
                            name: 'COMMON.FIELD_NAME' | translate,
                        },
                        {
                            key: 'description',
                            priority: 3,
                            name: 'COMMON.FIELD_DESCRIPTION' | translate,
                            content: description_template,
                        },
                        {
                            key: 'plugin_type',
                            priority: 2,
                            name:
                                'ADMIN.SIGNAGE_PLUGINS_FIELD_TYPE' | translate,
                            content: type_template,
                            size: '7rem',
                        },
                        {
                            key: 'uri',
                            priority: 4,
                            name: 'ADMIN.SIGNAGE_PLUGINS_FIELD_URI' | translate,
                            content: mono_template,
                        },
                        {
                            key: 'playback_type',
                            priority: 5,
                            name:
                                'ADMIN.SIGNAGE_PLUGINS_FIELD_PLAYBACK_TYPE'
                                | translate,
                            content: type_template,
                            size: '8rem',
                        },
                        {
                            key: 'enabled',
                            name:
                                'ADMIN.SIGNAGE_PLUGINS_FIELD_ENABLED'
                                | translate,
                            content: enabled_template,
                            size: '5rem',
                        },
                        {
                            key: 'actions',
                            sticky: 'end',
                            name: 'COMMON.ACTIONS' | translate,
                            hide_name: true,
                            size: '8.5rem',
                            content: actions_template,
                            sortable: false,
                        },
                    ]"
                    [sortable]="true"
                    [empty_message]="
                        'ADMIN.SIGNAGE_PLUGINS_LIST_EMPTY' | translate
                    "
                />
            </div>
        </div>
        <ng-template #mono_template let-data="data">
            <div class="max-w-[50vw] truncate px-4 py-3 font-mono text-xs">
                {{ data }}
            </div>
        </ng-template>
        <ng-template #description_template let-data="data">
            <div class="px-4 py-3 text-xs">
                {{ data }}
                @if (!data) {
                    <span class="opacity-60">{{
                        'COMMON.DESCRIPTION_EMPTY' | translate
                    }}</span>
                }
            </div>
        </ng-template>
        <ng-template #type_template let-data="data">
            <div class="px-4">
                <span tag>{{ data }}</span>
            </div>
        </ng-template>
        <ng-template #enabled_template let-data="data">
            <span class="ml-4" [attr.status-pill]="data ? 'success' : ''">
                {{ (data ? 'COMMON.TRUE' : 'COMMON.FALSE') | translate }}
            </span>
        </ng-template>
        <ng-template #actions_template let-row="row">
            <div class="flex items-center gap-1 px-2 py-1">
                <button
                    icon
                    default
                    ripple
                    [appTooltip]="'ADMIN.SIGNAGE_PLUGINS_TEST' | translate"
                    [attr.aria-label]="
                        ('ADMIN.SIGNAGE_PLUGINS_TEST' | translate) +
                        ': ' +
                        row.name
                    "
                    (click)="testPlugin(row)"
                >
                    <icon>play_circle</icon>
                </button>
                <button
                    icon
                    default
                    ripple
                    [appTooltip]="'ADMIN.SIGNAGE_PLUGINS_EDIT' | translate"
                    [attr.aria-label]="
                        ('ADMIN.SIGNAGE_PLUGINS_EDIT' | translate) +
                        ': ' +
                        row.name
                    "
                    (click)="editPlugin(row)"
                >
                    <icon>edit</icon>
                </button>
                <button
                    icon
                    default
                    error
                    ripple
                    [appTooltip]="'ADMIN.SIGNAGE_PLUGINS_REMOVE' | translate"
                    [attr.aria-label]="
                        ('ADMIN.SIGNAGE_PLUGINS_REMOVE' | translate) +
                        ': ' +
                        row.name
                    "
                    (click)="deletePlugin(row)"
                >
                    <icon>delete</icon>
                </button>
            </div>
        </ng-template>
    `, imports: [
      ProgressBarComponent,
      TooltipDirective,
      IconComponent,
      TranslatePipe,
      SimpleTableComponent
    ], styles: ["/* angular:styles/component:css;2e03dd75a776fcef;/home/runner/work/backoffice/backoffice/src/app/admin/signage-plugins/signage-plugins.component.ts */\n:host {\n}\n/*# sourceMappingURL=signage-plugins.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminSignagePluginsComponent, { className: "AdminSignagePluginsComponent", filePath: "src/app/admin/signage-plugins/signage-plugins.component.ts", lineNumber: 221 });
})();
export {
  AdminSignagePluginsComponent
};
//# debugId=27ddaae8-8b16-5fdc-951e-297fde064cc3
//# sourceMappingURL=chunk-3RCEOVZB.js.map
