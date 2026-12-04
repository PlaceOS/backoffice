import {
  UsersStateService
} from "./chunk-OMHYWK6C.js";
import "./chunk-6DNIJF5B.js";
import "./chunk-MMD2OFMZ.js";
import {
  ItemShellComponent
} from "./chunk-4GNT3X57.js";
import "./chunk-KKBOX5PK.js";
import "./chunk-S3ZM7BCB.js";
import "./chunk-5MOXY5KX.js";
import "./chunk-PKZ7QNWO.js";
import "./chunk-BTZKDZA5.js";
import "./chunk-2A5ISGMB.js";
import {
  extensionsForItem
} from "./chunk-6CZ7FTML.js";
import "./chunk-73NKLVIE.js";
import "./chunk-JGKXUD6C.js";
import "./chunk-SSOFUPX3.js";
import "./chunk-GB6SZWED.js";
import "./chunk-OFPKY26O.js";
import "./chunk-NRO2XDNU.js";
import "./chunk-TPDHL3PI.js";
import {
  ActiveItemService
} from "./chunk-3N6YG62A.js";
import {
  AdminDataService
} from "./chunk-25GSRDOH.js";
import "./chunk-M2FEYNX2.js";
import "./chunk-GRG47QQZ.js";
import "./chunk-D2LAFXTH.js";
import "./chunk-WKU6NAJG.js";
import "./chunk-45KSUBOM.js";
import "./chunk-W5TIFF77.js";
import "./chunk-NPXKKUAQ.js";
import "./chunk-K7VAID6Z.js";
import "./chunk-OESZE737.js";
import {
  BackofficeUsersService
} from "./chunk-2CZUYVUG.js";
import "./chunk-ZUAP4Y6Q.js";
import {
  isSubsystemUser
} from "./chunk-CU5HFOKI.js";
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
import "./chunk-L32UNL5T.js";
import "./chunk-FPML376G.js";
import "./chunk-7YP2WRT3.js";
import "./chunk-AY4XICOG.js";
import "./chunk-XTSGXPDQ.js";
import "./chunk-3NHYYNWQ.js";
import "./chunk-VVR274MA.js";
import "./chunk-AZBBS6AD.js";
import {
  i18n
} from "./chunk-GKCS3FCN.js";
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
//# sourceMappingURL=chunk-SNQ4HFXC.js.map
