import {
  FormFieldComponent
} from "./chunk-725DFMI6.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NG_VALUE_ACCESSOR,
  NgControlStatus,
  NgModel
} from "./chunk-ZLNYX3MW.js";
import {
  TranslatePipe
} from "./chunk-GKLOLKFG.js";
import {
  IconComponent
} from "./chunk-C53DEHYR.js";
import {
  Component,
  Input,
  forwardRef,
  input,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵconditionalCreate,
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
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-SS35FG4L.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// src/app/ui/custom-fields/object-list-field.component.ts
function ObjectListFieldComponent_Conditional_0_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const field_r2 = ctx.$implicit;
    const \u0275$index_7_r3 = ctx.$index;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275attribute("name", field_r2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.labelOf(\u0275$index_7_r3), " ");
  }
}
function ObjectListFieldComponent_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275repeaterCreate(1, ObjectListFieldComponent_Conditional_0_Conditional_1_For_2_Template, 2, 2, "div", 8, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275element(3, "div", 9);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.fields());
  }
}
function ObjectListFieldComponent_Conditional_0_For_3_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 10)(1, "app-form-field")(2, "input", 12);
    \u0275\u0275controlCreate();
    \u0275\u0275listener("ngModelChange", function ObjectListFieldComponent_Conditional_0_For_3_For_2_Template_input_ngModelChange_2_listener($event) {
      const field_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const \u0275$index_13_r8 = \u0275\u0275nextContext().$index;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.updateField(\u0275$index_13_r8, field_r7, $event));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const field_r7 = ctx.$implicit;
    const \u0275$index_16_r9 = ctx.$index;
    const ctx_r9 = \u0275\u0275nextContext();
    const item_r11 = ctx_r9.$implicit;
    const \u0275$index_13_r8 = ctx_r9.$index;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("name", field_r7);
    \u0275\u0275advance(2);
    \u0275\u0275property("name", field_r7)("placeholder", ctx_r3.labelOf(\u0275$index_16_r9))("disabled", ctx_r3.disabled())("ngModel", item_r11[field_r7]);
    \u0275\u0275attribute("aria-label", ctx_r3.labelOf(\u0275$index_16_r9) + " " + (\u0275$index_13_r8 + 1));
    \u0275\u0275control();
  }
}
function ObjectListFieldComponent_Conditional_0_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275repeaterCreate(1, ObjectListFieldComponent_Conditional_0_For_3_For_2_Template, 3, 6, "div", 10, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementStart(3, "button", 11);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275listener("click", function ObjectListFieldComponent_Conditional_0_For_3_Template_button_click_3_listener() {
      const \u0275$index_13_r8 = \u0275\u0275restoreView(_r5).$index;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.removeRow(\u0275$index_13_r8));
    });
    \u0275\u0275elementStart(5, "icon");
    \u0275\u0275text(6, "delete");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const \u0275$index_13_r8 = ctx.$index;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.fields());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r3.disabled());
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(4, 2, "COMMON.DELETE") + ": " + (\u0275$index_13_r8 + 1));
  }
}
function ObjectListFieldComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275conditionalCreate(1, ObjectListFieldComponent_Conditional_0_Conditional_1_Template, 4, 0, "div", 1);
    \u0275\u0275repeaterCreate(2, ObjectListFieldComponent_Conditional_0_For_3_Template, 7, 4, "div", 2, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementStart(4, "div", 3)(5, "button", 4);
    \u0275\u0275listener("click", function ObjectListFieldComponent_Conditional_0_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.addRow());
    });
    \u0275\u0275elementStart(6, "div", 5)(7, "icon", 6);
    \u0275\u0275text(8, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 7);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.active_list().length ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.active_list());
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r3.disabled());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 3, "COMMON.NEW_ITEM"), " ");
  }
}
var ObjectListFieldComponent = class _ObjectListFieldComponent {
  /** List of fields that can be populated for each object */
  fields = input(
    void 0,
    ...ngDevMode ? [{ debugName: "fields" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Optional display labels, in the same order as `fields` */
  labels = input(
    [],
    ...ngDevMode ? [{ debugName: "labels" }] : (
      /* istanbul ignore next */
      []
    )
  );
  disabled = signal(
    false,
    ...ngDevMode ? [{ debugName: "disabled" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** List of objects */
  active_list = signal(
    [],
    ...ngDevMode ? [{ debugName: "active_list" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Form control on change handler */
  _onChange;
  /** Form control on touch handler */
  _onTouch;
  /** Display label of the field at this index */
  labelOf(index) {
    return this.labels()[index] || this.fields()[index];
  }
  /** Add a new item the the active list */
  addRow() {
    if (this.disabled())
      return;
    this.active_list.update((list) => [...list, {}]);
    this.setValue(this.active_list());
  }
  /**
   * Remove item from the active list
   * @param index Index of the item to remove
   */
  removeRow(index) {
    if (this.disabled())
      return;
    this.active_list.update((list) => list.filter((_, item_index) => item_index !== index));
    this.setValue(this.active_list());
  }
  /**
   * Set a field on one item. Emits a new list with a new item, so the
   * parent's objects are never changed in place.
   */
  updateField(index, field, value) {
    if (this.disabled())
      return;
    this.active_list.update((list) => list.map((item, item_index) => item_index === index ? __spreadProps(__spreadValues({}, item), { [field]: value }) : item));
    this.setValue(this.active_list());
  }
  /**
   * Update the form field value
   * @param new_value New value to set on the form field
   */
  setValue(new_value) {
    if (this.disabled())
      return;
    if (this._onChange) {
      this._onChange(new_value);
    }
    this._onTouch?.(new_value);
  }
  /**
   * Update local value when form control value is changed
   * @param value The new value for the component
   */
  writeValue(value) {
    this.active_list.set(value || []);
  }
  /**
   * Registers a callback function that is called when the
   * control's value changes in the UI.
   * @param fn The callback function to register
   */
  registerOnChange(fn) {
    this._onChange = fn;
  }
  /**
   * Registers a callback function is called by the forms
   * API on initialization to update the form model on blur.
   * @param fn The callback function to register
   */
  registerOnTouched(fn) {
    this._onTouch = fn;
  }
  setDisabledState(disabled) {
    this.disabled.set(disabled);
  }
  static \u0275fac = function ObjectListFieldComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ObjectListFieldComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ObjectListFieldComponent, selectors: [["object-list-field"]], inputs: { fields: [1, "fields"], labels: [1, "labels"] }, features: [\u0275\u0275ProvidersFeature([
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => _ObjectListFieldComponent),
      multi: true
    }
  ])], decls: 1, vars: 1, consts: [[1, "object-list"], [1, "header", "row", "h-6", "text-sm"], [1, "row"], [1, "row", "h-10", "text-center"], ["btn", "", "type", "button", 1, "w-full", 3, "click", "disabled"], [1, "contents"], [1, "text-2xl"], [1, "text"], [1, "field", "capitalize"], [1, "w-10"], [1, "field"], ["type", "button", "icon", "", "ripple", "", "type", "button", 1, "border-error", "text-error", "h-12", "w-12", "rounded-sm", "border", 3, "click", "disabled"], [3, "ngModelChange", "name", "placeholder", "disabled", "ngModel"]], template: function ObjectListFieldComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, ObjectListFieldComponent_Conditional_0_Template, 12, 5, "div", 0);
    }
    if (rf & 2) {
      \u0275\u0275conditional(ctx.fields() && ctx.fields().length ? 0 : -1);
    }
  }, dependencies: [FormFieldComponent, IconComponent, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, TranslatePipe], styles: ["\n[_nghost-%COMP%], \napp-form-field[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.row[_ngcontent-%COMP%] {\n  display: flex;\n  width: 100%;\n  height: 3.5em;\n}\n.row[_ngcontent-%COMP%]    > *[_ngcontent-%COMP%] {\n  margin: 0 0.25em;\n}\n.row[_ngcontent-%COMP%]    > *[_ngcontent-%COMP%]:first-child {\n  margin-left: 0;\n}\n.row[_ngcontent-%COMP%]    > *[_ngcontent-%COMP%]:last-child {\n  margin-right: 0;\n}\n.header[_ngcontent-%COMP%]    > *[_ngcontent-%COMP%] {\n  padding: 0 0.5em;\n}\n.field[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 1px;\n}\nbutton[_ngcontent-%COMP%]   .contents[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n}\n/*# sourceMappingURL=object-list-field.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ObjectListFieldComponent, [{
    type: Component,
    args: [{ selector: "object-list-field", template: `
        @if (fields() && fields().length) {
            <div class="object-list">
                @if (active_list().length) {
                    <div class="header row h-6 text-sm">
                        @for (field of fields(); track field; let i = $index) {
                            <div class="field capitalize" [attr.name]="field">
                                {{ labelOf(i) }}
                            </div>
                        }
                        <div class="w-10"></div>
                    </div>
                }
                @for (item of active_list(); track $index; let row = $index) {
                    <div class="row">
                        @for (field of fields(); track field; let i = $index) {
                            <div class="field" [attr.name]="field">
                                <app-form-field>
                                    <input
                                        [name]="field"
                                        [placeholder]="labelOf(i)"
                                        [attr.aria-label]="
                                            labelOf(i) + ' ' + (row + 1)
                                        "
                                        [disabled]="disabled()"
                                        [ngModel]="item[field]"
                                        (ngModelChange)="
                                            updateField(row, field, $event)
                                        "
                                    />
                                </app-form-field>
                            </div>
                        }
                        <button
                            type="button"
                            icon
                            ripple
                            type="button"
                            class="border-error text-error h-12 w-12 rounded-sm border"
                            [disabled]="disabled()"
                            (click)="removeRow(row)"
                            [attr.aria-label]="
                                ('COMMON.DELETE' | translate) + ': ' + (row + 1)
                            "
                        >
                            <icon>delete</icon>
                        </button>
                    </div>
                }
                <div class="row h-10 text-center">
                    <button
                        btn
                        type="button"
                        class="w-full"
                        [disabled]="disabled()"
                        (click)="addRow()"
                    >
                        <div class="contents">
                            <icon class="text-2xl">add</icon>
                            <div class="text">
                                {{ 'COMMON.NEW_ITEM' | translate }}
                            </div>
                        </div>
                    </button>
                </div>
            </div>
        }
    `, providers: [
      {
        provide: NG_VALUE_ACCESSOR,
        useExisting: forwardRef(() => ObjectListFieldComponent),
        multi: true
      }
    ], imports: [FormFieldComponent, IconComponent, TranslatePipe, FormsModule], styles: ["/* angular:styles/component:css;2243729e08089626;/home/runner/work/backoffice/backoffice/src/app/ui/custom-fields/object-list-field.component.ts */\n:host,\napp-form-field {\n  width: 100%;\n}\n.row {\n  display: flex;\n  width: 100%;\n  height: 3.5em;\n}\n.row > * {\n  margin: 0 0.25em;\n}\n.row > *:first-child {\n  margin-left: 0;\n}\n.row > *:last-child {\n  margin-right: 0;\n}\n.header > * {\n  padding: 0 0.5em;\n}\n.field {\n  flex: 1;\n  min-width: 1px;\n}\nbutton .contents {\n  display: flex;\n  align-items: center;\n}\n/*# sourceMappingURL=object-list-field.component.css.map */\n"] }]
  }], null, { fields: [{ type: Input, args: [{ isSignal: true, alias: "fields", required: false }] }], labels: [{ type: Input, args: [{ isSignal: true, alias: "labels", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ObjectListFieldComponent, { className: "ObjectListFieldComponent", filePath: "src/app/ui/custom-fields/object-list-field.component.ts", lineNumber: 132 });
})();

export {
  ObjectListFieldComponent
};
//# debugId=303acebb-5cec-520d-9e12-1cfa936e4bd4
//# sourceMappingURL=chunk-5NXHWPPB.js.map
