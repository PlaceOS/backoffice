import {
  TriggerStateService
} from "./chunk-BI7CFWA7.js";
import "./chunk-XSBBJDM3.js";
import {
  ItemShellComponent
} from "./chunk-ICCTJLIC.js";
import "./chunk-5L7IF5G5.js";
import "./chunk-BVYRA2HL.js";
import "./chunk-O7KQFB6H.js";
import "./chunk-NRO2XDNU.js";
import "./chunk-PKZ7QNWO.js";
import "./chunk-XLXQOYTO.js";
import "./chunk-S2SB26WJ.js";
import "./chunk-4UMM5E4D.js";
import {
  extensionsForItem
} from "./chunk-IKC6UFXG.js";
import "./chunk-EOOX537V.js";
import "./chunk-2LFYCWI6.js";
import "./chunk-NTUP2G5H.js";
import "./chunk-AEHPC2SF.js";
import "./chunk-VQBUXMUF.js";
import "./chunk-MBZ5HLPA.js";
import "./chunk-5M64BTVB.js";
import "./chunk-GB6SZWED.js";
import "./chunk-VZBTTKYY.js";
import "./chunk-OFPKY26O.js";
import "./chunk-XI4ZLZAC.js";
import "./chunk-TPDHL3PI.js";
import {
  ActiveItemService
} from "./chunk-RX5AHCIE.js";
import "./chunk-4MNRI3LS.js";
import "./chunk-F2QCG2O3.js";
import "./chunk-2HJAZUDD.js";
import "./chunk-7Y5JRC7Z.js";
import "./chunk-AO22D5SM.js";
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
import "./chunk-RQBZITXC.js";

// src/app/triggers/triggers.component.ts
var TriggersComponent = class _TriggersComponent {
  _service = inject(ActiveItemService);
  _state = inject(TriggerStateService);
  name = "triggers";
  instance_count = computed(
    () => this._state.instances().length,
    ...ngDevMode ? [{ debugName: "instance_count" }] : (
      /* istanbul ignore next */
      []
    )
  );
  item = this._service.item;
  tab_list = computed(
    () => [
      {
        id: "about",
        name: i18n("TRIGGERS.TAB_ABOUT"),
        icon: { content: "info" }
      },
      {
        id: "instances",
        name: i18n("TRIGGERS.TAB_INSTANCES"),
        count: this.instance_count(),
        icon: { content: "meeting_room" }
      },
      ...extensionsForItem(this.item(), this.name)
    ],
    ...ngDevMode ? [{ debugName: "tab_list" }] : (
      /* istanbul ignore next */
      []
    )
  );
  static \u0275fac = function TriggersComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TriggersComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TriggersComponent, selectors: [["new-triggers-view"]], decls: 1, vars: 1, consts: [["name", "triggers", "i18n_key", "TRIGGERS", "debug", "", 3, "tabs"]], template: function TriggersComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "item-shell", 0);
    }
    if (rf & 2) {
      \u0275\u0275property("tabs", ctx.tab_list());
    }
  }, dependencies: [ItemShellComponent], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TriggersComponent, [{
    type: Component,
    args: [{
      selector: "new-triggers-view",
      template: `
        <item-shell
            name="triggers"
            i18n_key="TRIGGERS"
            [tabs]="tab_list()"
            debug
        />
    `,
      imports: [ItemShellComponent]
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TriggersComponent, { className: "TriggersComponent", filePath: "src/app/triggers/triggers.component.ts", lineNumber: 20 });
})();
export {
  TriggersComponent
};
//# debugId=cadc34cc-afdf-516b-b1cf-2c1687481c28
//# sourceMappingURL=chunk-7TESXC6R.js.map
