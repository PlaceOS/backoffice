import {
  openedTabs
} from "./chunk-MMD2OFMZ.js";
import {
  ViewResponseModalComponent
} from "./chunk-RZ4IF453.js";
import {
  DateFromPipe
} from "./chunk-EJHOXLKZ.js";
import {
  reportLoadError
} from "./chunk-7WIPG6L4.js";
import {
  ActiveItemService
} from "./chunk-UZI3HOQL.js";
import {
  openConfirmModal
} from "./chunk-WIHPRHYB.js";
import {
  SpinnerComponent
} from "./chunk-S4NRG6RF.js";
import {
  clearSupportModuleCache
} from "./chunk-674OWQVH.js";
import {
  collectPages
} from "./chunk-7N2XFDVP.js";
import {
  describeError,
  httpError
} from "./chunk-TCQX5TOL.js";
import {
  notifyError,
  notifyInfo,
  notifySuccess
} from "./chunk-PFBYCF3F.js";
import {
  CheckboxControlValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-XTSGXPDQ.js";
import {
  DialogCloseDirective,
  DialogTitleDirective
} from "./chunk-3NHYYNWQ.js";
import {
  Dialog,
  DialogRef
} from "./chunk-VVR274MA.js";
import {
  TranslatePipe
} from "./chunk-CNGRJMBM.js";
import {
  i18n
} from "./chunk-BLBVFKTN.js";
import {
  drivers_exports,
  modules_exports
} from "./chunk-SGELKTWT.js";
import {
  orThrow,
  orThrowPage
} from "./chunk-WBNSBJJ6.js";
import {
  IconComponent
} from "./chunk-QIIGN5M4.js";
import {
  TooltipDirective
} from "./chunk-YKSJMJQR.js";
import {
  SlicePipe
} from "./chunk-A5R57BAV.js";
import {
  Component,
  Service,
  computed,
  inject,
  resource,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵdefineService,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵpipeBind3,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-T5QDWZ72.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// src/app/drivers/driver-update-list-modal.component.ts
var _c0 = (a0) => ({ count: a0 });
var _forTrack0 = ($index, $item) => $item.id;
function DriverUpdateListModalComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "code", 3);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "DRIVERS.UPDATE_COUNT", \u0275\u0275pureFunction1(4, _c0, ctx_r0.drivers_with_updates().total || 0)), " ");
  }
}
function DriverUpdateListModalComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 4);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275elementStart(2, "icon");
    \u0275\u0275text(3, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 1, "COMMON.CLOSE"));
  }
}
function DriverUpdateListModalComponent_Conditional_7_Conditional_18_Conditional_0_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "input", 12);
    \u0275\u0275controlCreate();
    \u0275\u0275listener("ngModelChange", function DriverUpdateListModalComponent_Conditional_7_Conditional_18_Conditional_0_For_1_Template_input_ngModelChange_2_listener($event) {
      const driver_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.toggleDriver(driver_r5.id, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td")(6, "code", 13);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "slice");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "td")(10, "code", 13);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "slice");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 14);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "dateFrom");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const driver_r5 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r0.selected_drivers().includes(driver_r5.id));
    \u0275\u0275attribute("aria-label", driver_r5.name);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(driver_r5.name);
    \u0275\u0275advance(2);
    \u0275\u0275property("appTooltip", driver_r5.commit);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind3(8, 8, driver_r5.commit, 0, 9));
    \u0275\u0275advance(3);
    \u0275\u0275property("appTooltip", driver_r5.update_info.commit);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind3(12, 12, driver_r5.update_info.commit, 0, 9));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(15, 16, ctx_r0.updateTime(driver_r5.update_info.date)), " ");
  }
}
function DriverUpdateListModalComponent_Conditional_7_Conditional_18_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DriverUpdateListModalComponent_Conditional_7_Conditional_18_Conditional_0_For_1_Template, 16, 18, "tr", null, _forTrack0);
  }
  if (rf & 2) {
    const drivers_r6 = \u0275\u0275nextContext();
    \u0275\u0275repeater(drivers_r6.data);
  }
}
function DriverUpdateListModalComponent_Conditional_7_Conditional_18_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 15);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "DRIVERS.NO_UPDATES"), " ");
  }
}
function DriverUpdateListModalComponent_Conditional_7_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, DriverUpdateListModalComponent_Conditional_7_Conditional_18_Conditional_0_Template, 2, 0)(1, DriverUpdateListModalComponent_Conditional_7_Conditional_18_Conditional_1_Template, 4, 3, "tr");
  }
  if (rf & 2) {
    \u0275\u0275conditional(ctx.total > 0 ? 0 : 1);
  }
}
function DriverUpdateListModalComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "main", 5)(1, "table", 8)(2, "thead", 9)(3, "tr", 10)(4, "th")(5, "input", 11, 0);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275listener("change", function DriverUpdateListModalComponent_Conditional_7_Template_input_change_5_listener() {
      \u0275\u0275restoreView(_r2);
      const all_box_r3 = \u0275\u0275reference(6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggleAll(all_box_r3.checked));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th");
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "tbody");
    \u0275\u0275conditionalCreate(18, DriverUpdateListModalComponent_Conditional_7_Conditional_18_Template, 2, 1);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_8_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("checked", ctx_r0.all_selected())("indeterminate", ctx_r0.some_selected());
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(7, 7, "COMMON.SELECT_ALL_ROWS"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 9, "COMMON.FIELD_NAME"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 11, "COMMON.VERSION_CURRENT"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 13, "COMMON.VERSION_LATEST"));
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_8_0 = ctx_r0.drivers_with_updates()) ? 18 : -1, tmp_8_0);
  }
}
function DriverUpdateListModalComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275element(1, "app-spinner", 16);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("diameter", 32);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.loading());
  }
}
function DriverUpdateListModalComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "footer", 7)(1, "button", 17);
    \u0275\u0275listener("click", function DriverUpdateListModalComponent_Conditional_9_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.updateDrivers());
    });
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.selected_drivers().length <= 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(3, 3, "DRIVERS.UPDATE_SELECTED"), " (", ctx_r0.selected_drivers().length, ") ");
  }
}
var DriverUpdateListModalComponent = class _DriverUpdateListModalComponent {
  _dialog_ref = inject(DialogRef);
  loading = signal(
    i18n("DRIVERS.LOADING"),
    ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _change = signal(
    0,
    ...ngDevMode ? [{ debugName: "_change" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _drivers_with_updates = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_drivers_with_updates" } : (
    /* istanbul ignore next */
    {}
  )), {
    params: () => this._change(),
    loader: async ({ abortSignal }) => {
      this.loading.set(i18n("DRIVERS.LOADING"));
      const empty = { data: [], total: 0 };
      const response = await drivers_exports.query({ update_available: true, limit: 1e3 }, { signal: abortSignal }).then(orThrowPage).catch(reportLoadError(empty));
      if (abortSignal.aborted)
        return empty;
      const data = response.data.filter((_) => _.commit !== _.update_info?.commit).sort((a, b) => a.name.localeCompare(b.name));
      this.selected_drivers.set([]);
      this.loading.set("");
      return __spreadProps(__spreadValues({}, response), { data, total: data.length });
    }
  }));
  drivers_with_updates = computed(
    () => this._drivers_with_updates.value() || { data: [], total: 0 },
    ...ngDevMode ? [{ debugName: "drivers_with_updates" }] : (
      /* istanbul ignore next */
      []
    )
  );
  selected_drivers = signal(
    [],
    ...ngDevMode ? [{ debugName: "selected_drivers" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** The API gives the commit date as text */
  updateTime = (date) => date ? Date.parse(date) : 0;
  all_selected = computed(
    () => this.selected_drivers().length === this.drivers_with_updates().total,
    ...ngDevMode ? [{ debugName: "all_selected" }] : (
      /* istanbul ignore next */
      []
    )
  );
  some_selected = computed(
    () => this.selected_drivers().length > 0 && !this.all_selected(),
    ...ngDevMode ? [{ debugName: "some_selected" }] : (
      /* istanbul ignore next */
      []
    )
  );
  toggleDriver(id, state) {
    const selected = this.selected_drivers().filter((_) => _ !== id);
    if (state)
      selected.push(id);
    this.selected_drivers.set(selected);
  }
  toggleAll(state) {
    if (!state) {
      this.selected_drivers.set([]);
      return;
    }
    this.selected_drivers.set(this.drivers_with_updates().data.map((_) => _.id));
  }
  async updateDrivers() {
    this.loading.set(i18n("DRIVERS.UPDATING"));
    this._dialog_ref.disableClose = true;
    const drivers = this.drivers_with_updates();
    const selected = drivers.data.filter((_) => this.selected_drivers().includes(_.id));
    const results = await Promise.allSettled(selected.map((driver) => driver.commit !== driver.update_info.commit ? drivers_exports.update({
      id: driver.id,
      body: __spreadProps(__spreadValues({}, driver), {
        commit: driver.update_info.commit
      })
    }).then(orThrow) : Promise.resolve()));
    this.loading.set("");
    this._dialog_ref.disableClose = false;
    const failed = results.filter((result) => result.status === "rejected");
    if (failed.length) {
      notifyError(`Failed to update ${failed.length} of ${selected.length} drivers. Error: ${describeError(failed[0].reason)}`);
      this._change.set(Date.now());
      return;
    }
    notifySuccess(`Successfully updated ${selected.length} drivers`);
    if (this.all_selected())
      this._dialog_ref.close();
    else
      this._change.set(Date.now());
  }
  static \u0275fac = function DriverUpdateListModalComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DriverUpdateListModalComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DriverUpdateListModalComponent, selectors: [["driver-update-list-modal"]], decls: 10, vars: 7, consts: [["all_box", ""], [1, "border-base-100", "bg-base-200", "z-10", "mx-auto", "my-2", "flex", "w-[calc(100%-1rem)]", "justify-between", "rounded-sm", "border", "px-4", "py-2"], ["appDialogTitle", "", 1, "flex", "items-center", "space-x-4", "text-xl", "font-medium"], [1, "mono", "bg-base-300", "rounded-sm", "px-2", "py-1", "text-xs"], ["icon", "", "ripple", "", "appDialogClose", ""], [1, "max-h-[65vh]", "w-[80vw]", "max-w-3xl", "overflow-y-auto"], [1, "flex", "h-48", "w-[20rem]", "flex-col", "items-center", "justify-center", "space-y-2"], [1, "border-base-100", "bg-base-200", "z-10", "mx-auto", "my-2", "flex", "w-[calc(100%-1rem)]", "justify-end", "space-x-2", "rounded-sm", "border", "p-2"], [1, "mx-2", "w-[calc(100%-1rem)]", "rounded-sm"], [1, "sticky", "top-0", "z-10", "text-left"], [1, "bg-base-300!"], ["type", "checkbox", 3, "change", "checked", "indeterminate"], ["type", "checkbox", 3, "ngModelChange", "ngModel"], [3, "appTooltip"], [1, "text-xs", "opacity-60"], ["colspan", "4", 1, "opacity-30"], [3, "diameter"], ["btn", "", "ripple", "", 3, "click", "disabled"]], template: function DriverUpdateListModalComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "header", 1)(1, "h2", 2)(2, "div");
      \u0275\u0275text(3);
      \u0275\u0275pipe(4, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(5, DriverUpdateListModalComponent_Conditional_5_Template, 3, 6, "code", 3);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(6, DriverUpdateListModalComponent_Conditional_6_Template, 4, 3, "button", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(7, DriverUpdateListModalComponent_Conditional_7_Template, 19, 15, "main", 5)(8, DriverUpdateListModalComponent_Conditional_8_Template, 4, 2, "div", 6);
      \u0275\u0275conditionalCreate(9, DriverUpdateListModalComponent_Conditional_9_Template, 4, 5, "footer", 7);
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 5, "DRIVERS.UPDATE"));
      \u0275\u0275advance(2);
      \u0275\u0275conditional(!ctx.loading() ? 5 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(!ctx.loading() ? 6 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.drivers_with_updates() && !ctx.loading() ? 7 : 8);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(!ctx.loading() ? 9 : -1);
    }
  }, dependencies: [
    DialogCloseDirective,
    SpinnerComponent,
    TooltipDirective,
    DialogTitleDirective,
    IconComponent,
    FormsModule,
    CheckboxControlValueAccessor,
    NgControlStatus,
    NgModel,
    TranslatePipe,
    DateFromPipe,
    SlicePipe
  ], styles: ["\nth[_ngcontent-%COMP%] {\n  padding: 0.25rem 0.5rem;\n}\n/*# sourceMappingURL=driver-update-list-modal.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DriverUpdateListModalComponent, [{
    type: Component,
    args: [{ selector: "driver-update-list-modal", template: `
        <header
            class="border-base-100 bg-base-200 z-10 mx-auto my-2 flex w-[calc(100%-1rem)] justify-between rounded-sm border px-4 py-2"
        >
            <h2
                appDialogTitle
                class="flex items-center space-x-4 text-xl font-medium"
            >
                <div>{{ 'DRIVERS.UPDATE' | translate }}</div>
                @if (!loading()) {
                    <code class="mono bg-base-300 rounded-sm px-2 py-1 text-xs">
                        {{
                            'DRIVERS.UPDATE_COUNT'
                                | translate
                                    : {
                                          count:
                                              drivers_with_updates().total || 0,
                                      }
                        }}
                    </code>
                }
            </h2>
            @if (!loading()) {
                <button
                    icon
                    ripple
                    appDialogClose
                    [attr.aria-label]="'COMMON.CLOSE' | translate"
                >
                    <icon>close</icon>
                </button>
            }
        </header>
        @if (drivers_with_updates() && !loading()) {
            <main class="max-h-[65vh] w-[80vw] max-w-3xl overflow-y-auto">
                <table class="mx-2 w-[calc(100%-1rem)] rounded-sm">
                    <thead class="sticky top-0 z-10 text-left">
                        <tr class="bg-base-300!">
                            <th>
                                <input
                                    #all_box
                                    type="checkbox"
                                    [attr.aria-label]="
                                        'COMMON.SELECT_ALL_ROWS' | translate
                                    "
                                    [checked]="all_selected()"
                                    [indeterminate]="some_selected()"
                                    (change)="toggleAll(all_box.checked)"
                                />
                            </th>
                            <th>{{ 'COMMON.FIELD_NAME' | translate }}</th>
                            <th>{{ 'COMMON.VERSION_CURRENT' | translate }}</th>
                            <th>{{ 'COMMON.VERSION_LATEST' | translate }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        @if (drivers_with_updates(); as drivers) {
                            @if (drivers.total > 0) {
                                @for (driver of drivers.data; track driver.id) {
                                    <tr>
                                        <td>
                                            <input
                                                type="checkbox"
                                                [attr.aria-label]="driver.name"
                                                [ngModel]="
                                                    selected_drivers().includes(
                                                        driver.id
                                                    )
                                                "
                                                (ngModelChange)="
                                                    toggleDriver(
                                                        driver.id,
                                                        $event
                                                    )
                                                "
                                            />
                                        </td>
                                        <td>{{ driver.name }}</td>
                                        <td>
                                            <code
                                                [appTooltip]="driver.commit"
                                                >{{
                                                    driver.commit | slice: 0 : 9
                                                }}</code
                                            >
                                        </td>
                                        <td>
                                            <code
                                                [appTooltip]="
                                                    driver.update_info.commit
                                                "
                                                >{{
                                                    driver.update_info.commit
                                                        | slice: 0 : 9
                                                }}</code
                                            >
                                            <div class="text-xs opacity-60">
                                                {{
                                                    updateTime(
                                                        driver.update_info.date
                                                    ) | dateFrom
                                                }}
                                            </div>
                                        </td>
                                    </tr>
                                }
                            } @else {
                                <tr>
                                    <td colspan="4" class="opacity-30">
                                        {{ 'DRIVERS.NO_UPDATES' | translate }}
                                    </td>
                                </tr>
                            }
                        }
                    </tbody>
                </table>
            </main>
        } @else {
            <div
                class="flex h-48 w-[20rem] flex-col items-center justify-center space-y-2"
            >
                <app-spinner [diameter]="32" />
                <p>{{ loading() }}</p>
            </div>
        }
        @if (!loading()) {
            <footer
                class="border-base-100 bg-base-200 z-10 mx-auto my-2 flex w-[calc(100%-1rem)] justify-end space-x-2 rounded-sm border p-2"
            >
                <button
                    btn
                    ripple
                    [disabled]="selected_drivers().length <= 0"
                    (click)="updateDrivers()"
                >
                    {{ 'DRIVERS.UPDATE_SELECTED' | translate }} ({{
                        selected_drivers().length
                    }})
                </button>
            </footer>
        }
    `, imports: [
      DialogCloseDirective,
      SpinnerComponent,
      TooltipDirective,
      DialogTitleDirective,
      TranslatePipe,
      IconComponent,
      FormsModule,
      DateFromPipe,
      SlicePipe
    ], styles: ["/* angular:styles/component:css;60f80f1a0a446ddb;/home/runner/work/backoffice/backoffice/src/app/drivers/driver-update-list-modal.component.ts */\nth {\n  padding: 0.25rem 0.5rem;\n}\n/*# sourceMappingURL=driver-update-list-modal.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DriverUpdateListModalComponent, { className: "DriverUpdateListModalComponent", filePath: "src/app/drivers/driver-update-list-modal.component.ts", lineNumber: 182 });
})();

// src/app/drivers/driver-state.service.ts
var DriverStateService = class _DriverStateService {
  _state = inject(ActiveItemService);
  _dialog = inject(Dialog);
  _poll = signal(
    0,
    ...ngDevMode ? [{ debugName: "_poll" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _modules_change = signal(
    0,
    ...ngDevMode ? [{ debugName: "_modules_change" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Active driver. `ActiveItemService` adds its settings of each encryption level */
  item = computed(
    () => this._state.activeOf("drivers"),
    ...ngDevMode ? [{ debugName: "item" }] : (
      /* istanbul ignore next */
      []
    )
  );
  loading = computed(
    () => this._modules.isLoading() || this._docs.isLoading(),
    ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _updates_available = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_updates_available" } : (
    /* istanbul ignore next */
    {}
  )), {
    params: () => this._poll(),
    loader: async ({ abortSignal }) => {
      const response = await drivers_exports.query({ update_available: true, limit: 1 }, { signal: abortSignal }).then(orThrowPage).catch(() => ({ total: 0 }));
      return response.total > 0;
    }
  }));
  updates_available = computed(
    () => this._updates_available.value() || false,
    ...ngDevMode ? [{ debugName: "updates_available" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _driver_id = computed(
    () => this.item()?.id || void 0,
    ...ngDevMode ? [{ debugName: "_driver_id" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // The module list can be long. It only loads once the Modules tab is
  // opened. Until then a single row query gives the tab count.
  _opened_tabs = openedTabs(this._driver_id);
  _load_modules = computed(
    () => this._opened_tabs().has("modules"),
    ...ngDevMode ? [{ debugName: "_load_modules" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _modules = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_modules" } : (
    /* istanbul ignore next */
    {}
  )), {
    // The id, not the item: a save gives a new item object, which must
    // not load every module page again
    params: () => ({
      driver_id: this._driver_id(),
      changed: this._modules_change(),
      full: this._load_modules()
    }),
    loader: async ({ params: { driver_id, full }, abortSignal }) => {
      const empty = { data: [], total: 0 };
      if (!driver_id)
        return empty;
      const query = modules_exports.query({ driver_id, limit: full ? 500 : 1 }, { signal: abortSignal }).then(orThrowPage);
      if (!full) {
        return query.then(({ total }) => __spreadProps(__spreadValues({}, empty), { total })).catch(() => ({ data: [], total: void 0 }));
      }
      const data = await collectPages(query).catch((e) => abortSignal.aborted ? [] : reportLoadError([])(e));
      return { data, total: data.length };
    }
  }));
  modules = computed(
    () => this._modules.value()?.data || [],
    ...ngDevMode ? [{ debugName: "modules" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Total modules of the driver, or `undefined` while loading */
  modules_total = computed(
    () => this._modules.isLoading() ? void 0 : this._modules.value()?.total,
    ...ngDevMode ? [{ debugName: "modules_total" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _docs = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_docs" } : (
    /* istanbul ignore next */
    {}
  )), {
    params: () => this.item(),
    loader: async ({ params: item, abortSignal }) => {
      if (!item)
        return "";
      return drivers_exports.readme({ id: item.id }, { signal: abortSignal }).then(orThrow).catch(() => "");
    }
  }));
  docs = computed(
    () => this._docs.value() || "",
    ...ngDevMode ? [{ debugName: "docs" }] : (
      /* istanbul ignore next */
      []
    )
  );
  docs_loading = computed(
    () => this._docs.isLoading(),
    ...ngDevMode ? [{ debugName: "docs_loading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  get active_item() {
    return this._state.activeOf("drivers");
  }
  showUpdateList() {
    this._dialog.open(DriverUpdateListModalComponent, {});
  }
  async updateDriver() {
    const item = this.active_item;
    if (!item.update_available)
      return notifyInfo("No update available.");
    const details = await openConfirmModal({
      title: `Update Driver`,
      content: `<p>Are you sure you want update this driver?</p><p>New driver code will be loaded and device settings will be updated.</p>`,
      icon: { type: "icon", content: "update" }
    }, this._dialog);
    if (details.reason !== "done")
      return details.close();
    details.loading("Updating driver...");
    const updated = await drivers_exports.update({
      id: item.id,
      // Only the commit: other fields of this copy can be older than the server
      body: { commit: item.update_info.commit }
    }).then(orThrow).catch(() => null);
    if (!updated) {
      notifyError("Failed to update driver.");
    } else {
      this._state.replaceItem(updated);
      this._poll.update((poll) => poll + 1);
    }
    details.close();
  }
  async recompileDriver() {
    const item = this.active_item;
    const details = await openConfirmModal({
      title: `Recompile Driver`,
      content: `<p>Are you sure you want recompile this driver?</p>`,
      icon: { type: "icon", content: "build" }
    }, this._dialog);
    if (details.reason !== "done")
      return details.close();
    details.loading("Recompiling driver... This may take a while.");
    const success = await drivers_exports.recompile({ id: item.id }).then(orThrow).then(() => true).catch((e) => {
      const content = httpError(e)?.text || describeError(e);
      notifyError("Failed to recompile driver.", "View Error", () => this._dialog.open(ViewResponseModalComponent, { data: { content } }));
      return false;
    });
    details.close();
    if (!success)
      return;
    notifySuccess("Successfully recompiled the driver.");
  }
  async reloadDriver() {
    const item = this.active_item;
    const details = await openConfirmModal({
      title: `Reload Driver`,
      content: `<p>Are you sure you want reload this driver?</p>`,
      icon: { type: "icon", content: "refresh" }
    }, this._dialog);
    if (details.reason !== "done")
      return details.close();
    details.loading("Reload driver... This may take a while.");
    const success = await drivers_exports.reload({ id: item.id }).then(orThrow).catch(() => false);
    if (success === false) {
      notifyError("Failed to reload driver. Driver may not be compiled. Try recompiling first.");
    } else {
      notifySuccess("Successfully reloaded driver.");
    }
    details.close();
  }
  async removeModule(device) {
    const details = await openConfirmModal({
      title: "Remove module?",
      content: `Remove ${device.custom_name || device.name || device.id}?<br>`,
      extra: [
        "error",
        "Note that all associated data be deleted immediately."
      ],
      icon: { type: "icon", content: "delete" }
    }, this._dialog);
    if (details.reason !== "done")
      return;
    const removed = await modules_exports.destroy({ id: device.id }).then(orThrow).then(() => true).catch((err) => {
      notifyError(`Error removing module ${device.id}. Error: ${describeError(err)}`);
      return false;
    });
    details.close();
    if (!removed)
      return;
    clearSupportModuleCache();
    this._modules_change.update((change) => change + 1);
    notifySuccess(`Successfully removed module.`);
  }
  static \u0275fac = function DriverStateService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DriverStateService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineService({ token: _DriverStateService, factory: _DriverStateService.\u0275fac });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DriverStateService, [{
    type: Service
  }], null, null);
})();

export {
  DriverStateService
};
//# debugId=a79cac0c-b454-5d60-b44a-ec63adf2ea89
//# sourceMappingURL=chunk-PTGW4IT4.js.map
