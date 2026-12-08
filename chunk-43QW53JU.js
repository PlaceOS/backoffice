import {
  ZonesStateService
} from "./chunk-ZAIWCV32.js";
import "./chunk-YV4S3LQG.js";
import "./chunk-CDCXBMDF.js";
import "./chunk-MMD2OFMZ.js";
import {
  ItemShellComponent
} from "./chunk-66RW5KAJ.js";
import "./chunk-HF6RMO7C.js";
import "./chunk-PWG5SE2P.js";
import "./chunk-6ZRHCRPU.js";
import "./chunk-PKZ7QNWO.js";
import "./chunk-2A5ISGMB.js";
import {
  extensionsForItem
} from "./chunk-PW6PLWV5.js";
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
import "./chunk-OTLVRLE4.js";
import "./chunk-UFX55F4I.js";
import "./chunk-2HJAZUDD.js";
import "./chunk-IMS2GXM4.js";
import "./chunk-JZT43TP2.js";
import "./chunk-WKU6NAJG.js";
import "./chunk-45KSUBOM.js";
import "./chunk-W5TIFF77.js";
import "./chunk-5LKTQZED.js";
import "./chunk-K7VAID6Z.js";
import "./chunk-DELJJCIJ.js";
import {
  BackofficeUsersService
} from "./chunk-NKYTJHZO.js";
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
import "./chunk-KD2DQPJY.js";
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
import {
  zones_exports
} from "./chunk-SGELKTWT.js";
import {
  orThrow
} from "./chunk-WBNSBJJ6.js";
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
  resource,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵproperty
} from "./chunk-T5QDWZ72.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// src/app/zones/zones.component.ts
var ZonesComponent = class _ZonesComponent {
  _service = inject(ZonesStateService);
  _users = inject(BackofficeUsersService);
  item = this._service.item;
  name = "zones";
  counts = this._service.counts;
  tab_list = computed(
    () => {
      const details = this.counts();
      const is_admin = !!this._users.user()?.sys_admin;
      return [
        {
          id: "about",
          name: i18n("ZONES.TAB_ABOUT"),
          icon: { content: "info" }
        },
        {
          id: "systems",
          name: i18n("ZONES.TAB_SYSTEMS"),
          count: details.systems ?? "?",
          icon: { content: "meeting_room" }
        },
        {
          id: "triggers",
          name: i18n("ZONES.TAB_TRIGGERS"),
          count: details.triggers ?? "?",
          icon: { content: "timer" }
        },
        {
          id: "metadata",
          name: i18n("ZONES.TAB_METADATA"),
          count: details.metadata ?? "?",
          icon: { content: "code_blocks" }
        },
        {
          id: "groups",
          name: i18n("ZONES.TAB_GROUPS"),
          count: details.groups ?? "?",
          icon: { content: "groups" }
        },
        {
          id: "children",
          name: i18n("ZONES.TAB_CHILDREN"),
          count: details.children ?? "?",
          icon: { content: "account_tree" }
        },
        {
          id: "history",
          name: i18n("ZONES.TAB_SETTINGS_HISTORY"),
          icon: { content: "schedule" }
        }
      ].concat(extensionsForItem(this.item(), this.name)).filter((tab) => !isSubsystemUser() || !["history", "triggers", "groups"].includes(tab.id)).filter((tab) => is_admin || !["history", "groups"].includes(tab.id));
    },
    ...ngDevMode ? [{ debugName: "tab_list" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _zone_tags = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_zone_tags" } : (
    /* istanbul ignore next */
    {}
  )), { loader: async ({ abortSignal }) => zones_exports.tags({}, { signal: abortSignal }).then(orThrow).catch(() => []) }));
  zone_tags = computed(
    () => this._zone_tags.value() || [],
    ...ngDevMode ? [{ debugName: "zone_tags" }] : (
      /* istanbul ignore next */
      []
    )
  );
  static \u0275fac = function ZonesComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ZonesComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ZonesComponent, selectors: [["new-zones-view"]], decls: 1, vars: 2, consts: [["name", "zones", "i18n_key", "ZONES", "bulk", "", "debug", "", 3, "tabs", "filter_options"]], template: function ZonesComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "item-shell", 0);
    }
    if (rf & 2) {
      \u0275\u0275property("tabs", ctx.tab_list())("filter_options", ctx.zone_tags());
    }
  }, dependencies: [ItemShellComponent], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ZonesComponent, [{
    type: Component,
    args: [{
      selector: "new-zones-view",
      template: `
        <item-shell
            name="zones"
            i18n_key="ZONES"
            [tabs]="tab_list()"
            [filter_options]="zone_tags()"
            bulk
            debug
        />
    `,
      imports: [ItemShellComponent]
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ZonesComponent, { className: "ZonesComponent", filePath: "src/app/zones/zones.component.ts", lineNumber: 26 });
})();
export {
  ZonesComponent
};
//# debugId=953a3f13-4b31-5b0c-9eb2-ecc8536d7478
//# sourceMappingURL=chunk-43QW53JU.js.map
