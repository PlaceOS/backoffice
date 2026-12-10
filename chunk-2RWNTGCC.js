import {
  UsersStateService
} from "./chunk-IDPLA2MH.js";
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
import {
  extensionsForItem
} from "./chunk-IKC6UFXG.js";
import "./chunk-AEHPC2SF.js";
import "./chunk-VQBUXMUF.js";
import "./chunk-MBZ5HLPA.js";
import "./chunk-5M64BTVB.js";
import "./chunk-GB6SZWED.js";
import "./chunk-OFPKY26O.js";
import "./chunk-TPDHL3PI.js";
import {
  ActiveItemService
} from "./chunk-RX5AHCIE.js";
import {
  AdminDataService
} from "./chunk-4MNRI3LS.js";
import "./chunk-Q55JWKB4.js";
import "./chunk-AEHHPV2D.js";
import "./chunk-O5Y23AFD.js";
import "./chunk-WKU6NAJG.js";
import "./chunk-45KSUBOM.js";
import "./chunk-Y2UOAXSI.js";
import "./chunk-D6VWQCFT.js";
import "./chunk-ELXP65RZ.js";
import "./chunk-SYS5IYB6.js";
import {
  BackofficeUsersService
} from "./chunk-7Z4WKIPZ.js";
import "./chunk-J7UIOKFA.js";
import {
  isSubsystemUser
} from "./chunk-674OWQVH.js";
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
  effect,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵproperty
} from "./chunk-T5QDWZ72.js";
import "./chunk-RQBZITXC.js";

// src/app/users/users.component.ts
var UsersComponent = class _UsersComponent {
  _service = inject(ActiveItemService);
  _state = inject(UsersStateService);
  name = "users";
  item = this._service.item;
  counts = this._state.counts;
  constructor() {
    const admin_data = inject(AdminDataService);
    const user = inject(BackofficeUsersService);
    effect(() => {
      if (user.current()?.sys_admin)
        void admin_data.loadDomains();
    });
  }
  userActions() {
    const item = this._service.activeOf("users");
    return [
      ...item?.deleted && this._service.canMutate(4) ? [
        {
          label: "USERS.REVIVE",
          icon: "restore_from_trash",
          action: () => this._state.revive()
        }
      ] : [],
      ...this._service.canMutate(8) ? [
        {
          label: "USERS.FORCE_DELETE",
          icon: "delete_forever",
          destructive: true,
          action: () => this._service.delete(true)
        }
      ] : []
    ];
  }
  tab_list = computed(
    () => [
      {
        id: "about",
        name: i18n("USERS.TAB_ABOUT"),
        icon: { content: "info" }
      },
      {
        id: "metadata",
        name: i18n("USERS.TAB_METADATA"),
        icon: { content: "code_blocks" }
      },
      {
        id: "groups",
        name: i18n("USERS.TAB_GROUPS"),
        icon: { content: "groups" },
        count: this.counts()?.groups || 0
      },
      ...extensionsForItem(this.item(), this.name)
    ].filter((tab) => !isSubsystemUser() || tab.id !== "groups"),
    ...ngDevMode ? [{ debugName: "tab_list" }] : (
      /* istanbul ignore next */
      []
    )
  );
  static \u0275fac = function UsersComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UsersComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UsersComponent, selectors: [["new-users-view"]], decls: 1, vars: 2, consts: [["name", "users", "i18n_key", "USERS", "bulk", "", 3, "tabs", "extra_actions"]], template: function UsersComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "item-shell", 0);
    }
    if (rf & 2) {
      \u0275\u0275property("tabs", ctx.tab_list())("extra_actions", ctx.userActions());
    }
  }, dependencies: [ItemShellComponent], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UsersComponent, [{
    type: Component,
    args: [{
      selector: "new-users-view",
      template: `
        <item-shell
            name="users"
            i18n_key="USERS"
            [tabs]="tab_list()"
            [extra_actions]="userActions()"
            bulk
        />
    `,
      imports: [ItemShellComponent]
    }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UsersComponent, { className: "UsersComponent", filePath: "src/app/users/users.component.ts", lineNumber: 24 });
})();
export {
  UsersComponent
};
//# debugId=d9e8f4ef-bcd9-579b-ad0e-6ee76b0a3893
//# sourceMappingURL=chunk-2RWNTGCC.js.map
