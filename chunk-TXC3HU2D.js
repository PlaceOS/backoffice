import {
  SimpleTableComponent
} from "./chunk-ZSJ3RWDP.js";
import "./chunk-VQBUXMUF.js";
import {
  AdminDomainSelectComponent
} from "./chunk-MBZ5HLPA.js";
import {
  AdminDataService
} from "./chunk-4MNRI3LS.js";
import {
  FullscreenModalShellComponent
} from "./chunk-AO22D5SM.js";
import "./chunk-45KSUBOM.js";
import {
  HotkeysService
} from "./chunk-Y2UOAXSI.js";
import {
  confirmAndRun
} from "./chunk-D6VWQCFT.js";
import "./chunk-ELXP65RZ.js";
import "./chunk-SYS5IYB6.js";
import {
  ProgressBarComponent
} from "./chunk-JYFPJH6N.js";
import {
  EXTENSION_SECTIONS,
  domainUpdateScope
} from "./chunk-7N2XFDVP.js";
import {
  readError
} from "./chunk-TCQX5TOL.js";
import "./chunk-T3FLJUD4.js";
import {
  notifyError
} from "./chunk-PFBYCF3F.js";
import {
  AsyncHandler
} from "./chunk-A6VGRDHN.js";
import "./chunk-YNFKVV43.js";
import {
  asDomain,
  toBody
} from "./chunk-LH7DXEKG.js";
import {
  waitForEvent
} from "./chunk-OTF7M54K.js";
import {
  SelectComponent
} from "./chunk-L32UNL5T.js";
import {
  OptionComponent
} from "./chunk-FPML376G.js";
import {
  FormFieldComponent
} from "./chunk-UDLSWN6F.js";
import {
  FormField,
  form,
  required,
  submit
} from "./chunk-AY4XICOG.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  ɵNgNoValidate
} from "./chunk-XTSGXPDQ.js";
import "./chunk-3NHYYNWQ.js";
import {
  DIALOG_DATA,
  Dialog
} from "./chunk-VVR274MA.js";
import {
  TranslatePipe
} from "./chunk-Q6IICGMR.js";
import "./chunk-ZSDF5GJ3.js";
import {
  Authority,
  domains_exports
} from "./chunk-SGELKTWT.js";
import {
  orThrow
} from "./chunk-WBNSBJJ6.js";
import {
  escapeHtml
} from "./chunk-RLM3T7XG.js";
import {
  IconComponent
} from "./chunk-QIIGN5M4.js";
import "./chunk-MPVATYYR.js";
import {
  TooltipDirective
} from "./chunk-YKSJMJQR.js";
import "./chunk-MYWDYMDC.js";
import "./chunk-2566FKCY.js";
import "./chunk-A5R57BAV.js";
import {
  Component,
  EventEmitter,
  Output,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵgetInheritedFactory,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction5,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-T5QDWZ72.js";
import {
  __objRest,
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// src/app/admin/extension-modal/extension-modal.component.ts
var _c0 = () => ({ standalone: true });
function ExtensionModalComponent_For_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 6)(1, "span", 15);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const type_r1 = ctx.$implicit;
    \u0275\u0275property("value", type_r1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(type_r1);
  }
}
function ExtensionModalComponent_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 13);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "ADMIN.EXTENSIONS_FIELD_CONDITIONS"), " ");
  }
}
function ExtensionModalComponent_For_41_For_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 6)(1, "span", 15);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const type_r4 = ctx.$implicit;
    \u0275\u0275property("value", type_r4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(type_r4);
  }
}
function ExtensionModalComponent_For_41_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "app-form-field")(3, "input", 16);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function ExtensionModalComponent_For_41_Template_input_ngModelChange_3_listener($event) {
      const condition_r3 = \u0275\u0275restoreView(_r2).$implicit;
      \u0275\u0275twoWayBindingSet(condition_r3[0], $event) || (condition_r3[0] = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "div", 2)(7, "app-form-field")(8, "app-select", 17);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function ExtensionModalComponent_For_41_Template_app_select_ngModelChange_8_listener($event) {
      const condition_r3 = \u0275\u0275restoreView(_r2).$implicit;
      \u0275\u0275twoWayBindingSet(condition_r3[1], $event) || (condition_r3[1] = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275repeaterCreate(11, ExtensionModalComponent_For_41_For_12_Template, 3, 2, "app-option", 6, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "div", 2)(14, "app-form-field")(15, "input", 18);
    \u0275\u0275pipe(16, "translate");
    \u0275\u0275pipe(17, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function ExtensionModalComponent_For_41_Template_input_ngModelChange_15_listener($event) {
      const condition_r3 = \u0275\u0275restoreView(_r2).$implicit;
      \u0275\u0275twoWayBindingSet(condition_r3[2], $event) || (condition_r3[2] = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "button", 19);
    \u0275\u0275pipe(19, "translate");
    \u0275\u0275listener("click", function ExtensionModalComponent_For_41_Template_button_click_18_listener() {
      const condition_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.removeCondition(condition_r3));
    });
    \u0275\u0275elementStart(20, "icon");
    \u0275\u0275text(21, "delete");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const condition_r3 = ctx.$implicit;
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", condition_r3[0]);
    \u0275\u0275property("ngModelOptions", \u0275\u0275pureFunction0(28, _c0))("placeholder", \u0275\u0275pipeBind1(4, 14, "ADMIN.EXTENSIONS_CONDITION_FIELD"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(5, 16, "ADMIN.EXTENSIONS_CONDITION_FIELD"));
    \u0275\u0275control();
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", condition_r3[1]);
    \u0275\u0275property("ngModelOptions", \u0275\u0275pureFunction0(29, _c0))("placeholder", \u0275\u0275pipeBind1(9, 18, "ADMIN.EXTENSIONS_CONDITION_OP"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(10, 20, "ADMIN.EXTENSIONS_CONDITION_OP"));
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r4.condition_ops);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", condition_r3[1] === "truthy" || condition_r3[1] === "falsy");
    \u0275\u0275twoWayProperty("ngModel", condition_r3[2]);
    \u0275\u0275property("ngModelOptions", \u0275\u0275pureFunction0(30, _c0))("placeholder", \u0275\u0275pipeBind1(16, 22, "ADMIN.EXTENSIONS_CONDITION_VALUE"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(17, 24, "ADMIN.EXTENSIONS_CONDITION_VALUE"));
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(19, 26, "COMMON.DELETE"));
  }
}
var ExtensionModalComponent = class _ExtensionModalComponent extends AsyncHandler {
  _data = inject(DIALOG_DATA);
  _hotkey = inject(HotkeysService);
  /** Emitter for user action on the modal */
  event = new EventEmitter();
  available_types = EXTENSION_SECTIONS;
  condition_ops = [
    "includes",
    "equals",
    "truthy",
    "falsy"
  ];
  item = this._data.item;
  loading = signal(
    "",
    ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  formModel = signal(
    {
      type: "systems",
      name: "",
      url: "",
      conditions: []
    },
    ...ngDevMode ? [{ debugName: "formModel" }] : (
      /* istanbul ignore next */
      []
    )
  );
  form = form(this.formModel, (p) => {
    required(p.type);
    required(p.name);
    required(p.url);
  });
  ngOnInit() {
    this.subscription("save", this._hotkey.listen(["Alt", "Shift", "KeyS"], () => this.submit()));
    this.formModel.update((value) => __spreadValues(__spreadValues({}, value), this.item));
  }
  addCondition() {
    this.formModel.update((value) => __spreadProps(__spreadValues({}, value), {
      conditions: [...value.conditions, ["", "", ""]]
    }));
  }
  removeCondition(condition) {
    this.formModel.update((value) => __spreadProps(__spreadValues({}, value), {
      conditions: value.conditions.filter((c) => c !== condition)
    }));
  }
  async submit() {
    await submit(this.form, async () => {
      const value = __spreadProps(__spreadValues({}, this.formModel()), {
        conditions: this.formModel().conditions.filter((c) => c[0] && c[1])
      });
      this.event.emit({ reason: "done", metadata: value });
    });
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275ExtensionModalComponent_BaseFactory;
    return function ExtensionModalComponent_Factory(__ngFactoryType__) {
      return (\u0275ExtensionModalComponent_BaseFactory || (\u0275ExtensionModalComponent_BaseFactory = \u0275\u0275getInheritedFactory(_ExtensionModalComponent)))(__ngFactoryType__ || _ExtensionModalComponent);
    };
  })();
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExtensionModalComponent, selectors: [["extension-modal"]], outputs: { event: "event" }, features: [\u0275\u0275InheritDefinitionFeature], decls: 45, vars: 32, consts: [[3, "save", "heading", "loading"], [1, "fieldset"], [1, "field"], ["for", "extension-type", "id", "extension-type-label"], ["aria-hidden", "true"], ["id", "extension-type", "aria-labelledby", "extension-type-label", "aria-required", "true", 3, "formField"], [3, "value"], ["for", "extension-name"], ["id", "extension-name", 3, "placeholder", "formField"], ["error", ""], ["for", "extension-url"], ["id", "extension-url", 3, "placeholder", "formField"], [1, "w-full"], [1, "label"], ["type", "button", "btn", "", "ripple", "", 1, "w-full", 3, "click"], [1, "capitalize"], ["name", "condition-field", 3, "ngModelChange", "ngModel", "ngModelOptions", "placeholder"], [3, "ngModelChange", "ngModel", "ngModelOptions", "placeholder"], ["name", "value", 3, "ngModelChange", "disabled", "ngModel", "ngModelOptions", "placeholder"], ["type", "button", "icon", "", "ripple", "", 1, "border-error", "text-error", "h-12", "w-12", "rounded-sm", "border", 3, "click"]], template: function ExtensionModalComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "fullscreen-modal-shell", 0);
      \u0275\u0275pipe(1, "translate");
      \u0275\u0275listener("save", function ExtensionModalComponent_Template_fullscreen_modal_shell_save_0_listener() {
        return ctx.submit();
      });
      \u0275\u0275elementStart(2, "form")(3, "div", 1)(4, "div", 2)(5, "label", 3);
      \u0275\u0275text(6);
      \u0275\u0275pipe(7, "translate");
      \u0275\u0275elementStart(8, "span", 4);
      \u0275\u0275text(9, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(10, "app-form-field")(11, "app-select", 5);
      \u0275\u0275controlCreate();
      \u0275\u0275repeaterCreate(12, ExtensionModalComponent_For_13_Template, 3, 2, "app-option", 6, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(14, "div", 2)(15, "label", 7);
      \u0275\u0275text(16);
      \u0275\u0275pipe(17, "translate");
      \u0275\u0275elementStart(18, "span", 4);
      \u0275\u0275text(19, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(20, "app-form-field")(21, "input", 8);
      \u0275\u0275pipe(22, "translate");
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "div", 9);
      \u0275\u0275text(24);
      \u0275\u0275pipe(25, "translate");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(26, "div", 2)(27, "label", 10);
      \u0275\u0275text(28);
      \u0275\u0275pipe(29, "translate");
      \u0275\u0275elementStart(30, "span", 4);
      \u0275\u0275text(31, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(32, "app-form-field")(33, "input", 11);
      \u0275\u0275pipe(34, "translate");
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(35, "div", 9);
      \u0275\u0275text(36);
      \u0275\u0275pipe(37, "translate");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(38, "div", 12);
      \u0275\u0275conditionalCreate(39, ExtensionModalComponent_Conditional_39_Template, 3, 3, "span", 13);
      \u0275\u0275repeaterCreate(40, ExtensionModalComponent_For_41_Template, 22, 31, "div", 1, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementStart(42, "button", 14);
      \u0275\u0275listener("click", function ExtensionModalComponent_Template_button_click_42_listener() {
        return ctx.addCondition();
      });
      \u0275\u0275text(43);
      \u0275\u0275pipe(44, "translate");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275property("heading", \u0275\u0275pipeBind1(1, 14, ctx.item ? "ADMIN.EXTENSIONS_EDIT" : "ADMIN.EXTENSIONS_NEW"))("loading", ctx.loading());
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 16, "ADMIN.EXTENSIONS_FIELD_TYPE"), " ");
      \u0275\u0275advance(5);
      \u0275\u0275property("formField", ctx.form.type);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.available_types);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(17, 18, "COMMON.FIELD_NAME"), " ");
      \u0275\u0275advance(5);
      \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(22, 20, "ADMIN.EXTENSIONS_FIELD_NAME"))("formField", ctx.form.name);
      \u0275\u0275control();
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(25, 22, "ADMIN.EXTENSIONS_NAME_REQUIRED"), " ");
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(29, 24, "ADMIN.EXTENSIONS_FIELD_URL"), " ");
      \u0275\u0275advance(5);
      \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(34, 26, "ADMIN.EXTENSIONS_FIELD_URL"))("formField", ctx.form.url);
      \u0275\u0275control();
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(37, 28, "ADMIN.EXTENSIONS_URL_REQUIRED"), " ");
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.formModel().conditions.length ? 39 : -1);
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.formModel().conditions);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(44, 30, "ADMIN.EXTENSIONS_CONDITION_ADD"), " ");
    }
  }, dependencies: [
    OptionComponent,
    SelectComponent,
    FormFieldComponent,
    FullscreenModalShellComponent,
    IconComponent,
    FormsModule,
    \u0275NgNoValidate,
    DefaultValueAccessor,
    NgControlStatus,
    NgControlStatusGroup,
    NgModel,
    NgForm,
    FormField,
    TranslatePipe
  ], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExtensionModalComponent, [{
    type: Component,
    args: [{ selector: "extension-modal", template: `
        <fullscreen-modal-shell
            [heading]="
                (item ? 'ADMIN.EXTENSIONS_EDIT' : 'ADMIN.EXTENSIONS_NEW')
                    | translate
            "
            [loading]="loading()"
            (save)="submit()"
        >
            <form>
                <div class="fieldset">
                    <div class="field">
                        <label for="extension-type" id="extension-type-label">
                            {{ 'ADMIN.EXTENSIONS_FIELD_TYPE' | translate }}
                            <span aria-hidden="true">*</span>
                        </label>
                        <app-form-field>
                            <app-select
                                id="extension-type"
                                aria-labelledby="extension-type-label"
                                aria-required="true"
                                [formField]="form.type"
                            >
                                @for (type of available_types; track type) {
                                    <app-option [value]="type">
                                        <span class="capitalize">{{
                                            type
                                        }}</span>
                                    </app-option>
                                }
                            </app-select>
                        </app-form-field>
                    </div>
                    <div class="field">
                        <label for="extension-name">
                            {{ 'COMMON.FIELD_NAME' | translate }}
                            <span aria-hidden="true">*</span>
                        </label>
                        <app-form-field>
                            <input
                                [placeholder]="
                                    'ADMIN.EXTENSIONS_FIELD_NAME' | translate
                                "
                                id="extension-name"
                                [formField]="form.name"
                            />
                            <div error>
                                {{
                                    'ADMIN.EXTENSIONS_NAME_REQUIRED' | translate
                                }}
                            </div>
                        </app-form-field>
                    </div>
                </div>
                <div class="field">
                    <label for="extension-url">
                        {{ 'ADMIN.EXTENSIONS_FIELD_URL' | translate }}
                        <span aria-hidden="true">*</span>
                    </label>
                    <app-form-field>
                        <input
                            [placeholder]="
                                'ADMIN.EXTENSIONS_FIELD_URL' | translate
                            "
                            id="extension-url"
                            [formField]="form.url"
                        />
                        <div error>
                            {{ 'ADMIN.EXTENSIONS_URL_REQUIRED' | translate }}
                        </div>
                    </app-form-field>
                </div>
                <div class="w-full">
                    @if (formModel().conditions.length) {
                        <span class="label">
                            {{
                                'ADMIN.EXTENSIONS_FIELD_CONDITIONS' | translate
                            }}
                        </span>
                    }
                    @for (
                        condition of formModel().conditions;
                        track condition
                    ) {
                        <div class="fieldset">
                            <div class="field">
                                <app-form-field>
                                    <input
                                        [attr.aria-label]="
                                            'ADMIN.EXTENSIONS_CONDITION_FIELD'
                                                | translate
                                        "
                                        name="condition-field"
                                        [(ngModel)]="condition[0]"
                                        [ngModelOptions]="{ standalone: true }"
                                        [placeholder]="
                                            'ADMIN.EXTENSIONS_CONDITION_FIELD'
                                                | translate
                                        "
                                    />
                                </app-form-field>
                            </div>
                            <div class="field">
                                <app-form-field>
                                    <app-select
                                        [attr.aria-label]="
                                            'ADMIN.EXTENSIONS_CONDITION_OP'
                                                | translate
                                        "
                                        [(ngModel)]="condition[1]"
                                        [ngModelOptions]="{ standalone: true }"
                                        [placeholder]="
                                            'ADMIN.EXTENSIONS_CONDITION_OP'
                                                | translate
                                        "
                                    >
                                        @for (
                                            type of condition_ops;
                                            track type
                                        ) {
                                            <app-option [value]="type">
                                                <span class="capitalize">{{
                                                    type
                                                }}</span>
                                            </app-option>
                                        }
                                    </app-select>
                                </app-form-field>
                            </div>
                            <div class="field">
                                <app-form-field>
                                    <input
                                        [attr.aria-label]="
                                            'ADMIN.EXTENSIONS_CONDITION_VALUE'
                                                | translate
                                        "
                                        name="value"
                                        [disabled]="
                                            condition[1] === 'truthy' ||
                                            condition[1] === 'falsy'
                                        "
                                        [(ngModel)]="condition[2]"
                                        [ngModelOptions]="{ standalone: true }"
                                        [placeholder]="
                                            'ADMIN.EXTENSIONS_CONDITION_VALUE'
                                                | translate
                                        "
                                    />
                                </app-form-field>
                            </div>
                            <button
                                type="button"
                                icon
                                ripple
                                class="border-error text-error h-12 w-12 rounded-sm border"
                                (click)="removeCondition(condition)"
                                [attr.aria-label]="'COMMON.DELETE' | translate"
                            >
                                <icon>delete</icon>
                            </button>
                        </div>
                    }
                    <button
                        type="button"
                        btn
                        ripple
                        class="w-full"
                        (click)="addCondition()"
                    >
                        {{ 'ADMIN.EXTENSIONS_CONDITION_ADD' | translate }}
                    </button>
                </div>
            </form>
        </fullscreen-modal-shell>
    `, imports: [
      OptionComponent,
      SelectComponent,
      FormFieldComponent,
      FullscreenModalShellComponent,
      TranslatePipe,
      IconComponent,
      FormsModule,
      FormField
    ] }]
  }], null, { event: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExtensionModalComponent, { className: "ExtensionModalComponent", filePath: "src/app/admin/extension-modal/extension-modal.component.ts", lineNumber: 217 });
})();

// src/app/admin/extensions.component.ts
var _c02 = (a0, a1) => ({ key: "type", name: a0, content: a1, size: "7.5rem" });
var _c1 = (a0) => ({ key: "name", name: a0, size: "10rem" });
var _c2 = (a0, a1) => ({ key: "url", priority: 2, name: a0, content: a1 });
var _c3 = (a0, a1) => ({ key: "conditions", priority: 1, name: a0, content: a1, size: "6rem" });
var _c4 = (a0, a1) => ({ key: "actions", sticky: "end", name: a0, hide_name: true, size: "6rem", content: a1, sortable: false });
var _c5 = (a0, a1, a2, a3, a4) => [a0, a1, a2, a3, a4];
function PlaceExtensionsComponent_ng_template_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "span", 17);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r1 = ctx.row;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r1.type);
  }
}
function PlaceExtensionsComponent_ng_template_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18)(1, "a", 19);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r2 = ctx.row;
    \u0275\u0275advance();
    \u0275\u0275property("href", row_r2.url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r2.url, " ");
  }
}
function PlaceExtensionsComponent_ng_template_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r3 = ctx.row;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r3.conditions?.length || 0, " ");
  }
}
function PlaceExtensionsComponent_ng_template_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 21)(1, "button", 22);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275listener("click", function PlaceExtensionsComponent_ng_template_34_Template_button_click_1_listener() {
      const row_r5 = \u0275\u0275restoreView(_r4).row;
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.editExtension(row_r5));
    });
    \u0275\u0275elementStart(4, "icon");
    \u0275\u0275text(5, "edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 23);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275listener("click", function PlaceExtensionsComponent_ng_template_34_Template_button_click_6_listener() {
      const row_r5 = \u0275\u0275restoreView(_r4).row;
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.removeExtension(row_r5));
    });
    \u0275\u0275elementStart(9, "icon");
    \u0275\u0275text(10, "delete");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const row_r5 = ctx.row;
    \u0275\u0275advance();
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(2, 4, "ADMIN.EXTENSIONS_EDIT"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(3, 6, "ADMIN.EXTENSIONS_EDIT") + ": " + row_r5.name);
    \u0275\u0275advance(5);
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(7, 8, "ADMIN.EXTENSIONS_REMOVE"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(8, 10, "ADMIN.EXTENSIONS_REMOVE") + ": " + row_r5.name);
  }
}
var isSameExtension = (a, b) => a.type === b?.type && a.name === b?.name;
function backofficeOf(domain) {
  return domain.config?.["backoffice"];
}
function jsonObject(value) {
  return value && typeof value === "object" && !Array.isArray(value) ? value : {};
}
var PlaceExtensionsComponent = class _PlaceExtensionsComponent {
  _dialog = inject(Dialog);
  _admin_data = inject(AdminDataService);
  changed = signal(
    0,
    ...ngDevMode ? [{ debugName: "changed" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Loading state */
  loading = signal(
    "",
    ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** List of available domains */
  domain = this._admin_data.selectedDomain("extensions");
  extensions = computed(
    () => {
      if (!this.domain())
        return [];
      const config = jsonObject(backofficeOf(this.domain()))["extend"] || {};
      const extensions = [];
      for (const type in config) {
        if (!config[type]) {
          continue;
        }
        for (const name in config[type]) {
          if (!config[type][name])
            continue;
          extensions.push(__spreadProps(__spreadValues({}, config[type][name]), {
            name,
            type
          }));
        }
      }
      extensions.sort((a, b) => a.type.localeCompare(b.type) || a.name.localeCompare(b.name));
      return extensions;
    },
    ...ngDevMode ? [{ debugName: "extensions" }] : (
      /* istanbul ignore next */
      []
    )
  );
  async ngOnInit() {
    this.loading.set("Loading domains...");
    await this._admin_data.selectDefaultDomain("extensions");
    this.loading.set("");
  }
  editExtension(item) {
    const ref = this._dialog.open(ExtensionModalComponent, {
      data: { item: item ? JSON.parse(JSON.stringify(item)) : void 0 }
    });
    waitForEvent(ref.componentInstance.event, (__) => __.reason === "done").then(async (event) => {
      ref.componentInstance.loading.set("Saving backoffice extension...");
      let ext_list = this.extensions() || [];
      ext_list = ext_list.filter((i) => !isSameExtension(i, item));
      ext_list.push(event.metadata);
      try {
        await this.updateDomain(ext_list);
      } catch (err) {
        ref.componentInstance.loading.set("");
        return notifyError(`Error saving extension: ${await readError(err)}`);
      }
      ref.componentInstance.loading.set("");
      ref.close();
    });
  }
  async removeExtension(item) {
    await confirmAndRun(this._dialog, {
      title: "Remove extension",
      content: `Are you sure you want to remove the extension "${escapeHtml(item.name)}" from ${escapeHtml(item.type)}?`,
      icon: { content: "delete" }
    }, {
      loading: "Removing extension...",
      action: () => this.updateDomain(this.extensions().filter((i) => !isSameExtension(i, item))),
      error: (reason) => `Error removing extension: ${reason}`
    });
  }
  async updateDomain(extension_list) {
    const selected = this.domain();
    if (!selected)
      return;
    const domain = await domains_exports.show({ id: selected.id }).then(orThrow).then(asDomain);
    const extensions = {};
    for (const _a of extension_list) {
      const _b = _a, { type, name } = _b, data = __objRest(_b, ["type", "name"]);
      extensions[type] = __spreadProps(__spreadValues({}, extensions[type]), { [name]: data });
    }
    const updated = __spreadProps(__spreadValues({}, domain), {
      config: __spreadProps(__spreadValues({}, domain.config), {
        backoffice: __spreadProps(__spreadValues({}, jsonObject(backofficeOf(domain))), {
          extend: extensions
        })
      })
    });
    const new_domain = await domains_exports.update(__spreadProps(__spreadValues({
      id: domain.id
    }, domainUpdateScope()), {
      body: toBody(Authority, updated)
    })).then(orThrow).then(asDomain);
    this._admin_data.replaceDomain(new_domain);
  }
  static \u0275fac = function PlaceExtensionsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PlaceExtensionsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PlaceExtensionsComponent, selectors: [["", "app-extensions", ""]], decls: 36, vars: 50, consts: [["type_template", ""], ["url_template", ""], ["conditions_template", ""], ["actions_template", ""], [1, "flex", "h-full", "w-full", "flex-col"], [1, "my-4", "flex", "items-center", "justify-between", "space-x-2", "px-4"], [1, "text-2xl"], [1, "flex", "items-center", "space-x-2"], ["key", "extensions", "field_class", "h-12"], ["icon", "", "default", "", "ripple", "", 1, "text-xl", 3, "click", "appTooltip"], [1, "item-center", "border-info", "bg-info/10", "mx-4", "mb-2", "flex", "gap-2", "overflow-hidden", "rounded-sm", "border"], [1, "bg-info", "text-info-content", "flex", "h-full", "min-h-10", "items-center", "p-1", "text-2xl"], [1, "mono", "px-2", "py-3", "text-xs"], [1, "h-1/2", "w-full", "flex-1", "overflow-auto", "px-4"], ["mode", "indeterminate", 1, "w-full"], [1, "block", "text-sm", 3, "data", "columns", "sortable", "empty_message"], [1, "px-4"], ["tag", ""], [1, "flex", "min-w-0", "px-4", "py-3"], [1, "truncate", "font-mono", "text-xs", "underline", 3, "href"], [1, "px-4", "py-3"], [1, "flex", "items-center", "gap-1", "px-2", "py-1"], ["icon", "", "default", "", "ripple", "", 3, "click", "appTooltip"], ["icon", "", "default", "", "error", "", "ripple", "", 3, "click", "appTooltip"]], template: function PlaceExtensionsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 4)(1, "div", 5)(2, "h2", 6);
      \u0275\u0275text(3);
      \u0275\u0275pipe(4, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div", 7);
      \u0275\u0275element(6, "admin-domain-select", 8);
      \u0275\u0275elementStart(7, "button", 9);
      \u0275\u0275pipe(8, "translate");
      \u0275\u0275pipe(9, "translate");
      \u0275\u0275listener("click", function PlaceExtensionsComponent_Template_button_click_7_listener() {
        return ctx.editExtension();
      });
      \u0275\u0275elementStart(10, "icon");
      \u0275\u0275text(11, "add");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(12, "div", 10)(13, "div", 11)(14, "icon");
      \u0275\u0275text(15, "info");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(16, "div", 12);
      \u0275\u0275text(17);
      \u0275\u0275pipe(18, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(19, "div", 13);
      \u0275\u0275element(20, "app-progress-bar", 14)(21, "simple-table", 15);
      \u0275\u0275pipe(22, "translate");
      \u0275\u0275pipe(23, "translate");
      \u0275\u0275pipe(24, "translate");
      \u0275\u0275pipe(25, "translate");
      \u0275\u0275pipe(26, "translate");
      \u0275\u0275pipe(27, "translate");
      \u0275\u0275template(28, PlaceExtensionsComponent_ng_template_28_Template, 3, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(30, PlaceExtensionsComponent_ng_template_30_Template, 3, 2, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(32, PlaceExtensionsComponent_ng_template_32_Template, 2, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(34, PlaceExtensionsComponent_ng_template_34_Template, 11, 12, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      const type_template_r7 = \u0275\u0275reference(29);
      const url_template_r8 = \u0275\u0275reference(31);
      const conditions_template_r9 = \u0275\u0275reference(33);
      const actions_template_r10 = \u0275\u0275reference(35);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 10, "ADMIN.EXTENSIONS_HEADER"), " ");
      \u0275\u0275advance(4);
      \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(8, 12, "ADMIN.EXTENSIONS_ADD"));
      \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(9, 14, "ADMIN.EXTENSIONS_ADD"));
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 16, "ADMIN.EXTENSIONS_NOTICE"), " ");
      \u0275\u0275advance(3);
      \u0275\u0275classProp("invisible", !ctx.loading());
      \u0275\u0275advance();
      \u0275\u0275property("data", ctx.extensions())("columns", \u0275\u0275pureFunction5(44, _c5, \u0275\u0275pureFunction2(30, _c02, \u0275\u0275pipeBind1(22, 18, "ADMIN.EXTENSIONS_FIELD_TYPE"), type_template_r7), \u0275\u0275pureFunction1(33, _c1, \u0275\u0275pipeBind1(23, 20, "ADMIN.EXTENSIONS_FIELD_TAB")), \u0275\u0275pureFunction2(35, _c2, \u0275\u0275pipeBind1(24, 22, "ADMIN.EXTENSIONS_FIELD_URL"), url_template_r8), \u0275\u0275pureFunction2(38, _c3, \u0275\u0275pipeBind1(25, 24, "ADMIN.EXTENSIONS_FIELD_CHECKS"), conditions_template_r9), \u0275\u0275pureFunction2(41, _c4, \u0275\u0275pipeBind1(26, 26, "COMMON.ACTIONS"), actions_template_r10)))("sortable", true)("empty_message", \u0275\u0275pipeBind1(27, 28, "ADMIN.EXTENSIONS_LIST_EMPTY"));
    }
  }, dependencies: [
    ProgressBarComponent,
    TooltipDirective,
    AdminDomainSelectComponent,
    IconComponent,
    SimpleTableComponent,
    TranslatePipe
  ], styles: ["\n[_nghost-%COMP%] {\n  width: 100%;\n  height: 100%;\n}\n/*# sourceMappingURL=extensions.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PlaceExtensionsComponent, [{
    type: Component,
    args: [{ selector: "[app-extensions]", template: `
        <div class="flex h-full w-full flex-col">
            <div class="my-4 flex items-center justify-between space-x-2 px-4">
                <h2 class="text-2xl">
                    {{ 'ADMIN.EXTENSIONS_HEADER' | translate }}
                </h2>
                <div class="flex items-center space-x-2">
                    <admin-domain-select key="extensions" field_class="h-12" />
                    <button
                        icon
                        default
                        ripple
                        class="text-xl"
                        (click)="editExtension()"
                        [appTooltip]="'ADMIN.EXTENSIONS_ADD' | translate"
                        [attr.aria-label]="'ADMIN.EXTENSIONS_ADD' | translate"
                    >
                        <icon>add</icon>
                    </button>
                </div>
            </div>
            <div
                class="item-center border-info bg-info/10 mx-4 mb-2 flex gap-2 overflow-hidden rounded-sm border"
            >
                <div
                    class="bg-info text-info-content flex h-full min-h-10 items-center p-1 text-2xl"
                >
                    <icon>info</icon>
                </div>
                <div class="mono px-2 py-3 text-xs">
                    {{ 'ADMIN.EXTENSIONS_NOTICE' | translate }}
                </div>
            </div>
            <div class="h-1/2 w-full flex-1 overflow-auto px-4">
                <app-progress-bar
                    mode="indeterminate"
                    class="w-full"
                    [class.invisible]="!loading()"
                />
                <simple-table
                    class="block text-sm"
                    [data]="extensions()"
                    [columns]="[
                        {
                            key: 'type',
                            name: 'ADMIN.EXTENSIONS_FIELD_TYPE' | translate,
                            content: type_template,
                            size: '7.5rem',
                        },
                        {
                            key: 'name',
                            name: 'ADMIN.EXTENSIONS_FIELD_TAB' | translate,
                            size: '10rem',
                        },
                        {
                            key: 'url',
                            priority: 2,
                            name: 'ADMIN.EXTENSIONS_FIELD_URL' | translate,
                            content: url_template,
                        },
                        {
                            key: 'conditions',
                            priority: 1,
                            name: 'ADMIN.EXTENSIONS_FIELD_CHECKS' | translate,
                            content: conditions_template,
                            size: '6rem',
                        },
                        {
                            key: 'actions',
                            sticky: 'end',
                            name: 'COMMON.ACTIONS' | translate,
                            hide_name: true,
                            size: '6rem',
                            content: actions_template,
                            sortable: false,
                        },
                    ]"
                    [sortable]="true"
                    [empty_message]="'ADMIN.EXTENSIONS_LIST_EMPTY' | translate"
                />
                <ng-template #type_template let-row="row">
                    <div class="px-4">
                        <span tag>{{ row.type }}</span>
                    </div>
                </ng-template>
                <ng-template #url_template let-row="row">
                    <div class="flex min-w-0 px-4 py-3">
                        <a
                            class="truncate font-mono text-xs underline"
                            [href]="row.url"
                        >
                            {{ row.url }}
                        </a>
                    </div>
                </ng-template>
                <ng-template #conditions_template let-row="row">
                    <div class="px-4 py-3">
                        {{ row.conditions?.length || 0 }}
                    </div>
                </ng-template>
                <ng-template #actions_template let-row="row">
                    <div class="flex items-center gap-1 px-2 py-1">
                        <button
                            icon
                            default
                            ripple
                            [appTooltip]="'ADMIN.EXTENSIONS_EDIT' | translate"
                            [attr.aria-label]="
                                ('ADMIN.EXTENSIONS_EDIT' | translate) +
                                ': ' +
                                row.name
                            "
                            (click)="editExtension(row)"
                        >
                            <icon>edit</icon>
                        </button>
                        <button
                            icon
                            default
                            error
                            ripple
                            [appTooltip]="'ADMIN.EXTENSIONS_REMOVE' | translate"
                            [attr.aria-label]="
                                ('ADMIN.EXTENSIONS_REMOVE' | translate) +
                                ': ' +
                                row.name
                            "
                            (click)="removeExtension(row)"
                        >
                            <icon>delete</icon>
                        </button>
                    </div>
                </ng-template>
            </div>
        </div>
    `, imports: [
      ProgressBarComponent,
      TooltipDirective,
      AdminDomainSelectComponent,
      IconComponent,
      TranslatePipe,
      SimpleTableComponent
    ], styles: ["/* angular:styles/component:css;43a52b5076d94d60;/home/runner/work/backoffice/backoffice/src/app/admin/extensions.component.ts */\n:host {\n  width: 100%;\n  height: 100%;\n}\n/*# sourceMappingURL=extensions.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PlaceExtensionsComponent, { className: "PlaceExtensionsComponent", filePath: "src/app/admin/extensions.component.ts", lineNumber: 208 });
})();
export {
  PlaceExtensionsComponent
};
//# debugId=11bd4006-9168-57aa-a654-2af8bd9ce139
//# sourceMappingURL=chunk-TXC3HU2D.js.map
