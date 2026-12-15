import {
  SystemStateService
} from "./chunk-4DKESG2A.js";
import {
  BindingDirective
} from "./chunk-BZ7KXHB6.js";
import "./chunk-4DPWEEXT.js";
import "./chunk-HECKRJ5Z.js";
import "./chunk-NRO2XDNU.js";
import {
  DateFromPipe
} from "./chunk-WIPCOUVN.js";
import "./chunk-S2SB26WJ.js";
import "./chunk-A5KVTJIK.js";
import {
  SimpleTableComponent
} from "./chunk-3DVJVAYC.js";
import "./chunk-YEE5WZYT.js";
import "./chunk-TPDHL3PI.js";
import "./chunk-JGLRBVEL.js";
import "./chunk-T4UC4IGR.js";
import "./chunk-I7FF7CU7.js";
import "./chunk-YMSLEYPF.js";
import "./chunk-RTHU4XEB.js";
import "./chunk-GWY5SFIC.js";
import "./chunk-WKU6NAJG.js";
import "./chunk-MJKMSE2U.js";
import "./chunk-LNZW7QPO.js";
import {
  copyText
} from "./chunk-EBMIEMLI.js";
import {
  ProgressBarComponent
} from "./chunk-4CE4BPPS.js";
import "./chunk-MNUUZ7A5.js";
import "./chunk-7JKRY253.js";
import "./chunk-3FV4IYV2.js";
import "./chunk-7IWEKDQ7.js";
import "./chunk-2ULLNPDE.js";
import {
  RouterLink,
  RouterModule
} from "./chunk-3LEOF4YV.js";
import "./chunk-XCGD35EN.js";
import "./chunk-CCRTAEU6.js";
import "./chunk-WXEPIGRB.js";
import "./chunk-ZQCGAG5H.js";
import "./chunk-KKZJTZNE.js";
import "./chunk-GHADS22E.js";
import "./chunk-OTF7M54K.js";
import {
  FormFieldComponent
} from "./chunk-725DFMI6.js";
import "./chunk-L2Q22MKN.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-ZLNYX3MW.js";
import "./chunk-SPYPJVZM.js";
import {
  TranslatePipe
} from "./chunk-LOVYFBPX.js";
import {
  i18n
} from "./chunk-NH77SELP.js";
import "./chunk-6SNQLZ3Q.js";
import "./chunk-AWXRCAV3.js";
import {
  unique
} from "./chunk-RLM3T7XG.js";
import {
  IconComponent
} from "./chunk-C53DEHYR.js";
import "./chunk-DJYN7XWB.js";
import {
  TooltipDirective
} from "./chunk-TELGIODZ.js";
import "./chunk-4IYQH6AG.js";
import "./chunk-644V7FIB.js";
import "./chunk-RICEPD7D.js";
import {
  Component,
  Input,
  Output,
  computed,
  inject,
  model,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction6,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-SS35FG4L.js";
import "./chunk-RQBZITXC.js";

// src/app/systems/system-triggers.component.ts
var _c0 = (a0, a1) => ({ key: "status", name: a0, hide_name: true, size: "8.5rem", content: a1 });
var _c1 = (a0, a1) => ({ key: "name", name: a0, content: a1 });
var _c2 = (a0, a1) => ({ key: "count", priority: 2, align: "end", name: a0, content: a1 });
var _c3 = (a0, a1) => ({ key: "errors", priority: 1, align: "end", name: a0, content: a1 });
var _c4 = (a0, a1) => ({ key: "added", priority: 3, name: a0, content: a1 });
var _c5 = (a0, a1) => ({ key: "actions", priority: 0, sticky: "end", name: a0, hide_name: true, content: a1, size: "8.75rem", sortable: false });
var _c6 = (a0, a1, a2, a3, a4, a5) => [a0, a1, a2, a3, a4, a5];
var _c7 = (a0) => ["/triggers", a0];
function SystemTriggersComponent_ng_template_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "i", 16);
    \u0275\u0275twoWayListener("modelChange", function SystemTriggersComponent_ng_template_22_Template_i_modelChange_0_listener($event) {
      const row_r3 = \u0275\u0275restoreView(_r2).row;
      const ctx_r3 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r3.trigger_state[row_r3.id], $event) || (ctx_r3.trigger_state[row_r3.id] = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("modelChange", function SystemTriggersComponent_ng_template_22_Template_i_modelChange_0_listener() {
      const row_r3 = \u0275\u0275restoreView(_r2).row;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.updateComparisons(row_r3.id));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(1, "span", 17);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r3 = ctx.row;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("sys", ctx_r3.item.id)("bind", row_r3.id);
    \u0275\u0275twoWayProperty("model", ctx_r3.trigger_state[row_r3.id]);
    \u0275\u0275advance();
    \u0275\u0275attribute("status-pill", ctx_r3.trigger_state[row_r3.id]?.triggered ? "success" : "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 5, ctx_r3.trigger_state[row_r3.id]?.triggered ? "SYSTEMS.TRIGGER_TRIGGERED" : "SYSTEMS.TRIGGER_NOT_TRIGGERED"), " ");
  }
}
function SystemTriggersComponent_ng_template_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18)(1, "a", 19);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 20);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r5 = ctx.row;
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(3, _c7, row_r5.trigger_id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r5.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", row_r5.trigger_id, " ");
  }
}
function SystemTriggersComponent_ng_template_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r6 = ctx.row;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.trigger_state[row_r6.id]?.trigger_count, " ");
  }
}
function SystemTriggersComponent_ng_template_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r7 = ctx.row;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.trigger_state[row_r7.id]?.action_errors + ctx_r3.trigger_state[row_r7.id]?.comparison_errors || "0", " ");
  }
}
function SystemTriggersComponent_ng_template_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "dateFrom");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r8 = ctx.row;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, +row_r8.created_at * 1e3), " ");
  }
}
function SystemTriggersComponent_ng_template_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 22)(1, "button", 23);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275listener("click", function SystemTriggersComponent_ng_template_32_Template_button_click_1_listener() {
      const row_r10 = \u0275\u0275restoreView(_r9).row;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.copyWebhookURL(row_r10));
    });
    \u0275\u0275elementStart(4, "icon");
    \u0275\u0275text(5, "link");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 23);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275listener("click", function SystemTriggersComponent_ng_template_32_Template_button_click_6_listener() {
      const row_r10 = \u0275\u0275restoreView(_r9).row;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.editTrigger(row_r10));
    });
    \u0275\u0275elementStart(9, "icon");
    \u0275\u0275text(10, "edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "button", 24);
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275pipe(13, "translate");
    \u0275\u0275listener("click", function SystemTriggersComponent_ng_template_32_Template_button_click_11_listener() {
      const row_r10 = \u0275\u0275restoreView(_r9).row;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.deleteTrigger(row_r10));
    });
    \u0275\u0275elementStart(14, "icon");
    \u0275\u0275text(15, "delete");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const row_r10 = ctx.row;
    \u0275\u0275advance();
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(2, 6, "SYSTEMS.COPY_WEBHOOK"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(3, 8, "SYSTEMS.COPY_WEBHOOK") + ": " + row_r10.name);
    \u0275\u0275advance(5);
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(7, 10, "SYSTEMS.TRIGGER_EDIT"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(8, 12, "SYSTEMS.TRIGGER_EDIT") + ": " + row_r10.name);
    \u0275\u0275advance(5);
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(12, 14, "SYSTEMS.TRIGGER_REMOVE"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(13, 16, "SYSTEMS.TRIGGER_REMOVE") + ": " + row_r10.name);
  }
}
var SystemTriggersComponent = class _SystemTriggersComponent {
  _service = inject(SystemStateService);
  filter = model(
    "",
    ...ngDevMode ? [{ debugName: "filter" }] : (
      /* istanbul ignore next */
      []
    )
  );
  loading = this._service.loading;
  service_triggers = this._service.triggers;
  trigger_state = {};
  comparisons = {};
  triggers = computed(
    () => {
      const filter = this.filter().toLowerCase();
      const list = unique([...this.service_triggers()], "id");
      return filter ? list.filter((t) => (t.name || "").toLowerCase().includes(filter)) : list;
    },
    ...ngDevMode ? [{ debugName: "triggers" }] : (
      /* istanbul ignore next */
      []
    )
  );
  copyWebhookURL = (t) => {
    void copyText(`${location.origin}/api/engine/v2/webhook/${t.id}/notify?secret=${t.webhook_secret}`, i18n("SYSTEMS.COPIED_WEBHOOK"));
  };
  // The service reloads the trigger list after each change
  editTrigger = (t) => this._service.editTrigger(t);
  deleteTrigger = (t) => this._service.removeTrigger(t);
  selectTrigger = () => this._service.selectTrigger();
  get item() {
    return this._service.active_item;
  }
  updateComparisons(id) {
    this.comparisons[id] = "";
    if (this.trigger_state[id]) {
      for (const key in this.trigger_state[id].conditions) {
        if (Object.prototype.hasOwnProperty.call(this.trigger_state[id].conditions, key)) {
          if (this.comparisons[id]) {
            this.comparisons[id] += "\n";
          }
          this.comparisons[id] += `${key}: ${this.trigger_state[id].conditions[key]}`;
        }
      }
    }
  }
  static \u0275fac = function SystemTriggersComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SystemTriggersComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SystemTriggersComponent, selectors: [["system-triggers"]], inputs: { filter: [1, "filter"] }, outputs: { filter: "filterChange" }, decls: 34, vars: 54, consts: [["status_template", ""], ["name_template", ""], ["count_template", ""], ["errors_template", ""], ["added_template", ""], ["actions_template", ""], [1, "flex", "h-full", "flex-col"], [1, "flex", "items-center", "space-x-2", "p-4"], [1, "h-12", "flex-1"], ["prefix", "", 1, "prefix"], [1, "relative", "-left-0.5", "text-2xl"], [1, "rounded-none", 3, "ngModelChange", "ngModel", "placeholder"], ["btn", "", "ripple", "", 1, "w-32", 3, "click"], [1, "h-1/2", "max-w-full", "flex-1", "overflow-auto", "px-4"], ["mode", "indeterminate", 1, "w-full"], [1, "block", "text-sm", 3, "data", "columns", "empty_message"], ["hidden", "", "binding", "", "mod", "_TRIGGER__1", 3, "modelChange", "sys", "bind", "model"], [1, "ml-4"], [1, "flex", "max-w-full", "flex-col", "items-start", "overflow-hidden", "px-4", "py-2", "leading-snug"], [1, "max-w-full", "font-medium", "wrap-anywhere", "underline", 3, "routerLink"], [1, "max-w-full", "font-mono", "text-xs", "wrap-anywhere", "opacity-75"], [1, "px-4", "py-3"], [1, "flex", "items-center", "gap-1", "px-2", "py-1"], ["icon", "", "default", "", "ripple", "", 3, "click", "appTooltip"], ["icon", "", "default", "", "error", "", "ripple", "", 3, "click", "appTooltip"]], template: function SystemTriggersComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 6)(1, "section", 7)(2, "app-form-field", 8)(3, "div", 9)(4, "icon", 10);
      \u0275\u0275text(5, " search ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(6, "input", 11);
      \u0275\u0275pipe(7, "translate");
      \u0275\u0275pipe(8, "translate");
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function SystemTriggersComponent_Template_input_ngModelChange_6_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.filter, $event) || (ctx.filter = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "button", 12);
      \u0275\u0275listener("click", function SystemTriggersComponent_Template_button_click_9_listener() {
        return ctx.selectTrigger();
      });
      \u0275\u0275text(10);
      \u0275\u0275pipe(11, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(12, "section", 13);
      \u0275\u0275element(13, "app-progress-bar", 14)(14, "simple-table", 15);
      \u0275\u0275pipe(15, "translate");
      \u0275\u0275pipe(16, "translate");
      \u0275\u0275pipe(17, "translate");
      \u0275\u0275pipe(18, "translate");
      \u0275\u0275pipe(19, "translate");
      \u0275\u0275pipe(20, "translate");
      \u0275\u0275pipe(21, "translate");
      \u0275\u0275template(22, SystemTriggersComponent_ng_template_22_Template, 4, 7, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(24, SystemTriggersComponent_ng_template_24_Template, 5, 5, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(26, SystemTriggersComponent_ng_template_26_Template, 2, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(28, SystemTriggersComponent_ng_template_28_Template, 2, 1, "ng-template", null, 3, \u0275\u0275templateRefExtractor)(30, SystemTriggersComponent_ng_template_30_Template, 3, 3, "ng-template", null, 4, \u0275\u0275templateRefExtractor)(32, SystemTriggersComponent_ng_template_32_Template, 16, 18, "ng-template", null, 5, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      const status_template_r11 = \u0275\u0275reference(23);
      const name_template_r12 = \u0275\u0275reference(25);
      const count_template_r13 = \u0275\u0275reference(27);
      const errors_template_r14 = \u0275\u0275reference(29);
      const added_template_r15 = \u0275\u0275reference(31);
      const actions_template_r16 = \u0275\u0275reference(33);
      \u0275\u0275advance(6);
      \u0275\u0275twoWayProperty("ngModel", ctx.filter);
      \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(7, 9, "SYSTEMS.TRIGGER_SEARCH"));
      \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(8, 11, "SYSTEMS.TRIGGER_SEARCH"));
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 13, "SYSTEMS.TRIGGER_ADD"), " ");
      \u0275\u0275advance(3);
      \u0275\u0275classProp("invisible", !ctx.loading().triggers);
      \u0275\u0275advance();
      \u0275\u0275property("data", ctx.triggers())("columns", \u0275\u0275pureFunction6(47, _c6, \u0275\u0275pureFunction2(29, _c0, \u0275\u0275pipeBind1(15, 15, "SYSTEMS.MODULE_FIELD_STATE"), status_template_r11), \u0275\u0275pureFunction2(32, _c1, \u0275\u0275pipeBind1(16, 17, "SYSTEMS.TRIGGER_FIELD_NAME"), name_template_r12), \u0275\u0275pureFunction2(35, _c2, \u0275\u0275pipeBind1(17, 19, "SYSTEMS.TRIGGER_FIELD_COUNT"), count_template_r13), \u0275\u0275pureFunction2(38, _c3, \u0275\u0275pipeBind1(18, 21, "SYSTEMS.TRIGGER_FIELD_ERRORS"), errors_template_r14), \u0275\u0275pureFunction2(41, _c4, \u0275\u0275pipeBind1(19, 23, "SYSTEMS.TRIGGER_FIELD_ADDED"), added_template_r15), \u0275\u0275pureFunction2(44, _c5, \u0275\u0275pipeBind1(20, 25, "COMMON.ACTIONS"), actions_template_r16)))("empty_message", \u0275\u0275pipeBind1(21, 27, "SYSTEMS.TRIGGERS_EMPTY"));
    }
  }, dependencies: [
    ProgressBarComponent,
    TooltipDirective,
    FormFieldComponent,
    IconComponent,
    FormsModule,
    DefaultValueAccessor,
    NgControlStatus,
    NgModel,
    SimpleTableComponent,
    RouterModule,
    RouterLink,
    BindingDirective,
    TranslatePipe,
    DateFromPipe
  ], styles: ["\n[_nghost-%COMP%] {\n  height: 100%;\n  width: 100%;\n}\n[flex][_ngcontent-%COMP%] {\n  min-width: 8rem;\n}\n[role=table][_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  width: 100%;\n  min-width: 36rem;\n}\n/*# sourceMappingURL=system-triggers.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SystemTriggersComponent, [{
    type: Component,
    args: [{ selector: "system-triggers", template: `
        <div class="flex h-full flex-col">
            <section class="flex items-center space-x-2 p-4">
                <app-form-field class="h-12 flex-1">
                    <div class="prefix" prefix>
                        <icon class="relative -left-0.5 text-2xl">
                            search
                        </icon>
                    </div>
                    <input
                        [(ngModel)]="filter"
                        [attr.aria-label]="'SYSTEMS.TRIGGER_SEARCH' | translate"
                        [placeholder]="'SYSTEMS.TRIGGER_SEARCH' | translate"
                        class="rounded-none"
                    />
                </app-form-field>
                <button btn ripple class="w-32" (click)="selectTrigger()">
                    {{ 'SYSTEMS.TRIGGER_ADD' | translate }}
                </button>
            </section>
            <section class="h-1/2 max-w-full flex-1 overflow-auto px-4">
                <app-progress-bar
                    mode="indeterminate"
                    class="w-full"
                    [class.invisible]="!loading().triggers"
                />
                <simple-table
                    class="block text-sm"
                    [data]="triggers()"
                    [columns]="[
                        {
                            key: 'status',
                            name: 'SYSTEMS.MODULE_FIELD_STATE' | translate,
                            hide_name: true,
                            size: '8.5rem',
                            content: status_template,
                        },
                        {
                            key: 'name',
                            name: 'SYSTEMS.TRIGGER_FIELD_NAME' | translate,
                            content: name_template,
                        },
                        {
                            key: 'count',
                            priority: 2,
                            align: 'end',
                            name: 'SYSTEMS.TRIGGER_FIELD_COUNT' | translate,
                            content: count_template,
                        },
                        {
                            key: 'errors',
                            priority: 1,
                            align: 'end',
                            name: 'SYSTEMS.TRIGGER_FIELD_ERRORS' | translate,
                            content: errors_template,
                        },
                        {
                            key: 'added',
                            priority: 3,
                            name: 'SYSTEMS.TRIGGER_FIELD_ADDED' | translate,
                            content: added_template,
                        },
                        {
                            key: 'actions',
                            priority: 0,
                            sticky: 'end',
                            name: 'COMMON.ACTIONS' | translate,
                            hide_name: true,
                            content: actions_template,
                            size: '8.75rem',
                            sortable: false,
                        },
                    ]"
                    [empty_message]="'SYSTEMS.TRIGGERS_EMPTY' | translate"
                />
                <ng-template #status_template let-row="row">
                    <i
                        hidden
                        binding
                        [sys]="item.id"
                        mod="_TRIGGER__1"
                        [bind]="row.id"
                        [(model)]="trigger_state[row.id]"
                        (modelChange)="updateComparisons(row.id)"
                    ></i>
                    <!-- Colour alone does not show the state, so name it -->
                    <span
                        class="ml-4"
                        [attr.status-pill]="
                            trigger_state[row.id]?.triggered ? 'success' : ''
                        "
                    >
                        {{
                            (trigger_state[row.id]?.triggered
                                ? 'SYSTEMS.TRIGGER_TRIGGERED'
                                : 'SYSTEMS.TRIGGER_NOT_TRIGGERED'
                            ) | translate
                        }}
                    </span>
                </ng-template>
                <ng-template #name_template let-row="row">
                    <div
                        class="flex max-w-full flex-col items-start overflow-hidden px-4 py-2 leading-snug"
                    >
                        <a
                            class="max-w-full font-medium wrap-anywhere underline"
                            [routerLink]="['/triggers', row.trigger_id]"
                        >
                            {{ row.name }}
                        </a>
                        <div
                            class="max-w-full font-mono text-xs wrap-anywhere opacity-75"
                        >
                            {{ row.trigger_id }}
                        </div>
                    </div>
                </ng-template>
                <ng-template #count_template let-row="row">
                    <div class="px-4 py-3">
                        {{ trigger_state[row.id]?.trigger_count }}
                    </div>
                </ng-template>
                <ng-template #errors_template let-row="row">
                    <div class="px-4 py-3">
                        {{
                            trigger_state[row.id]?.action_errors +
                                trigger_state[row.id]?.comparison_errors || '0'
                        }}
                    </div>
                </ng-template>
                <ng-template #added_template let-row="row">
                    <div class="px-4 py-3">
                        {{ +row.created_at * 1000 | dateFrom }}
                    </div>
                </ng-template>
                <ng-template #actions_template let-row="row">
                    <div class="flex items-center gap-1 px-2 py-1">
                        <button
                            icon
                            default
                            ripple
                            [appTooltip]="'SYSTEMS.COPY_WEBHOOK' | translate"
                            [attr.aria-label]="
                                ('SYSTEMS.COPY_WEBHOOK' | translate) +
                                ': ' +
                                row.name
                            "
                            (click)="copyWebhookURL(row)"
                        >
                            <icon>link</icon>
                        </button>
                        <button
                            icon
                            default
                            ripple
                            [appTooltip]="'SYSTEMS.TRIGGER_EDIT' | translate"
                            [attr.aria-label]="
                                ('SYSTEMS.TRIGGER_EDIT' | translate) +
                                ': ' +
                                row.name
                            "
                            (click)="editTrigger(row)"
                        >
                            <icon>edit</icon>
                        </button>
                        <button
                            icon
                            default
                            error
                            ripple
                            [appTooltip]="'SYSTEMS.TRIGGER_REMOVE' | translate"
                            [attr.aria-label]="
                                ('SYSTEMS.TRIGGER_REMOVE' | translate) +
                                ': ' +
                                row.name
                            "
                            (click)="deleteTrigger(row)"
                        >
                            <icon>delete</icon>
                        </button>
                    </div>
                </ng-template>
            </section>
        </div>
    `, imports: [
      ProgressBarComponent,
      TooltipDirective,
      FormFieldComponent,
      IconComponent,
      TranslatePipe,
      DateFromPipe,
      FormsModule,
      SimpleTableComponent,
      RouterModule,
      BindingDirective
    ], styles: ["/* angular:styles/component:css;306c95b5d8b8f408;/home/runner/work/backoffice/backoffice/src/app/systems/system-triggers.component.ts */\n:host {\n  height: 100%;\n  width: 100%;\n}\n[flex] {\n  min-width: 8rem;\n}\n[role=table] > div {\n  width: 100%;\n  min-width: 36rem;\n}\n/*# sourceMappingURL=system-triggers.component.css.map */\n"] }]
  }], null, { filter: [{ type: Input, args: [{ isSignal: true, alias: "filter", required: false }] }, { type: Output, args: ["filterChange"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SystemTriggersComponent, { className: "SystemTriggersComponent", filePath: "src/app/systems/system-triggers.component.ts", lineNumber: 244 });
})();
export {
  SystemTriggersComponent
};
//# debugId=944594c5-760c-54d4-8a09-06a00e35ded2
//# sourceMappingURL=chunk-433F44PV.js.map
