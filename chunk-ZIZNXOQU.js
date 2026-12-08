import {
  ZonesStateService
} from "./chunk-VSWIZWRE.js";
import {
  GroupMembershipComponent
} from "./chunk-MIJJ6GO3.js";
import "./chunk-SRW2JSLO.js";
import "./chunk-7VXULM72.js";
import "./chunk-MMD2OFMZ.js";
import "./chunk-2A5ISGMB.js";
import "./chunk-WFDICN3M.js";
import "./chunk-BTZKDZA5.js";
import "./chunk-YOBTQSB5.js";
import "./chunk-VK2ICUOO.js";
import "./chunk-MDMOADGU.js";
import "./chunk-AYJSQK6S.js";
import "./chunk-JMKJ7PJY.js";
import "./chunk-2HJAZUDD.js";
import "./chunk-HDZTULXV.js";
import "./chunk-LPJP57CL.js";
import "./chunk-WKU6NAJG.js";
import "./chunk-45KSUBOM.js";
import "./chunk-Y2UOAXSI.js";
import "./chunk-3VENFHB7.js";
import "./chunk-NFYGG7JU.js";
import "./chunk-7UQESBNV.js";
import "./chunk-RRL64MMP.js";
import "./chunk-M5UEXNZS.js";
import "./chunk-J7UIOKFA.js";
import "./chunk-J24VJC73.js";
import "./chunk-APPOM3BM.js";
import "./chunk-TCQX5TOL.js";
import "./chunk-T3FLJUD4.js";
import "./chunk-HRDPZXMX.js";
import "./chunk-URKF6L47.js";
import "./chunk-WKC3ZP2Q.js";
import "./chunk-A6VGRDHN.js";
import "./chunk-SRTXX4K5.js";
import "./chunk-XNCZCMET.js";
import "./chunk-OTF7M54K.js";
import "./chunk-FUSOOTTD.js";
import "./chunk-FPML376G.js";
import "./chunk-UDLSWN6F.js";
import "./chunk-AY4XICOG.js";
import "./chunk-XTSGXPDQ.js";
import "./chunk-3NHYYNWQ.js";
import "./chunk-VVR274MA.js";
import "./chunk-PZ5N3YI2.js";
import "./chunk-IW2GMH4L.js";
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
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵproperty
} from "./chunk-T5QDWZ72.js";
import "./chunk-RQBZITXC.js";

// src/app/zones/zone-groups.component.ts
var ZoneGroupsComponent = class _ZoneGroupsComponent {
  _service = inject(ZonesStateService);
  members = this._service.group_members;
  loading = this._service.loading;
  static \u0275fac = function ZoneGroupsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ZoneGroupsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ZoneGroupsComponent, selectors: [["zone-groups"]], decls: 1, vars: 2, consts: [[3, "members", "loading"]], template: function ZoneGroupsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "group-membership", 0);
    }
    if (rf & 2) {
      \u0275\u0275property("members", ctx.members)("loading", ctx.loading());
    }
  }, dependencies: [GroupMembershipComponent], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ZoneGroupsComponent, [{
    type: Component,
    args: [{
      selector: "zone-groups",
      template: `
        <group-membership [members]="members" [loading]="loading()" />
    `,
      imports: [GroupMembershipComponent]
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ZoneGroupsComponent, { className: "ZoneGroupsComponent", filePath: "src/app/zones/zone-groups.component.ts", lineNumber: 12 });
})();
export {
  ZoneGroupsComponent
};
//# debugId=0917bdf0-1fbe-5611-99b6-8df83b131206
//# sourceMappingURL=chunk-ZIZNXOQU.js.map
