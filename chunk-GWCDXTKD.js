import {
  applyTriggerFormSchema,
  generateTriggerFormModel
} from "./chunk-3HUKDPUK.js";
import {
  CounterComponent
} from "./chunk-QK4UPKSM.js";
import {
  mergeFormItem,
  onSaveHotkey,
  submitFormDialog
} from "./chunk-4CCR6YDL.js";
import {
  FullscreenModalShellComponent
} from "./chunk-6I4MOTJB.js";
import {
  ACTIONS
} from "./chunk-RTHU4XEB.js";
import "./chunk-GWY5SFIC.js";
import "./chunk-WKU6NAJG.js";
import "./chunk-MJKMSE2U.js";
import "./chunk-LNZW7QPO.js";
import "./chunk-5MHTSNXM.js";
import "./chunk-TLCQIXCX.js";
import "./chunk-EBMIEMLI.js";
import "./chunk-7JKRY253.js";
import "./chunk-3FV4IYV2.js";
import "./chunk-7IWEKDQ7.js";
import "./chunk-2ULLNPDE.js";
import "./chunk-XCGD35EN.js";
import "./chunk-KKZJTZNE.js";
import "./chunk-GHADS22E.js";
import "./chunk-OTF7M54K.js";
import {
  SettingsToggleComponent
} from "./chunk-3SZARLHF.js";
import {
  SelectComponent
} from "./chunk-G6SSOSTX.js";
import {
  OptionComponent
} from "./chunk-3VQSQQID.js";
import {
  FormFieldComponent
} from "./chunk-725DFMI6.js";
import {
  FormField,
  form
} from "./chunk-L2Q22MKN.js";
import "./chunk-ZLNYX3MW.js";
import "./chunk-4DP4D7UR.js";
import {
  DIALOG_DATA,
  DialogRef
} from "./chunk-SPYPJVZM.js";
import {
  TranslatePipe
} from "./chunk-LOVYFBPX.js";
import {
  i18n
} from "./chunk-NH77SELP.js";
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
  EventEmitter,
  Output,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-SS35FG4L.js";
import "./chunk-RQBZITXC.js";

// src/app/triggers/trigger-form.component.ts
function TriggerFormComponent_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "label", 6);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementStart(4, "span", 7);
    \u0275\u0275text(5, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "app-form-field")(7, "input", 8);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 9);
    \u0275\u0275text(10, "Trigger name is required");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("error", ctx_r0.form.name().invalid() && ctx_r0.form.name().touched());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 5, "COMMON.FIELD_NAME"));
    \u0275\u0275advance(5);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(8, 7, "COMMON.FIELD_NAME"))("formField", ctx_r0.form.name);
    \u0275\u0275control();
  }
}
function TriggerFormComponent_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "label", 10);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "textarea", 11);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "COMMON.FIELD_DESCRIPTION"));
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(6, 5, "COMMON.FIELD_DESCRIPTION"))("formField", ctx_r0.form.description);
    \u0275\u0275control();
  }
}
function TriggerFormComponent_Conditional_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4)(1, "settings-toggle", 12);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("label", \u0275\u0275pipeBind1(2, 2, "TRIGGERS.ENABLE_WEBHOOK"))("formField", ctx_r0.form.enable_webhook);
    \u0275\u0275control();
  }
}
function TriggerFormComponent_Conditional_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "label", 13);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "a-counter", 14);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("error", ctx_r0.form.name().invalid() && ctx_r0.form.name().touched());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 8, "TRIGGERS.DEBOUNCE_PERIOD"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("formField", ctx_r0.form.debounce_period)("min", 0)("step", 100)("max", 24 * 60 * 60)("render_fn", ctx_r0.render_debounce);
    \u0275\u0275control();
  }
}
function TriggerFormComponent_Conditional_1_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "label", 15);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field", 16)(5, "app-select", 17);
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(6, "app-option", 18);
    \u0275\u0275text(7, "GET");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "app-option", 19);
    \u0275\u0275text(9, "POST");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "app-option", 20);
    \u0275\u0275text(11, "PUT");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "app-option", 21);
    \u0275\u0275text(13, "PATCH");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "app-option", 22);
    \u0275\u0275text(15, "DELETE");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "TRIGGERS.SUPPORTED_METHODS"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("formField", ctx_r0.form.supported_methods);
    \u0275\u0275control();
  }
}
function TriggerFormComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "form", 2);
    \u0275\u0275listener("submit", function TriggerFormComponent_Conditional_1_Template_form_submit_0_listener($event) {
      return $event.preventDefault();
    });
    \u0275\u0275conditionalCreate(1, TriggerFormComponent_Conditional_1_Conditional_1_Template, 11, 9, "div", 3);
    \u0275\u0275conditionalCreate(2, TriggerFormComponent_Conditional_1_Conditional_2_Template, 7, 7, "div", 3);
    \u0275\u0275conditionalCreate(3, TriggerFormComponent_Conditional_1_Conditional_3_Template, 3, 4, "div", 4);
    \u0275\u0275elementStart(4, "div", 5);
    \u0275\u0275conditionalCreate(5, TriggerFormComponent_Conditional_1_Conditional_5_Template, 5, 10, "div", 3);
    \u0275\u0275conditionalCreate(6, TriggerFormComponent_Conditional_1_Conditional_6_Template, 16, 4, "div", 3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form.name ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form.description ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form.enable_webhook ? 3 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.formModel().enable_webhook && ctx_r0.form.debounce_period ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.formModel().enable_webhook && ctx_r0.form.supported_methods ? 6 : -1);
  }
}
var TriggerFormComponent = class _TriggerFormComponent {
  _dialog_ref = inject(DialogRef);
  _data = inject(DIALOG_DATA);
  _name = "TRIGGERS";
  event = new EventEmitter();
  formModel = signal(
    generateTriggerFormModel(this._data.item),
    ...ngDevMode ? [{ debugName: "formModel" }] : (
      /* istanbul ignore next */
      []
    )
  );
  form = form(this.formModel, applyTriggerFormSchema);
  validation = signal(
    "",
    ...ngDevMode ? [{ debugName: "validation" }] : (
      /* istanbul ignore next */
      []
    )
  );
  loading = signal(
    null,
    ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  heading = signal(
    "",
    ...ngDevMode ? [{ debugName: "heading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  render_debounce = (v) => `${v} ms`;
  constructor() {
    onSaveHotkey(() => this.submit());
  }
  ngOnInit() {
    const item = this._data.item;
    const edit = !!item.id;
    this.heading.set(i18n(`${this._name}.${edit ? "EDIT" : "NEW"}`));
  }
  async submit() {
    await submitFormDialog(this.form, {
      loading: this.loading,
      validation: this.validation,
      event: this.event,
      close: () => this._dialog_ref.close()
    }, `${this._name}.`, () => ACTIONS.triggers.save(mergeFormItem(this._data.item, this.formModel())));
  }
  static \u0275fac = function TriggerFormComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TriggerFormComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TriggerFormComponent, selectors: [["trigger-form"]], outputs: { event: "event" }, decls: 2, vars: 4, consts: [[3, "validationChange", "save", "validation", "heading", "loading"], ["trigger", "", 1, "flex", "w-xl", "max-w-[calc(100vw-4rem)]", "flex-col"], ["trigger", "", 1, "flex", "w-xl", "max-w-[calc(100vw-4rem)]", "flex-col", 3, "submit"], [1, "field"], [1, "field", "mb-4", "w-[calc(50%-0.75rem)]"], [1, "flex", "items-center", "space-x-4"], ["for", "trigger-name"], ["aria-hidden", "true"], ["id", "trigger-name", 3, "placeholder", "formField"], ["error", ""], ["for", "description"], ["id", "description", 3, "placeholder", "formField"], [3, "label", "formField"], ["for", "debounce-period", "id", "debounce-period-label"], ["inputId", "debounce-period", "role", "group", "aria-labelledby", "debounce-period-label", 3, "formField", "min", "step", "max", "render_fn"], ["for", "methods", "id", "methods-label"], [1, "no-subscript"], ["multiple", "", "id", "methods", "aria-labelledby", "methods-label", 3, "formField"], ["value", "GET"], ["value", "POST"], ["value", "PUT"], ["value", "PATCH"], ["value", "DELETE"]], template: function TriggerFormComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "fullscreen-modal-shell", 0);
      \u0275\u0275twoWayListener("validationChange", function TriggerFormComponent_Template_fullscreen_modal_shell_validationChange_0_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.validation, $event) || (ctx.validation = $event);
        return $event;
      });
      \u0275\u0275listener("save", function TriggerFormComponent_Template_fullscreen_modal_shell_save_0_listener() {
        return ctx.submit();
      });
      \u0275\u0275conditionalCreate(1, TriggerFormComponent_Conditional_1_Template, 7, 5, "form", 1);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275twoWayProperty("validation", ctx.validation);
      \u0275\u0275property("heading", ctx.heading())("loading", ctx.loading());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.form ? 1 : -1);
    }
  }, dependencies: [
    OptionComponent,
    SelectComponent,
    FormFieldComponent,
    FormField,
    CounterComponent,
    SettingsToggleComponent,
    FullscreenModalShellComponent,
    TranslatePipe
  ], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TriggerFormComponent, [{
    type: Component,
    args: [{ selector: "trigger-form", template: `
        <fullscreen-modal-shell
            [(validation)]="validation"
            [heading]="heading()"
            [loading]="loading()"
            (save)="submit()"
        >
            @if (form) {
                <form
                    trigger
                    class="flex w-xl max-w-[calc(100vw-4rem)] flex-col"
                    (submit)="$event.preventDefault()"
                >
                    @if (form.name) {
                        <div class="field">
                            <label
                                for="trigger-name"
                                [class.error]="
                                    form.name().invalid() &&
                                    form.name().touched()
                                "
                            >
                                {{ 'COMMON.FIELD_NAME' | translate
                                }}<span aria-hidden="true">*</span>
                            </label>
                            <app-form-field>
                                <input
                                    [placeholder]="
                                        'COMMON.FIELD_NAME' | translate
                                    "
                                    id="trigger-name"
                                    [formField]="form.name"
                                />
                                <div error>Trigger name is required</div>
                            </app-form-field>
                        </div>
                    }
                    @if (form.description) {
                        <div class="field">
                            <label for="description">{{
                                'COMMON.FIELD_DESCRIPTION' | translate
                            }}</label>
                            <app-form-field>
                                <textarea
                                    [placeholder]="
                                        'COMMON.FIELD_DESCRIPTION' | translate
                                    "
                                    id="description"
                                    [formField]="form.description"
                                ></textarea>
                            </app-form-field>
                        </div>
                    }
                    @if (form.enable_webhook) {
                        <div class="field mb-4 w-[calc(50%-0.75rem)]">
                            <settings-toggle
                                [label]="'TRIGGERS.ENABLE_WEBHOOK' | translate"
                                [formField]="form.enable_webhook"
                            />
                        </div>
                    }
                    <div class="flex items-center space-x-4">
                        @if (
                            formModel().enable_webhook && form.debounce_period
                        ) {
                            <div class="field">
                                <label
                                    for="debounce-period"
                                    id="debounce-period-label"
                                    [class.error]="
                                        form.name().invalid() &&
                                        form.name().touched()
                                    "
                                >
                                    {{ 'TRIGGERS.DEBOUNCE_PERIOD' | translate }}
                                </label>
                                <a-counter
                                    inputId="debounce-period"
                                    role="group"
                                    aria-labelledby="debounce-period-label"
                                    [formField]="form.debounce_period"
                                    [min]="0"
                                    [step]="100"
                                    [max]="24 * 60 * 60"
                                    [render_fn]="render_debounce"
                                />
                            </div>
                        }
                        @if (
                            formModel().enable_webhook && form.supported_methods
                        ) {
                            <div class="field">
                                <label for="methods" id="methods-label">
                                    {{
                                        'TRIGGERS.SUPPORTED_METHODS' | translate
                                    }}
                                </label>
                                <app-form-field class="no-subscript">
                                    <app-select
                                        multiple
                                        id="methods"
                                        aria-labelledby="methods-label"
                                        [formField]="form.supported_methods"
                                    >
                                        <app-option value="GET">GET</app-option>
                                        <app-option value="POST"
                                            >POST</app-option
                                        >
                                        <app-option value="PUT">PUT</app-option>
                                        <app-option value="PATCH"
                                            >PATCH</app-option
                                        >
                                        <app-option value="DELETE"
                                            >DELETE</app-option
                                        >
                                    </app-select>
                                </app-form-field>
                            </div>
                        }
                    </div>
                </form>
            }
        </fullscreen-modal-shell>
    `, imports: [
      OptionComponent,
      SelectComponent,
      FormFieldComponent,
      FormField,
      CounterComponent,
      SettingsToggleComponent,
      TranslatePipe,
      FullscreenModalShellComponent
    ] }]
  }], () => [], { event: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TriggerFormComponent, { className: "TriggerFormComponent", filePath: "src/app/triggers/trigger-form.component.ts", lineNumber: 170 });
})();
export {
  TriggerFormComponent
};
//# debugId=d7c4e448-ba32-518f-bd9a-16776193988c
//# sourceMappingURL=chunk-GWCDXTKD.js.map
