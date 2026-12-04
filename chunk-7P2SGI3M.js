import {
  DriverStateService
} from "./chunk-NEFFDTFM.js";
import "./chunk-MMD2OFMZ.js";
import {
  ItemShellComponent
} from "./chunk-4GNT3X57.js";
import "./chunk-KKBOX5PK.js";
import "./chunk-S3ZM7BCB.js";
import "./chunk-5MOXY5KX.js";
import "./chunk-PKZ7QNWO.js";
import "./chunk-BTZKDZA5.js";
import "./chunk-7LJUXYOH.js";
import "./chunk-TGMOEZKT.js";
import "./chunk-S2SB26WJ.js";
import "./chunk-BHZDKAED.js";
import {
  extensionsForItem
} from "./chunk-6CZ7FTML.js";
import "./chunk-EOOX537V.js";
import "./chunk-73NKLVIE.js";
import "./chunk-JGKXUD6C.js";
import "./chunk-SSOFUPX3.js";
import "./chunk-GB6SZWED.js";
import "./chunk-ICCOG5YB.js";
import "./chunk-OFPKY26O.js";
import "./chunk-NRO2XDNU.js";
import "./chunk-TPDHL3PI.js";
import "./chunk-3N6YG62A.js";
import "./chunk-25GSRDOH.js";
import "./chunk-65XJYP2F.js";
import "./chunk-GRG47QQZ.js";
import "./chunk-D2LAFXTH.js";
import "./chunk-WKU6NAJG.js";
import "./chunk-45KSUBOM.js";
import "./chunk-W5TIFF77.js";
import "./chunk-NPXKKUAQ.js";
import "./chunk-K7VAID6Z.js";
import "./chunk-OESZE737.js";
import "./chunk-2CZUYVUG.js";
import "./chunk-ZUAP4Y6Q.js";
import "./chunk-CU5HFOKI.js";
import "./chunk-SBKLZZRV.js";
import "./chunk-HS2B2TZM.js";
import "./chunk-T3FLJUD4.js";
import "./chunk-HRDPZXMX.js";
import "./chunk-Q6KFFB4M.js";
import "./chunk-W43E54A2.js";
import "./chunk-EHHKZA4U.js";
import "./chunk-A6VGRDHN.js";
import "./chunk-6ZLXBWDB.js";
import "./chunk-OTF7M54K.js";
import "./chunk-L32UNL5T.js";
import "./chunk-FPML376G.js";
import "./chunk-7YP2WRT3.js";
import "./chunk-AY4XICOG.js";
import "./chunk-XTSGXPDQ.js";
import "./chunk-3NHYYNWQ.js";
import "./chunk-VVR274MA.js";
import {
  TranslatePipe
} from "./chunk-AZBBS6AD.js";
import {
  i18n
} from "./chunk-GKCS3FCN.js";
import "./chunk-PRQVSGD2.js";
import "./chunk-LD3K5ATK.js";
import "./chunk-Y2QSYZTA.js";
import {
  IconComponent
} from "./chunk-I46ZC2TS.js";
import "./chunk-MPVATYYR.js";
import {
  TooltipDirective
} from "./chunk-YKSJMJQR.js";
import "./chunk-MYWDYMDC.js";
import "./chunk-2566FKCY.js";
import "./chunk-A5R57BAV.js";
import {
  Component,
  computed,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext
} from "./chunk-T5QDWZ72.js";
import "./chunk-RQBZITXC.js";

// src/app/drivers/drivers.component.ts
function DriversComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 2);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("click", function DriversComponent_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.showUpdateList());
    });
    \u0275\u0275elementStart(2, "icon", 3);
    \u0275\u0275text(3, "update");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(1, 1, "DRIVERS.UPDATE"));
  }
}
var DriversComponent = class _DriversComponent {
  _drivers = inject(DriverStateService);
  name = "drivers";
  item = this._drivers.item;
  device_count = this._drivers.modules_total;
  docs = this._drivers.docs;
  extensions = computed(
    () => extensionsForItem(this.item(), this.name),
    ...ngDevMode ? [{ debugName: "extensions" }] : (
      /* istanbul ignore next */
      []
    )
  );
  tab_list = computed(
    () => [
      {
        id: "about",
        name: i18n("DRIVERS.TAB_ABOUT"),
        icon: { content: "info" }
      },
      ...this.docs() ? [
        {
          id: "docs",
          name: i18n("DRIVERS.TAB_DOCS"),
          icon: { content: "docs" }
        }
      ] : [],
      {
        id: "modules",
        name: i18n("DRIVERS.TAB_MODULES"),
        count: this.device_count() ?? "?",
        icon: { content: "tablet" }
      },
      {
        id: "history",
        name: i18n("DRIVERS.TAB_SETTINGS_HISTORY"),
        icon: { content: "schedule" }
      }
    ].concat(this.extensions()),
    ...ngDevMode ? [{ debugName: "tab_list" }] : (
      /* istanbul ignore next */
      []
    )
  );
  updates_available = this._drivers.updates_available;
  showUpdateList = () => this._drivers.showUpdateList();
  static \u0275fac = function DriversComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DriversComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DriversComponent, selectors: [["new-drivers-view"]], decls: 2, vars: 2, consts: [["name", "drivers", "i18n_key", "DRIVERS", "debug", "", 3, "tabs"], ["icon", "", "primary", "", "appTooltipPosition", "right", "ripple", "", 1, "absolute", "bottom-16", "left-1", "z-30", "h-10", "w-10", "lg:-left-8", 3, "appTooltip"], ["icon", "", "primary", "", "appTooltipPosition", "right", "ripple", "", 1, "absolute", "bottom-16", "left-1", "z-30", "h-10", "w-10", "lg:-left-8", 3, "click", "appTooltip"], [1, "text-3xl"]], template: function DriversComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "item-shell", 0);
      \u0275\u0275conditionalCreate(1, DriversComponent_Conditional_1_Template, 4, 3, "button", 1);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275property("tabs", ctx.tab_list());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.updates_available() ? 1 : -1);
    }
  }, dependencies: [
    TooltipDirective,
    ItemShellComponent,
    IconComponent,
    TranslatePipe
  ], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DriversComponent, [{
    type: Component,
    args: [{
      selector: "new-drivers-view",
      template: `
        <item-shell name="drivers" i18n_key="DRIVERS" [tabs]="tab_list()" debug>
            @if (updates_available()) {
                <button
                    icon
                    primary
                    class="absolute bottom-16 left-1 z-30 h-10 w-10 lg:-left-8"
                    [appTooltip]="'DRIVERS.UPDATE' | translate"
                    appTooltipPosition="right"
                    ripple
                    (click)="showUpdateList()"
                >
                    <icon class="text-3xl">update</icon>
                </button>
            }
        </item-shell>
    `,
      imports: [
        TooltipDirective,
        ItemShellComponent,
        IconComponent,
        TranslatePipe
      ]
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DriversComponent, { className: "DriversComponent", filePath: "src/app/drivers/drivers.component.ts", lineNumber: 37 });
})();
export {
  DriversComponent
};
//# debugId=90dd1144-9e82-5256-b979-031ab8a77b7b
//# sourceMappingURL=chunk-7P2SGI3M.js.map
