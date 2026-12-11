import {
  GroupMembershipComponent
} from "./chunk-ZBCRMUYQ.js";
import {
  GroupStateService
} from "./chunk-VCDR327N.js";
import "./chunk-A6D2WP62.js";
import "./chunk-4DPWEEXT.js";
import "./chunk-XGPANFPL.js";
import "./chunk-3LQ4BNHM.js";
import "./chunk-YEE5WZYT.js";
import "./chunk-QM774UB3.js";
import "./chunk-T4UC4IGR.js";
import "./chunk-I4EJBICD.js";
import "./chunk-PWTYJI27.js";
import "./chunk-MPVBRWZL.js";
import "./chunk-B5ISSVLS.js";
import "./chunk-SNBEYJSN.js";
import "./chunk-WKU6NAJG.js";
import "./chunk-MJKMSE2U.js";
import "./chunk-LNZW7QPO.js";
import "./chunk-46NC5AQQ.js";
import "./chunk-T6Y5GCXL.js";
import "./chunk-LGGNVU5I.js";
import "./chunk-FMWEPI5F.js";
import "./chunk-MNUUZ7A5.js";
import "./chunk-7JKRY253.js";
import "./chunk-3FV4IYV2.js";
import "./chunk-7IWEKDQ7.js";
import "./chunk-2ULLNPDE.js";
import "./chunk-3LEOF4YV.js";
import "./chunk-XCGD35EN.js";
import "./chunk-NUNMTTEU.js";
import "./chunk-PCK3AA6T.js";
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
import "./chunk-GKLOLKFG.js";
import "./chunk-6EUHOSCC.js";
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

// src/app/groups/group-users.component.ts
var GroupUsersComponent = class _GroupUsersComponent {
  _service = inject(GroupStateService);
  members = this._service.user_members;
  loading = this._service.loading;
  static \u0275fac = function GroupUsersComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GroupUsersComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _GroupUsersComponent, selectors: [["group-users"]], decls: 1, vars: 2, consts: [[3, "members", "loading"]], template: function GroupUsersComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "group-membership", 0);
    }
    if (rf & 2) {
      \u0275\u0275property("members", ctx.members)("loading", ctx.loading());
    }
  }, dependencies: [GroupMembershipComponent], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GroupUsersComponent, [{
    type: Component,
    args: [{
      selector: "group-users",
      template: `
        <group-membership [members]="members" [loading]="loading()" />
    `,
      imports: [GroupMembershipComponent]
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(GroupUsersComponent, { className: "GroupUsersComponent", filePath: "src/app/groups/group-users.component.ts", lineNumber: 12 });
})();
export {
  GroupUsersComponent
};
//# debugId=b9cf22f8-0250-5fef-a51e-5a98d9d1c4c8
//# sourceMappingURL=chunk-KXTSYEBQ.js.map
