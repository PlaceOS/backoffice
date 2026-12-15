import {
  ZonesStateService
} from "./chunk-PPE6MJIP.js";
import {
  GroupMembershipComponent
} from "./chunk-5NWV7P7Z.js";
import "./chunk-5VRYR5QP.js";
import "./chunk-TOVM2CRB.js";
import "./chunk-4DPWEEXT.js";
import "./chunk-XGPANFPL.js";
import "./chunk-3DVJVAYC.js";
import "./chunk-YEE5WZYT.js";
import "./chunk-JGLRBVEL.js";
import "./chunk-T4UC4IGR.js";
import "./chunk-I7FF7CU7.js";
import "./chunk-YMSLEYPF.js";
import "./chunk-2VVX62P5.js";
import "./chunk-DX6APGC2.js";
import "./chunk-MPVBRWZL.js";
import "./chunk-RTHU4XEB.js";
import "./chunk-GWY5SFIC.js";
import "./chunk-WKU6NAJG.js";
import "./chunk-MJKMSE2U.js";
import "./chunk-LNZW7QPO.js";
import "./chunk-5MHTSNXM.js";
import "./chunk-TLCQIXCX.js";
import "./chunk-EBMIEMLI.js";
import "./chunk-4CE4BPPS.js";
import "./chunk-MNUUZ7A5.js";
import "./chunk-7JKRY253.js";
import "./chunk-3FV4IYV2.js";
import "./chunk-7IWEKDQ7.js";
import "./chunk-2ULLNPDE.js";
import "./chunk-3LEOF4YV.js";
import "./chunk-XCGD35EN.js";
import "./chunk-CCRTAEU6.js";
import "./chunk-WXEPIGRB.js";
import "./chunk-ZQCGAG5H.js";
import "./chunk-KKZJTZNE.js";
import "./chunk-GHADS22E.js";
import "./chunk-OTF7M54K.js";
import "./chunk-3SZARLHF.js";
import "./chunk-3VQSQQID.js";
import "./chunk-725DFMI6.js";
import "./chunk-L2Q22MKN.js";
import "./chunk-ZLNYX3MW.js";
import "./chunk-4DP4D7UR.js";
import "./chunk-SPYPJVZM.js";
import "./chunk-LOVYFBPX.js";
import "./chunk-NH77SELP.js";
import "./chunk-6SNQLZ3Q.js";
import "./chunk-AWXRCAV3.js";
import "./chunk-RLM3T7XG.js";
import "./chunk-C53DEHYR.js";
import "./chunk-DJYN7XWB.js";
import "./chunk-TELGIODZ.js";
import "./chunk-4IYQH6AG.js";
import "./chunk-644V7FIB.js";
import "./chunk-RICEPD7D.js";
import {
  Component,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵproperty
} from "./chunk-SS35FG4L.js";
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
//# debugId=12cbcd23-8219-520b-ba4a-473f527747b7
//# sourceMappingURL=chunk-P52TVNHO.js.map
