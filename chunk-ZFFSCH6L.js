import {
  DebugOutputComponent,
  SidebarMenuComponent,
  mediaQuery
} from "./chunk-J4JEET6L.js";
import "./chunk-7U2D2YX2.js";
import {
  PlaceDebugService
} from "./chunk-HECKRJ5Z.js";
import "./chunk-NRO2XDNU.js";
import {
  CdkMenu,
  CdkMenuItem,
  CdkMenuTrigger
} from "./chunk-Z6TVUBN3.js";
import {
  extensionsForItem
} from "./chunk-A5KVTJIK.js";
import "./chunk-Z2K662BB.js";
import "./chunk-YEE5WZYT.js";
import "./chunk-V6WFVAMU.js";
import "./chunk-S7VEF5F4.js";
import "./chunk-TPDHL3PI.js";
import {
  ActiveItemService
} from "./chunk-JGLRBVEL.js";
import "./chunk-T4UC4IGR.js";
import "./chunk-I7FF7CU7.js";
import "./chunk-YMSLEYPF.js";
import "./chunk-RTHU4XEB.js";
import "./chunk-GWY5SFIC.js";
import "./chunk-WKU6NAJG.js";
import "./chunk-LNZW7QPO.js";
import "./chunk-MNUUZ7A5.js";
import "./chunk-7JKRY253.js";
import "./chunk-3FV4IYV2.js";
import {
  canReconcile,
  isClusterOnlySectionHidden
} from "./chunk-7IWEKDQ7.js";
import "./chunk-2ULLNPDE.js";
import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterModule,
  RouterOutlet
} from "./chunk-3LEOF4YV.js";
import "./chunk-XCGD35EN.js";
import {
  SettingsService
} from "./chunk-CCRTAEU6.js";
import "./chunk-WXEPIGRB.js";
import "./chunk-ZQCGAG5H.js";
import "./chunk-KKZJTZNE.js";
import "./chunk-GHADS22E.js";
import "./chunk-OTF7M54K.js";
import "./chunk-725DFMI6.js";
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
import "./chunk-TELGIODZ.js";
import "./chunk-4IYQH6AG.js";
import "./chunk-644V7FIB.js";
import "./chunk-RICEPD7D.js";
import {
  Component,
  computed,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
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
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-SS35FG4L.js";
import "./chunk-RQBZITXC.js";

// src/app/admin/admin.component.ts
var _c0 = () => ({});
var _forTrack0 = ($index, $item) => $item.id;
function PlaceComponent_Conditional_3_ng_template_11_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 16);
    \u0275\u0275listener("cdkMenuItemTriggered", function PlaceComponent_Conditional_3_ng_template_11_For_2_Template_button_cdkMenuItemTriggered_0_listener() {
      const item_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openSection(item_r4));
    });
    \u0275\u0275element(1, "icon", 17);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("bg-base-200", ctx_r1.currentSection(item_r4));
    \u0275\u0275attribute("aria-current", ctx_r1.currentSection(item_r4) ? "page" : null);
    \u0275\u0275advance();
    \u0275\u0275property("icon", item_r4.icon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r4.name, " ");
  }
}
function PlaceComponent_Conditional_3_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275repeaterCreate(1, PlaceComponent_Conditional_3_ng_template_11_For_2_Template, 3, 5, "button", 15, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.tab_list());
  }
}
function PlaceComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "button", 11);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("click", function PlaceComponent_Conditional_3_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.open_menu = true);
    });
    \u0275\u0275elementStart(3, "icon");
    \u0275\u0275text(4, "menu");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "button", 12)(6, "span", 13);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "icon");
    \u0275\u0275text(10, "expand_more");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(11, PlaceComponent_Conditional_3_ng_template_11_Template, 3, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const sections_r5 = \u0275\u0275reference(12);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(2, 3, "COMMON.MENU"));
    \u0275\u0275advance(4);
    \u0275\u0275property("cdkMenuTriggerFor", sections_r5);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 5, "COMMON.MANAGE"));
  }
}
function PlaceComponent_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 7)(1, "div", 18);
    \u0275\u0275element(2, "icon", 19);
    \u0275\u0275elementStart(3, "span", 20);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const item_r6 = ctx.$implicit;
    \u0275\u0275property("routerLink", "/admin/" + item_r6.id)("queryParams", item_r6.query || \u0275\u0275pureFunction0(5, _c0));
    \u0275\u0275attribute("aria-label", item_r6.name);
    \u0275\u0275advance(2);
    \u0275\u0275property("icon", item_r6.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r6.name);
  }
}
function PlaceComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-debug-output", 9);
  }
}
function PlaceComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-debug-output", 10);
  }
}
var PlaceComponent = class _PlaceComponent {
  _router = inject(Router);
  currentSection(item) {
    return this._router.isActive("/admin/" + item.id, {
      paths: "subset",
      queryParams: "ignored",
      matrixParams: "ignored",
      fragment: "ignored"
    });
  }
  openSection(item) {
    void this._router.navigate(["/admin/" + item.id], {
      queryParams: item.query
    });
  }
  _settings = inject(SettingsService);
  _service = inject(ActiveItemService);
  _debug = inject(PlaceDebugService);
  desktop = mediaQuery("(min-width: 40rem)");
  open_menu = false;
  debug_position = this._debug.position;
  tab_list = computed(
    () => [
      {
        id: "about",
        name: i18n("ADMIN.TAB_ABOUT"),
        icon: { content: "info" }
      },
      ...canReconcile() ? [
        {
          id: "reconciliation",
          name: i18n("ADMIN.TAB_RECONCILIATION"),
          icon: { content: "rule" }
        }
      ] : [],
      {
        id: "database",
        name: i18n("ADMIN.TAB_DATABASE"),
        icon: { content: "database" }
      },
      {
        id: "clusters",
        name: i18n("ADMIN.TAB_CLUSTERS"),
        icon: { content: "dns" }
      },
      {
        id: "edge",
        name: i18n("ADMIN.TAB_EDGES"),
        icon: { content: "network_node" }
      },
      {
        id: "interfaces",
        name: i18n("ADMIN.TAB_INTERFACES"),
        icon: { content: "web" }
      },
      {
        id: "brokers",
        name: i18n("ADMIN.TAB_MQTT_BROKERS"),
        icon: { content: "sensors" }
      },
      {
        id: "staff-api",
        name: i18n("ADMIN.TAB_TENANT_CONFIG"),
        icon: { content: "api" }
      },
      {
        id: "resource-imports",
        name: i18n("ADMIN.TAB_RESOURCE_IMPORTS"),
        icon: { content: "publish" }
      },
      {
        id: "extensions",
        name: i18n("ADMIN.TAB_EXTENSIONS"),
        icon: { content: "webhook" }
      },
      {
        id: "api-keys",
        name: i18n("ADMIN.TAB_API_KEYS"),
        icon: { content: "key" }
      },
      {
        id: "device-proxies",
        name: i18n("ADMIN.TAB_DEVICE_PROXIES"),
        icon: { content: "settings_ethernet" }
      },
      {
        id: "schemas",
        name: i18n("ADMIN.TAB_CUSTOM_SCHEMAS"),
        icon: { content: "list" }
      },
      {
        id: "upload-storage",
        name: i18n("ADMIN.TAB_UPLOAD_STORAGE"),
        icon: { content: "cloud_upload" }
      },
      {
        id: "upload-library",
        name: i18n("ADMIN.TAB_UPLOADS_LIBRARY"),
        icon: { content: "photo_album" }
      },
      {
        id: "signage-ai",
        name: i18n("ADMIN.TAB_SIGNAGE_AI"),
        icon: { content: "auto_awesome" }
      },
      {
        id: "signage-plugins",
        name: i18n("ADMIN.TAB_SIGNAGE_PLUGINS"),
        icon: { content: "display_settings" }
      },
      {
        id: "build-jobs",
        name: i18n("ADMIN.TAB_BUILD_JOBS"),
        icon: { content: "laps" }
      }
    ].filter(({ id }) => !isClusterOnlySectionHidden(id)).concat(extensionsForItem(this._service.item(), "admin")),
    ...ngDevMode ? [{ debugName: "tab_list" }] : (
      /* istanbul ignore next */
      []
    )
  );
  async ngOnInit() {
    await new Promise((resolve) => setTimeout(resolve, 1e3));
    this._settings.title = i18n("ADMIN.TITLE");
  }
  static \u0275fac = function PlaceComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PlaceComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PlaceComponent, selectors: [["app-engine"]], decls: 13, vars: 7, consts: [["sections", ""], [1, "divide-base-200", "bg-base-100", "absolute", "inset-0", "flex", "items-center", "divide-y", "sm:divide-x", "sm:divide-y-0"], [1, "sm:h-full", 3, "openChange", "open"], [1, "flex", "h-full", "w-px", "flex-1", "flex-col", "overflow-hidden"], [1, "border-base-200", "flex", "items-center", "gap-2", "border-b", "p-2", "sm:hidden"], [1, "z-0", "flex", "h-1/2", "flex-1"], ["admin-nav", "", 1, "border-base-200", "relative", "z-10", "hidden", "h-full", "w-56", "space-y-2", "overflow-auto", "border-r", "px-2", "py-4", "sm:block"], ["btn", "", "ripple", "", "routerLinkActive", "bg-secondary! text-secondary-content", "ariaCurrentWhenActive", "page", 1, "clear", "hover:bg-base-200", "w-auto", "min-w-full", "text-left", 3, "routerLink", "queryParams"], ["id", "main-content", "tabindex", "-1", "page-transition", "", 1, "relative", "z-0", "h-full", "w-1/2", "flex-1", "overflow-auto", "outline-none"], ["below", ""], ["side", "", 1, "h-full", "max-w-120"], ["icon", "", "ripple", "", 3, "click"], ["btn", "", "ripple", "", 1, "inverse", "min-w-0", "flex-1", "gap-2", 3, "cdkMenuTriggerFor"], [1, "flex-1", "truncate", "text-left"], ["cdkMenu", "", 1, "max-h-[75dvh]", "w-72", "max-w-[calc(100vw-2rem)]", "overflow-auto"], ["cdkMenuItem", "", 3, "bg-base-200"], ["cdkMenuItem", "", 3, "cdkMenuItemTriggered"], [1, "mr-2", "text-2xl", 3, "icon"], [1, "flex", "w-full", "items-center", "space-x-2"], [1, "text-2xl", 3, "icon"], [1, "hidden", "sm:block"]], template: function PlaceComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 1)(1, "sidebar-menu", 2);
      \u0275\u0275twoWayListener("openChange", function PlaceComponent_Template_sidebar_menu_openChange_1_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.open_menu, $event) || (ctx.open_menu = $event);
        return $event;
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(2, "div", 3);
      \u0275\u0275conditionalCreate(3, PlaceComponent_Conditional_3_Template, 13, 7, "div", 4);
      \u0275\u0275elementStart(4, "div", 5)(5, "nav", 6);
      \u0275\u0275pipe(6, "translate");
      \u0275\u0275repeaterCreate(7, PlaceComponent_For_8_Template, 5, 6, "a", 7, _forTrack0);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "main", 8);
      \u0275\u0275element(10, "router-outlet");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(11, PlaceComponent_Conditional_11_Template, 1, 0, "app-debug-output", 9);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(12, PlaceComponent_Conditional_12_Template, 1, 0, "app-debug-output", 10);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275twoWayProperty("open", ctx.open_menu);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(!ctx.desktop() ? 3 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(6, 5, "COMMON.MANAGE"));
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.tab_list());
      \u0275\u0275advance(4);
      \u0275\u0275conditional(ctx.debug_position() === "below" ? 11 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.debug_position() === "side" ? 12 : -1);
    }
  }, dependencies: [
    CdkMenu,
    CdkMenuItem,
    CdkMenuTrigger,
    DebugOutputComponent,
    IconComponent,
    SidebarMenuComponent,
    RouterModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    TranslatePipe
  ], styles: ["\n[_nghost-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  width: 100%;\n  height: 100%;\n}\n/*# sourceMappingURL=admin.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PlaceComponent, [{
    type: Component,
    args: [{ selector: "app-engine", template: `
        <div
            class="divide-base-200 bg-base-100 absolute inset-0 flex items-center divide-y sm:divide-x sm:divide-y-0"
        >
            <sidebar-menu [(open)]="open_menu" class="sm:h-full" />
            <div class="flex h-full w-px flex-1 flex-col overflow-hidden">
                @if (!desktop()) {
                    <div
                        class="border-base-200 flex items-center gap-2 border-b p-2 sm:hidden"
                    >
                        <button
                            icon
                            ripple
                            (click)="open_menu = true"
                            [attr.aria-label]="'COMMON.MENU' | translate"
                        >
                            <icon>menu</icon>
                        </button>
                        <button
                            btn
                            ripple
                            class="inverse min-w-0 flex-1 gap-2"
                            [cdkMenuTriggerFor]="sections"
                        >
                            <span class="flex-1 truncate text-left">{{
                                'COMMON.MANAGE' | translate
                            }}</span>
                            <icon>expand_more</icon>
                        </button>
                        <ng-template #sections>
                            <div
                                cdkMenu
                                class="max-h-[75dvh] w-72 max-w-[calc(100vw-2rem)] overflow-auto"
                            >
                                @for (item of tab_list(); track item.id) {
                                    <button
                                        cdkMenuItem
                                        (cdkMenuItemTriggered)="
                                            openSection(item)
                                        "
                                        [attr.aria-current]="
                                            currentSection(item) ? 'page' : null
                                        "
                                        [class.bg-base-200]="
                                            currentSection(item)
                                        "
                                    >
                                        <icon
                                            class="mr-2 text-2xl"
                                            [icon]="item.icon"
                                        />
                                        {{ item.name }}
                                    </button>
                                }
                            </div>
                        </ng-template>
                    </div>
                }
                <div class="z-0 flex h-1/2 flex-1">
                    <nav
                        admin-nav
                        class="border-base-200 relative z-10 hidden h-full w-56 space-y-2 overflow-auto border-r px-2 py-4 sm:block"
                        [attr.aria-label]="'COMMON.MANAGE' | translate"
                    >
                        @for (item of tab_list(); track item.id) {
                            <a
                                btn
                                ripple
                                class="clear hover:bg-base-200 w-auto min-w-full text-left"
                                [routerLink]="'/admin/' + item.id"
                                [queryParams]="item.query || {}"
                                routerLinkActive="bg-secondary! text-secondary-content"
                                ariaCurrentWhenActive="page"
                                [attr.aria-label]="item.name"
                            >
                                <div class="flex w-full items-center space-x-2">
                                    <icon class="text-2xl" [icon]="item.icon" />
                                    <span class="hidden sm:block">{{
                                        item.name
                                    }}</span>
                                </div>
                            </a>
                        }
                    </nav>
                    <main
                        id="main-content"
                        tabindex="-1"
                        page-transition
                        class="relative z-0 h-full w-1/2 flex-1 overflow-auto outline-none"
                    >
                        <router-outlet />
                    </main>
                </div>
                @if (debug_position() === 'below') {
                    <app-debug-output below />
                }
            </div>
            @if (debug_position() === 'side') {
                <app-debug-output side class="h-full max-w-120" />
            }
        </div>
    `, imports: [
      CdkMenu,
      CdkMenuItem,
      CdkMenuTrigger,
      TranslatePipe,
      DebugOutputComponent,
      IconComponent,
      SidebarMenuComponent,
      RouterModule
    ], styles: ["/* angular:styles/component:css;fe6353a3f293fb7f;/home/runner/work/backoffice/backoffice/src/app/admin/admin.component.ts */\n:host {\n  display: flex;\n  flex-direction: column;\n  width: 100%;\n  height: 100%;\n}\n/*# sourceMappingURL=admin.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PlaceComponent, { className: "PlaceComponent", filePath: "src/app/admin/admin.component.ts", lineNumber: 146 });
})();
export {
  PlaceComponent
};
//# debugId=0541b870-09ad-5fe3-a04b-30e58d53523c
//# sourceMappingURL=chunk-ZFFSCH6L.js.map
