import {
  SystemStateService
} from "./chunk-MCOPKTPS.js";
import "./chunk-MMD2OFMZ.js";
import {
  ItemShellComponent
} from "./chunk-TAH3AKJQ.js";
import "./chunk-MKKHQFQS.js";
import "./chunk-S3ZM7BCB.js";
import "./chunk-5MOXY5KX.js";
import "./chunk-PKZ7QNWO.js";
import "./chunk-BTZKDZA5.js";
import {
  extensionsForItem
} from "./chunk-6CZ7FTML.js";
import "./chunk-73NKLVIE.js";
import "./chunk-IOQ3UEIF.js";
import "./chunk-SSOFUPX3.js";
import "./chunk-GB6SZWED.js";
import "./chunk-ICCOG5YB.js";
import "./chunk-OFPKY26O.js";
import "./chunk-NRO2XDNU.js";
import "./chunk-TPDHL3PI.js";
import "./chunk-F6FRMARV.js";
import "./chunk-ZE7OC7GS.js";
import "./chunk-AFO3XBO5.js";
import "./chunk-I4ADAQNL.js";
import "./chunk-WKU6NAJG.js";
import "./chunk-45KSUBOM.js";
import "./chunk-W5TIFF77.js";
import "./chunk-OESZE737.js";
import "./chunk-HS2B2TZM.js";
import "./chunk-ZEYFN7LQ.js";
import "./chunk-ZUAP4Y6Q.js";
import {
  isSubsystemUser
} from "./chunk-XRF2GIIT.js";
import "./chunk-SBKLZZRV.js";
import "./chunk-T3FLJUD4.js";
import "./chunk-HRDPZXMX.js";
import "./chunk-52KOLIHZ.js";
import "./chunk-W43E54A2.js";
import "./chunk-IUWRW6TZ.js";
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
import "./chunk-AZBBS6AD.js";
import {
  i18n
} from "./chunk-GKCS3FCN.js";
import "./chunk-PRQVSGD2.js";
import "./chunk-LD3K5ATK.js";
import "./chunk-Y2QSYZTA.js";
import "./chunk-I46ZC2TS.js";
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

// src/app/systems/systems.component.ts
var SystemsComponent = class _SystemsComponent {
  _service = inject(SystemStateService);
  item = this._service.item;
  name = "systems";
  counts = this._service.counts;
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
        name: i18n("SYSTEMS.TAB_ABOUT"),
        icon: { content: "info" }
      },
      {
        id: "modules",
        name: i18n("SYSTEMS.TAB_MODULES"),
        count: this.counts()?.devices ?? "?",
        icon: { content: "tablet" }
      },
      {
        id: "zones",
        name: i18n("SYSTEMS.TAB_ZONES"),
        count: this.counts()?.zones ?? "?",
        icon: { content: "layers" }
      },
      {
        id: "triggers",
        name: i18n("SYSTEMS.TAB_TRIGGERS"),
        count: this.counts()?.triggers ?? "?",
        icon: { content: "timer" }
      },
      {
        id: "metadata",
        name: i18n("SYSTEMS.TAB_METADATA"),
        count: this.counts()?.metadata ?? "?",
        icon: { content: "code_blocks" }
      },
      {
        id: "history",
        name: i18n("SYSTEMS.TAB_SETTINGS_HISTORY"),
        icon: { content: "schedule" }
      }
    ].concat(this.extensions()).filter((tab) => !isSubsystemUser() || !["history"].includes(tab.id)),
    ...ngDevMode ? [{ debugName: "tab_list" }] : (
      /* istanbul ignore next */
      []
    )
  );
  static \u0275fac = function SystemsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SystemsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SystemsComponent, selectors: [["new-systems-view"]], decls: 1, vars: 1, consts: [["name", "systems", "i18n_key", "SYSTEMS", "bulk", "", "debug", "", 3, "tabs"]], template: function SystemsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "item-shell", 0);
    }
    if (rf & 2) {
      \u0275\u0275property("tabs", ctx.tab_list());
    }
  }, dependencies: [ItemShellComponent], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SystemsComponent, [{
    type: Component,
    args: [{
      selector: "new-systems-view",
      template: `
        <item-shell
            name="systems"
            i18n_key="SYSTEMS"
            [tabs]="tab_list()"
            bulk
            debug
        />
    `,
      imports: [ItemShellComponent]
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SystemsComponent, { className: "SystemsComponent", filePath: "src/app/systems/systems.component.ts", lineNumber: 22 });
})();
export {
  SystemsComponent
};
//# debugId=0753ce50-4c56-5017-9edb-dfc21803a1b2
//# sourceMappingURL=chunk-7BTPQKFQ.js.map
