import {
  ItemShellComponent
} from "./chunk-66RW5KAJ.js";
import "./chunk-HF6RMO7C.js";
import "./chunk-PWG5SE2P.js";
import "./chunk-6ZRHCRPU.js";
import "./chunk-PKZ7QNWO.js";
import {
  ModuleStateService
} from "./chunk-ZYSW5CPV.js";
import "./chunk-JGWK32HY.js";
import "./chunk-DCG2CDEA.js";
import {
  extensionsForItem
} from "./chunk-PW6PLWV5.js";
import "./chunk-EOOX537V.js";
import "./chunk-X75RSBUI.js";
import "./chunk-BTZKDZA5.js";
import "./chunk-3YV4QNHG.js";
import "./chunk-EYSRZYOK.js";
import "./chunk-GB6SZWED.js";
import "./chunk-2JOZDCGF.js";
import "./chunk-OFPKY26O.js";
import "./chunk-NRO2XDNU.js";
import "./chunk-TPDHL3PI.js";
import "./chunk-MBZG46J3.js";
import "./chunk-MDMOADGU.js";
import "./chunk-RTN7MIAH.js";
import "./chunk-IMS2GXM4.js";
import "./chunk-JZT43TP2.js";
import "./chunk-WKU6NAJG.js";
import "./chunk-45KSUBOM.js";
import "./chunk-W5TIFF77.js";
import "./chunk-5LKTQZED.js";
import "./chunk-K7VAID6Z.js";
import "./chunk-DELJJCIJ.js";
import "./chunk-NKYTJHZO.js";
import "./chunk-J7UIOKFA.js";
import {
  isSubsystemUser
} from "./chunk-J24VJC73.js";
import "./chunk-APPOM3BM.js";
import "./chunk-TCQX5TOL.js";
import "./chunk-T3FLJUD4.js";
import "./chunk-HRDPZXMX.js";
import "./chunk-HPW3C7TG.js";
import "./chunk-OMOT3L3R.js";
import "./chunk-A6VGRDHN.js";
import "./chunk-SRTXX4K5.js";
import "./chunk-XNCZCMET.js";
import "./chunk-OTF7M54K.js";
import "./chunk-L32UNL5T.js";
import "./chunk-FPML376G.js";
import "./chunk-7YP2WRT3.js";
import "./chunk-AY4XICOG.js";
import "./chunk-XTSGXPDQ.js";
import "./chunk-3NHYYNWQ.js";
import "./chunk-VVR274MA.js";
import "./chunk-MFC6L22K.js";
import {
  i18n
} from "./chunk-C4A2JXCY.js";
import "./chunk-SGELKTWT.js";
import "./chunk-WBNSBJJ6.js";
import "./chunk-Y2QSYZTA.js";
import "./chunk-VSSORW3N.js";
import "./chunk-MPVATYYR.js";
import "./chunk-YKSJMJQR.js";
import "./chunk-MYWDYMDC.js";
import "./chunk-2566FKCY.js";
import "./chunk-A5R57BAV.js";
import {
  Component,
  computed,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵproperty
} from "./chunk-T5QDWZ72.js";
import "./chunk-RQBZITXC.js";

// src/app/modules/modules.component.ts
var ModulesComponent = class _ModulesComponent {
  _module_state = inject(ModuleStateService);
  name = "modules";
  item = this._module_state.item;
  /** Number of systems for the active device */
  system_count = this._module_state.system_total;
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
        name: i18n("MODULES.TAB_ABOUT"),
        icon: { content: "info" }
      },
      {
        id: "systems",
        name: i18n("MODULES.TAB_SYSTEMS"),
        count: this.system_count(),
        icon: { content: "meeting_room" }
      },
      {
        id: "history",
        name: i18n("MODULES.TAB_SETTINGS_HISTORY"),
        icon: { content: "schedule" }
      },
      ...this.extensions()
    ].filter((tab) => !isSubsystemUser() || !["history"].includes(tab.id)),
    ...ngDevMode ? [{ debugName: "tab_list" }] : (
      /* istanbul ignore next */
      []
    )
  );
  static \u0275fac = function ModulesComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ModulesComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ModulesComponent, selectors: [["new-modules-view"]], decls: 1, vars: 1, consts: [["name", "modules", "i18n_key", "MODULES", "debug", "", 3, "tabs"]], template: function ModulesComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "item-shell", 0);
    }
    if (rf & 2) {
      \u0275\u0275property("tabs", ctx.tab_list());
    }
  }, dependencies: [ItemShellComponent], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ModulesComponent, [{
    type: Component,
    args: [{
      selector: "new-modules-view",
      template: `
        <item-shell
            name="modules"
            i18n_key="MODULES"
            [tabs]="tab_list()"
            debug
        />
    `,
      imports: [ItemShellComponent]
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ModulesComponent, { className: "ModulesComponent", filePath: "src/app/modules/modules.component.ts", lineNumber: 20 });
})();
export {
  ModulesComponent
};
//# debugId=e45af4cb-2e15-52c4-8a11-4d7126753908
//# sourceMappingURL=chunk-HEZ5M7X5.js.map
