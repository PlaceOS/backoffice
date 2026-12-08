import {
  DomainStateService
} from "./chunk-LS5FKCMG.js";
import "./chunk-5V4HQV7U.js";
import {
  SimpleTableComponent
} from "./chunk-WFDICN3M.js";
import "./chunk-BTZKDZA5.js";
import "./chunk-YOBTQSB5.js";
import "./chunk-VK2ICUOO.js";
import "./chunk-MDMOADGU.js";
import "./chunk-W7MHI7BI.js";
import "./chunk-2HJAZUDD.js";
import "./chunk-7JMJBIAY.js";
import "./chunk-T663CG3D.js";
import "./chunk-HDZTULXV.js";
import "./chunk-LPJP57CL.js";
import "./chunk-WKU6NAJG.js";
import "./chunk-45KSUBOM.js";
import "./chunk-Y2UOAXSI.js";
import "./chunk-3VENFHB7.js";
import "./chunk-NFYGG7JU.js";
import "./chunk-7UQESBNV.js";
import {
  ProgressBarComponent
} from "./chunk-RRL64MMP.js";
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
import "./chunk-L32UNL5T.js";
import "./chunk-FPML376G.js";
import "./chunk-UDLSWN6F.js";
import "./chunk-AY4XICOG.js";
import "./chunk-XTSGXPDQ.js";
import "./chunk-3NHYYNWQ.js";
import "./chunk-VVR274MA.js";
import {
  TranslatePipe
} from "./chunk-PZ5N3YI2.js";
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
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction2,
  ɵɵreference,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-T5QDWZ72.js";
import "./chunk-RQBZITXC.js";

// src/app/domains/domain-users.component.ts
var _c0 = (a0, a1) => ({ key: "name", name: a0, content: a1 });
var _c1 = (a0, a1) => ({ key: "role", name: a0, content: a1, size: "6rem" });
var _c2 = (a0, a1) => [a0, a1];
function DomainUsersComponent_ng_template_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "div", 6);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 7);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r1 = ctx.row;
    \u0275\u0275advance();
    \u0275\u0275property("title", row_r1.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r1.name, " ");
    \u0275\u0275advance();
    \u0275\u0275property("title", row_r1.email);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r1.email, " ");
  }
}
function DomainUsersComponent_ng_template_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r2 = ctx.row;
    \u0275\u0275advance();
    \u0275\u0275attribute("tag", row_r2.sys_admin || row_r2.support ? "info" : "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, row_r2.sys_admin ? "COMMON.USER_ADMIN" : row_r2.support ? "COMMON.USER_SUPPORT" : "COMMON.USER_BASIC"), " ");
  }
}
var DomainUsersComponent = class _DomainUsersComponent {
  _service = inject(DomainStateService);
  users = this._service.users;
  loading = this._service.loading;
  static \u0275fac = function DomainUsersComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DomainUsersComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DomainUsersComponent, selectors: [["domain-users"]], decls: 10, vars: 22, consts: [["name_template", ""], ["role_template", ""], [1, "flex", "h-full", "min-h-0", "w-full", "flex-col", "p-4"], ["mode", "indeterminate", 1, "w-full"], [1, "block", "min-h-0", "w-full", "flex-1", "text-sm", 3, "virtual_row_height", "data", "columns", "sortable", "empty_message"], [1, "flex", "min-w-0", "flex-col", "px-4", "py-2", "leading-snug"], [1, "truncate", "font-medium", 3, "title"], [1, "truncate", "text-xs", "opacity-60", 3, "title"], [1, "px-4", "py-3"]], template: function DomainUsersComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 2);
      \u0275\u0275element(1, "app-progress-bar", 3)(2, "simple-table", 4);
      \u0275\u0275pipe(3, "translate");
      \u0275\u0275pipe(4, "translate");
      \u0275\u0275pipe(5, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275template(6, DomainUsersComponent_ng_template_6_Template, 5, 4, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(8, DomainUsersComponent_ng_template_8_Template, 4, 4, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    }
    if (rf & 2) {
      const name_template_r3 = \u0275\u0275reference(7);
      const role_template_r4 = \u0275\u0275reference(9);
      \u0275\u0275advance();
      \u0275\u0275classProp("invisible", ctx.loading() !== true);
      \u0275\u0275advance();
      \u0275\u0275property("virtual_row_height", 64)("data", ctx.users)("columns", \u0275\u0275pureFunction2(19, _c2, \u0275\u0275pureFunction2(13, _c0, \u0275\u0275pipeBind1(3, 7, "DOMAINS.FIELD_USER"), name_template_r3), \u0275\u0275pureFunction2(16, _c1, \u0275\u0275pipeBind1(4, 9, "DOMAINS.FIELD_ROLE"), role_template_r4)))("sortable", true)("empty_message", \u0275\u0275pipeBind1(5, 11, "DOMAINS.USER_LIST_EMPTY"));
    }
  }, dependencies: [ProgressBarComponent, SimpleTableComponent, TranslatePipe], styles: ["\n[_nghost-%COMP%] {\n  height: 100%;\n  width: 100%;\n}\n/*# sourceMappingURL=domain-users.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DomainUsersComponent, [{
    type: Component,
    args: [{ selector: "domain-users", template: `
        <div class="flex h-full min-h-0 w-full flex-col p-4">
            <app-progress-bar
                mode="indeterminate"
                class="w-full"
                [class.invisible]="loading() !== true"
            />
            <simple-table
                class="block min-h-0 w-full flex-1 text-sm"
                [virtual_row_height]="64"
                [data]="users"
                [columns]="[
                    {
                        key: 'name',
                        name: 'DOMAINS.FIELD_USER' | translate,
                        content: name_template,
                    },
                    {
                        key: 'role',
                        name: 'DOMAINS.FIELD_ROLE' | translate,
                        content: role_template,
                        size: '6rem',
                    },
                ]"
                [sortable]="true"
                [empty_message]="'DOMAINS.USER_LIST_EMPTY' | translate"
            />
        </div>
        <ng-template #name_template let-row="row">
            <div class="flex min-w-0 flex-col px-4 py-2 leading-snug">
                <div class="truncate font-medium" [title]="row.name">
                    {{ row.name }}
                </div>
                <div class="truncate text-xs opacity-60" [title]="row.email">
                    {{ row.email }}
                </div>
            </div>
        </ng-template>
        <ng-template #role_template let-row="row">
            <!-- Admin and support roles are tinted to stand out -->
            <div class="px-4 py-3">
                <span [attr.tag]="row.sys_admin || row.support ? 'info' : ''">
                    {{
                        (row.sys_admin
                            ? 'COMMON.USER_ADMIN'
                            : row.support
                              ? 'COMMON.USER_SUPPORT'
                              : 'COMMON.USER_BASIC'
                        ) | translate
                    }}
                </span>
            </div>
        </ng-template>
    `, imports: [ProgressBarComponent, SimpleTableComponent, TranslatePipe], styles: ["/* angular:styles/component:css;6b3bad7fe95d5122;/home/runner/work/backoffice/backoffice/src/app/domains/domain-users.component.ts */\n:host {\n  height: 100%;\n  width: 100%;\n}\n/*# sourceMappingURL=domain-users.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DomainUsersComponent, { className: "DomainUsersComponent", filePath: "src/app/domains/domain-users.component.ts", lineNumber: 74 });
})();
export {
  DomainUsersComponent
};
//# debugId=082c6166-7796-5fa4-ad00-a6e2b2fce812
//# sourceMappingURL=chunk-JMZBDOZ5.js.map
