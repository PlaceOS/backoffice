import {
  TriggerStateService
} from "./chunk-H63AQKI7.js";
import "./chunk-STGVL4O4.js";
import {
  ItemShellComponent
} from "./chunk-JNZT74GU.js";
import "./chunk-EAB57A7O.js";
import "./chunk-PWG5SE2P.js";
import "./chunk-6ZRHCRPU.js";
import "./chunk-PKZ7QNWO.js";
import "./chunk-BTZKDZA5.js";
import "./chunk-QXQGXYHF.js";
import "./chunk-S2SB26WJ.js";
import "./chunk-BOEC55XH.js";
import {
  extensionsForItem
} from "./chunk-PW6PLWV5.js";
import "./chunk-EOOX537V.js";
import "./chunk-2LFYCWI6.js";
import "./chunk-NTUP2G5H.js";
import "./chunk-X75RSBUI.js";
import "./chunk-GAOZN2MM.js";
import "./chunk-NHTHSMWY.js";
import "./chunk-GB6SZWED.js";
import "./chunk-URU7C34E.js";
import "./chunk-OFPKY26O.js";
import "./chunk-XI4ZLZAC.js";
import "./chunk-NRO2XDNU.js";
import "./chunk-TPDHL3PI.js";
import {
  ActiveItemService
} from "./chunk-NFYJDG2G.js";
import "./chunk-MDMOADGU.js";
import "./chunk-YGZYEFUX.js";
import "./chunk-2HJAZUDD.js";
import "./chunk-ICXSHGEJ.js";
import "./chunk-NVRPAW3U.js";
import "./chunk-RYFA25IR.js";
import "./chunk-WKU6NAJG.js";
import "./chunk-45KSUBOM.js";
import "./chunk-W5TIFF77.js";
import "./chunk-EDDF3ITQ.js";
import "./chunk-K7VAID6Z.js";
import "./chunk-3ZPYNNOH.js";
import "./chunk-UKM36DJN.js";
import "./chunk-J7UIOKFA.js";
import "./chunk-J24VJC73.js";
import "./chunk-APPOM3BM.js";
import "./chunk-TCQX5TOL.js";
import "./chunk-T3FLJUD4.js";
import "./chunk-HRDPZXMX.js";
import "./chunk-FZGUWGL2.js";
import "./chunk-VR6JGPEN.js";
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
import "./chunk-XA6Z6PBR.js";
import {
  i18n
} from "./chunk-EEIIKS34.js";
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
//# debugId=40b1f91f-b3dd-5b4b-bdab-14f8cbb58087
//# sourceMappingURL=chunk-UBDYS37C.js.map
