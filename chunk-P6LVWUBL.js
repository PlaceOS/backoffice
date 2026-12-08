import {
  UsersStateService
} from "./chunk-3QSH5LF5.js";
import "./chunk-CDCXBMDF.js";
import "./chunk-MMD2OFMZ.js";
import {
  ItemShellComponent
} from "./chunk-4WJVKY6Q.js";
import "./chunk-SBZO35IF.js";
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
import "./chunk-OFPKY26O.js";
import "./chunk-NRO2XDNU.js";
import "./chunk-TPDHL3PI.js";
import {
  ActiveItemService
} from "./chunk-YW557C2F.js";
import {
  AdminDataService
} from "./chunk-MDMOADGU.js";
import "./chunk-OTLVRLE4.js";
import "./chunk-KVBO52IO.js";
import "./chunk-JZT43TP2.js";
import "./chunk-WKU6NAJG.js";
import "./chunk-45KSUBOM.js";
import "./chunk-W5TIFF77.js";
import "./chunk-5LKTQZED.js";
import "./chunk-K7VAID6Z.js";
import "./chunk-DELJJCIJ.js";
import {
  BackofficeUsersService
} from "./chunk-MVEFWTB4.js";
import "./chunk-J7UIOKFA.js";
import {
  isSubsystemUser
} from "./chunk-J24VJC73.js";
import "./chunk-APPOM3BM.js";
import "./chunk-TCQX5TOL.js";
import "./chunk-T3FLJUD4.js";
import "./chunk-HRDPZXMX.js";
import "./chunk-USWNIZOI.js";
import "./chunk-N43NTTQN.js";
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
//# sourceMappingURL=chunk-P6LVWUBL.js.map
