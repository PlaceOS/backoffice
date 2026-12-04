import {
  UsersStateService
} from "./chunk-OMHYWK6C.js";
import {
  GroupMembershipComponent
} from "./chunk-G6DRP63R.js";
import "./chunk-6DNIJF5B.js";
import "./chunk-MMD2OFMZ.js";
import "./chunk-2A5ISGMB.js";
import "./chunk-7Q3R7MRL.js";
import "./chunk-3N6YG62A.js";
import "./chunk-25GSRDOH.js";
import "./chunk-M2FEYNX2.js";
import "./chunk-QQLUKHLR.js";
import "./chunk-2HJAZUDD.js";
import "./chunk-GRG47QQZ.js";
import "./chunk-D2LAFXTH.js";
import "./chunk-WKU6NAJG.js";
import "./chunk-45KSUBOM.js";
import "./chunk-W5TIFF77.js";
import "./chunk-NPXKKUAQ.js";
import "./chunk-K7VAID6Z.js";
import "./chunk-OESZE737.js";
import "./chunk-5324XBSK.js";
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
import "./chunk-HMFCZPOB.js";
import "./chunk-FPML376G.js";
import "./chunk-7YP2WRT3.js";
import "./chunk-AY4XICOG.js";
import "./chunk-XTSGXPDQ.js";
import "./chunk-3NHYYNWQ.js";
import "./chunk-VVR274MA.js";
import "./chunk-AZBBS6AD.js";
import "./chunk-GKCS3FCN.js";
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
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵproperty
} from "./chunk-T5QDWZ72.js";
import "./chunk-RQBZITXC.js";

// src/app/users/user-groups.component.ts
var UserGroupsComponent = class _UserGroupsComponent {
  _service = inject(UsersStateService);
  members = this._service.group_members;
  loading = this._service.loading;
  static \u0275fac = function UserGroupsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UserGroupsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UserGroupsComponent, selectors: [["user-groups"]], decls: 1, vars: 2, consts: [[3, "members", "loading"]], template: function UserGroupsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "group-membership", 0);
    }
    if (rf & 2) {
      \u0275\u0275property("members", ctx.members)("loading", ctx.loading());
    }
  }, dependencies: [GroupMembershipComponent], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserGroupsComponent, [{
    type: Component,
    args: [{
      selector: "user-groups",
      template: `
        <group-membership [members]="members" [loading]="loading()" />
    `,
      imports: [GroupMembershipComponent]
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UserGroupsComponent, { className: "UserGroupsComponent", filePath: "src/app/users/user-groups.component.ts", lineNumber: 12 });
})();
export {
  UserGroupsComponent
};
//# debugId=2c2673fd-22dd-57c5-ae76-3a9026e32f34
//# sourceMappingURL=chunk-Z4DUO6Z6.js.map
