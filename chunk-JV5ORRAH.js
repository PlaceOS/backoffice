import {
  GroupStateService
} from "./chunk-3DDVIBUS.js";
import "./chunk-X76JBDOW.js";
import "./chunk-MMD2OFMZ.js";
import {
  ItemShellComponent
} from "./chunk-ICCTJLIC.js";
import "./chunk-5L7IF5G5.js";
import "./chunk-BVYRA2HL.js";
import "./chunk-O7KQFB6H.js";
import "./chunk-NRO2XDNU.js";
import "./chunk-PKZ7QNWO.js";
import "./chunk-H2FI2HNA.js";
import "./chunk-AEHPC2SF.js";
import "./chunk-VQBUXMUF.js";
import "./chunk-MBZ5HLPA.js";
import "./chunk-5M64BTVB.js";
import "./chunk-GB6SZWED.js";
import "./chunk-OFPKY26O.js";
import "./chunk-TPDHL3PI.js";
import "./chunk-RX5AHCIE.js";
import "./chunk-4MNRI3LS.js";
import "./chunk-Q55JWKB4.js";
import "./chunk-AEHHPV2D.js";
import "./chunk-O5Y23AFD.js";
import "./chunk-WKU6NAJG.js";
import "./chunk-45KSUBOM.js";
import "./chunk-Y2UOAXSI.js";
import "./chunk-D6VWQCFT.js";
import "./chunk-ELXP65RZ.js";
import "./chunk-SYS5IYB6.js";
import "./chunk-7Z4WKIPZ.js";
import "./chunk-J7UIOKFA.js";
import "./chunk-674OWQVH.js";
import "./chunk-7N2XFDVP.js";
import "./chunk-TCQX5TOL.js";
import "./chunk-T3FLJUD4.js";
import "./chunk-PFBYCF3F.js";
import "./chunk-XNVA43ZT.js";
import "./chunk-KPC34V3X.js";
import "./chunk-A6VGRDHN.js";
import "./chunk-YNFKVV43.js";
import "./chunk-LH7DXEKG.js";
import "./chunk-OTF7M54K.js";
import "./chunk-FUSOOTTD.js";
import "./chunk-L32UNL5T.js";
import "./chunk-FPML376G.js";
import "./chunk-UDLSWN6F.js";
import "./chunk-AY4XICOG.js";
import "./chunk-XTSGXPDQ.js";
import "./chunk-3NHYYNWQ.js";
import "./chunk-VVR274MA.js";
import "./chunk-Q6IICGMR.js";
import {
  i18n
} from "./chunk-ZSDF5GJ3.js";
import "./chunk-SGELKTWT.js";
import "./chunk-WBNSBJJ6.js";
import "./chunk-RLM3T7XG.js";
import "./chunk-QIIGN5M4.js";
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
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// src/app/groups/groups.component.ts
var GroupsComponent = class _GroupsComponent {
  _service = inject(GroupStateService);
  item = this._service.item;
  display_item = computed(
    () => {
      const item = this.item();
      if (!item)
        return null;
      return __spreadProps(__spreadValues({}, item), { toJSON: () => __spreadValues({}, item) });
    },
    ...ngDevMode ? [{ debugName: "display_item" }] : (
      /* istanbul ignore next */
      []
    )
  );
  counts = this._service.counts;
  tab_list = computed(
    () => {
      const count = this.counts();
      return [
        {
          id: "about",
          name: i18n("GROUPS.TAB_ABOUT"),
          icon: { content: "info" }
        },
        {
          id: "users",
          name: i18n("GROUPS.TAB_USERS"),
          count: count.users || 0,
          icon: { content: "group" }
        },
        {
          id: "zones",
          name: i18n("GROUPS.TAB_ZONES"),
          count: count.zones || 0,
          icon: { content: "meeting_room" }
        }
      ];
    },
    ...ngDevMode ? [{ debugName: "tab_list" }] : (
      /* istanbul ignore next */
      []
    )
  );
  static \u0275fac = function GroupsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GroupsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _GroupsComponent, selectors: [["new-groups-view"]], decls: 1, vars: 2, consts: [["name", "groups", "i18n_key", "GROUPS", 3, "tabs", "item"]], template: function GroupsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "item-shell", 0);
    }
    if (rf & 2) {
      \u0275\u0275property("tabs", ctx.tab_list())("item", ctx.display_item());
    }
  }, dependencies: [ItemShellComponent], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GroupsComponent, [{
    type: Component,
    args: [{
      selector: "new-groups-view",
      template: `
        <item-shell
            name="groups"
            i18n_key="GROUPS"
            [tabs]="tab_list()"
            [item]="display_item()"
        />
    `,
      imports: [ItemShellComponent]
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(GroupsComponent, { className: "GroupsComponent", filePath: "src/app/groups/groups.component.ts", lineNumber: 19 });
})();
export {
  GroupsComponent
};
//# debugId=00416c9e-721a-59e2-8f50-4ed1e58515ef
//# sourceMappingURL=chunk-JV5ORRAH.js.map
