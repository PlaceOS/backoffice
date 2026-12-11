import {
  ChipListComponent
} from "./chunk-ZAXZ4DRP.js";
import "./chunk-2HJAZUDD.js";
import {
  mergeFormItem,
  onSaveHotkey,
  submitFormDialog
} from "./chunk-IFNZVD6E.js";
import {
  FullscreenModalShellComponent
} from "./chunk-OOKBLIEQ.js";
import {
  ACTIONS
} from "./chunk-GTILL4AV.js";
import "./chunk-DWMNO4ZV.js";
import {
  isValidUrl
} from "./chunk-WKU6NAJG.js";
import "./chunk-45KSUBOM.js";
import "./chunk-Y2UOAXSI.js";
import "./chunk-WIHPRHYB.js";
import "./chunk-S4NRG6RF.js";
import "./chunk-PSR4VOPT.js";
import "./chunk-J7UIOKFA.js";
import {
  isSubsystemUser
} from "./chunk-674OWQVH.js";
import "./chunk-7N2XFDVP.js";
import "./chunk-TCQX5TOL.js";
import "./chunk-PFBYCF3F.js";
import "./chunk-YNFKVV43.js";
import {
  authority
} from "./chunk-LH7DXEKG.js";
import "./chunk-OTF7M54K.js";
import {
  SettingsToggleComponent
} from "./chunk-FUSOOTTD.js";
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
  disabled,
  email,
  form,
  required,
  validate
} from "./chunk-AY4XICOG.js";
import "./chunk-XTSGXPDQ.js";
import "./chunk-3NHYYNWQ.js";
import {
  DIALOG_DATA,
  DialogRef
} from "./chunk-VVR274MA.js";
import {
  TranslatePipe
} from "./chunk-CNGRJMBM.js";
import {
  i18n
} from "./chunk-BLBVFKTN.js";
import {
  domains_exports
} from "./chunk-SGELKTWT.js";
import {
  orThrowPage
} from "./chunk-WBNSBJJ6.js";
import "./chunk-RLM3T7XG.js";
import {
  IconComponent
} from "./chunk-QIIGN5M4.js";
import "./chunk-MPVATYYR.js";
import "./chunk-YKSJMJQR.js";
import "./chunk-MYWDYMDC.js";
import "./chunk-2566FKCY.js";
import "./chunk-A5R57BAV.js";
import {
  Component,
  EventEmitter,
  Output,
  computed,
  effect,
  inject,
  resource,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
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
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-T5QDWZ72.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// src/app/users/users.utilities.ts
function generateUserFormModel(user) {
  return {
    authority_id: user?.authority_id || "",
    first_name: user?.first_name || user?.name || "",
    last_name: user?.last_name || "",
    email: user?.email || "",
    staff_id: user?.staff_id || "",
    support: user?.support || false,
    sys_admin: user?.sys_admin || false,
    // A new user is locatable, as in 6.x
    locatable: user?.id ? !!user.locatable : true,
    groups: user?.groups || [],
    password: "",
    confirm_password: "",
    card_number: user?.card_number || "",
    image: user?.image || ""
  };
}
function userFormSchema(user, lock_authority = false) {
  return (path) => {
    required(path.authority_id);
    required(path.first_name);
    required(path.last_name);
    required(path.email);
    email(path.email);
    required(path.password, {
      when() {
        return !user?.id;
      }
    });
    validate(
      path.confirm_password,
      ({ value, valueOf }) => valueOf(path.password) !== value() ? { kind: "match", message: "Passwords must match" } : void 0
    );
    validate(
      path.image,
      ({ value }) => isValidUrl(value()) ? void 0 : { kind: "url", message: "Invalid URL" }
    );
    disabled(path.authority_id, () => !!user?.id || lock_authority);
    disabled(path.email, () => !!user?.id);
  };
}

// src/app/users/user-form.component.ts
function UserFormComponent_Conditional_1_For_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const domain_r1 = ctx.$implicit;
    \u0275\u0275property("value", domain_r1.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", domain_r1.name, " ");
  }
}
function UserFormComponent_Conditional_1_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "label", 12);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementStart(4, "span", 13);
    \u0275\u0275text(5, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "app-form-field")(7, "input", 14);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 15);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("error", ctx_r1.form.first_name().invalid() && ctx_r1.form.first_name().touched());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 6, "USERS.FIRST_NAME"));
    \u0275\u0275advance(5);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(8, 8, "USERS.FIRST_NAME"))("formField", ctx_r1.form.first_name);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 10, "USERS.FIRST_NAME_REQUIRED"), " ");
  }
}
function UserFormComponent_Conditional_1_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "label", 16);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementStart(4, "span", 13);
    \u0275\u0275text(5, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "app-form-field")(7, "input", 17);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 15);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 4, "USERS.LAST_NAME"));
    \u0275\u0275advance(5);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(8, 6, "USERS.LAST_NAME"))("formField", ctx_r1.form.last_name);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 8, "USERS.LAST_NAME_REQUIRED"), " ");
  }
}
function UserFormComponent_Conditional_1_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "label", 18);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementStart(4, "span", 13);
    \u0275\u0275text(5, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "app-form-field")(7, "input", 19);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 15);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("error", ctx_r1.form.email().invalid() && ctx_r1.form.email().touched());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 6, "COMMON.FIELD_EMAIL"));
    \u0275\u0275advance(5);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(8, 8, "COMMON.FIELD_EMAIL"))("formField", ctx_r1.form.email);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 10, "USERS.EMAIL_REQUIRED"), " ");
  }
}
function UserFormComponent_Conditional_1_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "label", 20);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "input", 21);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 3, "USERS.STAFF_ID"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(6, 5, "USERS.STAFF_ID"))("formField", ctx_r1.form.staff_id);
    \u0275\u0275control();
  }
}
function UserFormComponent_Conditional_1_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "label", 22);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "input", 23);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 3, "USERS.STAFF_CARD"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(6, 5, "USERS.STAFF_CARD"))("formField", ctx_r1.form.card_number);
    \u0275\u0275control();
  }
}
function UserFormComponent_Conditional_1_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "settings-toggle", 10);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("label", \u0275\u0275pipeBind1(1, 2, "USERS.ROLE_SUPPORT"))("formField", ctx_r1.form.support);
    \u0275\u0275control();
  }
}
function UserFormComponent_Conditional_1_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "settings-toggle", 10);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("label", \u0275\u0275pipeBind1(1, 2, "USERS.ROLE_ADMIN"))("formField", ctx_r1.form.sys_admin);
    \u0275\u0275control();
  }
}
function UserFormComponent_Conditional_1_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "label", 24);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "input", 25);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 26);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275listener("click", function UserFormComponent_Conditional_1_Conditional_21_Template_button_click_7_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.show_password.set(!ctx_r1.show_password());
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(9, "icon");
    \u0275\u0275text(10, "visibility");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 15);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("error", ctx_r1.form.password().invalid() && ctx_r1.form.password().touched());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 9, "COMMON.PASSWORD"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("type", ctx_r1.show_password() ? "text" : "password")("placeholder", \u0275\u0275pipeBind1(6, 11, "COMMON.PASSWORD"))("formField", ctx_r1.form.password);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(8, 13, "COMMON.PASSWORD_TOGGLE"))("aria-pressed", ctx_r1.show_password());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 15, "USERS.PASSWORD_REQUIRED"), " ");
  }
}
function UserFormComponent_Conditional_1_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "label", 27);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "input", 28);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 26);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275listener("click", function UserFormComponent_Conditional_1_Conditional_22_Template_button_click_7_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.show_confirm.set(!ctx_r1.show_confirm());
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(9, "icon");
    \u0275\u0275text(10, "visibility");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 15);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("error", ctx_r1.form.confirm_password().invalid() && ctx_r1.form.confirm_password().touched());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 9, "USERS.PASSWORD_CONFIRM"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("type", ctx_r1.show_confirm() ? "text" : "password")("placeholder", \u0275\u0275pipeBind1(6, 11, "USERS.PASSWORD_CONFIRM"))("formField", ctx_r1.form.confirm_password);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(8, 13, "COMMON.PASSWORD_TOGGLE"))("aria-pressed", ctx_r1.show_confirm());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 15, "USERS.PASSWORDS_MATCH"), " ");
  }
}
function UserFormComponent_Conditional_1_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "label", 29);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field", 30)(5, "app-chip-list", 31);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("error", ctx_r1.form.groups().invalid() && ctx_r1.form.groups().touched());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 6, "USERS.FIELD_GROUPS"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(6, 8, "USERS.FIELD_GROUPS"))("formField", ctx_r1.form.groups);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(7, 10, "USERS.FIELD_GROUPS"));
    \u0275\u0275control();
  }
}
function UserFormComponent_Conditional_1_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "label", 32);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "input", 33);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 15);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("error", ctx_r1.form.image().invalid() && ctx_r1.form.image().touched());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 6, "USERS.IMAGE"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(6, 8, "USERS.IMAGE"))("formField", ctx_r1.form.image);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 10, "USERS.IMAGE_INVALID"), " ");
  }
}
function UserFormComponent_Conditional_1_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "settings-toggle", 11);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("formField", ctx_r1.form.locatable)("label", \u0275\u0275pipeBind1(1, 2, "USERS.LOCATABLE"));
    \u0275\u0275control();
  }
}
function UserFormComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "form", 2);
    \u0275\u0275listener("submit", function UserFormComponent_Conditional_1_Template_form_submit_0_listener($event) {
      return $event.preventDefault();
    });
    \u0275\u0275elementStart(1, "div", 3)(2, "label", 4);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "app-form-field", 5)(6, "app-select", 6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275repeaterCreate(8, UserFormComponent_Conditional_1_For_9_Template, 2, 2, "app-option", 7, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 8);
    \u0275\u0275conditionalCreate(11, UserFormComponent_Conditional_1_Conditional_11_Template, 12, 12, "div", 3);
    \u0275\u0275conditionalCreate(12, UserFormComponent_Conditional_1_Conditional_12_Template, 12, 10, "div", 3);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(13, UserFormComponent_Conditional_1_Conditional_13_Template, 12, 12, "div", 3);
    \u0275\u0275elementStart(14, "div", 8);
    \u0275\u0275conditionalCreate(15, UserFormComponent_Conditional_1_Conditional_15_Template, 7, 7, "div", 3);
    \u0275\u0275conditionalCreate(16, UserFormComponent_Conditional_1_Conditional_16_Template, 7, 7, "div", 3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 9);
    \u0275\u0275conditionalCreate(18, UserFormComponent_Conditional_1_Conditional_18_Template, 2, 4, "settings-toggle", 10);
    \u0275\u0275conditionalCreate(19, UserFormComponent_Conditional_1_Conditional_19_Template, 2, 4, "settings-toggle", 10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 8);
    \u0275\u0275conditionalCreate(21, UserFormComponent_Conditional_1_Conditional_21_Template, 14, 17, "div", 3);
    \u0275\u0275conditionalCreate(22, UserFormComponent_Conditional_1_Conditional_22_Template, 14, 17, "div", 3);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(23, UserFormComponent_Conditional_1_Conditional_23_Template, 8, 12, "div", 3);
    \u0275\u0275conditionalCreate(24, UserFormComponent_Conditional_1_Conditional_24_Template, 10, 12, "div", 3);
    \u0275\u0275conditionalCreate(25, UserFormComponent_Conditional_1_Conditional_25_Template, 2, 4, "settings-toggle", 11);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 15, "DOMAINS.SINGULAR"));
    \u0275\u0275advance(3);
    \u0275\u0275property("formField", ctx_r1.form.authority_id)("placeholder", \u0275\u0275pipeBind1(7, 17, "ADMIN.SELECT_DOMAIN"));
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.domain_list());
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.form.first_name ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.form.last_name ? 12 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.form.email ? 13 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.form.staff_id ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.form.card_number ? 16 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.form.support && !ctx_r1.isSubsystemUser() ? 18 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.form.sys_admin && !ctx_r1.isSubsystemUser() ? 19 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.form.staff_id ? 21 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.form.confirm_password ? 22 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.form.groups && !ctx_r1.isSubsystemUser() ? 23 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.form.image ? 24 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.form.locatable ? 25 : -1);
  }
}
var UserFormComponent = class _UserFormComponent {
  isSubsystemUser = isSubsystemUser;
  _dialog_ref = inject(DialogRef);
  _data = inject(DIALOG_DATA);
  _name = "USERS";
  event = new EventEmitter();
  formModel = signal(
    generateUserFormModel(this._data.item),
    ...ngDevMode ? [{ debugName: "formModel" }] : (
      /* istanbul ignore next */
      []
    )
  );
  form = form(this.formModel, userFormSchema(this._data.item, isSubsystemUser()));
  loading = signal(
    null,
    ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  heading = i18n(`${this._name}.${this._data.item.id ? "EDIT" : "NEW"}`);
  /** Whether password should be visible in plaintext */
  show_password = signal(
    false,
    ...ngDevMode ? [{ debugName: "show_password" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Whether password confirm should be visible in plaintext */
  show_confirm = signal(
    false,
    ...ngDevMode ? [{ debugName: "show_confirm" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** List of available domains */
  _domain_list = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_domain_list" } : (
    /* istanbul ignore next */
    {}
  )), { loader: async ({ abortSignal }) => isSubsystemUser() ? [authority()].filter(Boolean) : (await domains_exports.query({}, { signal: abortSignal }).then(orThrowPage)).data }));
  domain_list = computed(
    () => this._domain_list.value() || [],
    ...ngDevMode ? [{ debugName: "domain_list" }] : (
      /* istanbul ignore next */
      []
    )
  );
  constructor() {
    onSaveHotkey(() => this.submit());
    effect(() => {
      const domains = this.domain_list();
      if (!this.formModel().authority_id && domains[0]) {
        this.formModel.update((value) => __spreadProps(__spreadValues({}, value), {
          authority_id: domains[0].id
        }));
      }
    });
  }
  async submit() {
    await submitFormDialog(this.form, {
      loading: this.loading,
      event: this.event,
      close: () => this._dialog_ref.close()
    }, `${this._name}.`, () => {
      const form_item = mergeFormItem(this._data.item, this.formModel(), [void 0, null, ""]);
      if (isSubsystemUser()) {
        for (const key of [
          "sys_admin",
          "support",
          "groups",
          "login_name"
        ])
          delete form_item[key];
        form_item.authority_id = authority()?.id;
      }
      return ACTIONS.users.save(form_item);
    });
  }
  static \u0275fac = function UserFormComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UserFormComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UserFormComponent, selectors: [["user-form"]], outputs: { event: "event" }, decls: 2, vars: 3, consts: [[3, "save", "heading", "loading"], ["user", "", 1, "flex", "flex-col"], ["user", "", 1, "flex", "flex-col", 3, "submit"], [1, "field"], ["for", "user-domain", "id", "user-domain-label"], [1, "h-12"], ["id", "user-domain", "aria-labelledby", "user-domain-label", 3, "formField", "placeholder"], [3, "value"], [1, "fieldset"], [1, "mb-4", "flex", "items-center", "space-x-4"], [1, "max-w-1/2", "flex-1", 3, "label", "formField"], [1, "mb-4", 3, "formField", "label"], ["for", "first-name"], ["aria-hidden", "true"], ["id", "first-name", 3, "placeholder", "formField"], ["error", ""], ["for", "last-name"], ["id", "last-name", 3, "placeholder", "formField"], ["for", "useremail"], ["id", "useremail", "type", "email", "spellcheck", "false", "autocomplete", "off", 3, "placeholder", "formField"], ["for", "staff-id"], ["id", "staff-id", 3, "placeholder", "formField"], ["for", "card-number"], ["id", "card-number", 3, "placeholder", "formField"], ["for", "new-password"], ["id", "new-password", "autocomplete", "new-password", 3, "type", "placeholder", "formField"], ["icon", "", "suffix", "", "type", "button", 3, "click"], ["for", "confirm-password"], ["id", "confirm-password", 3, "type", "placeholder", "formField"], ["for", "groups"], [1, "w-full"], ["inputId", "groups", 3, "placeholder", "formField"], ["for", "image"], ["id", "image", "spellcheck", "false", "autocapitalize", "none", 3, "placeholder", "formField"]], template: function UserFormComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "fullscreen-modal-shell", 0);
      \u0275\u0275listener("save", function UserFormComponent_Template_fullscreen_modal_shell_save_0_listener() {
        return ctx.submit();
      });
      \u0275\u0275conditionalCreate(1, UserFormComponent_Conditional_1_Template, 26, 19, "form", 1);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275property("heading", ctx.heading)("loading", ctx.loading());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.form ? 1 : -1);
    }
  }, dependencies: [
    OptionComponent,
    SelectComponent,
    FormFieldComponent,
    SettingsToggleComponent,
    FormField,
    ChipListComponent,
    IconComponent,
    FullscreenModalShellComponent,
    TranslatePipe
  ], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserFormComponent, [{
    type: Component,
    args: [{ selector: "user-form", template: `
        <fullscreen-modal-shell
            [heading]="heading"
            [loading]="loading()"
            (save)="submit()"
        >
            @if (form) {
                <form
                    user
                    class="flex flex-col"
                    (submit)="$event.preventDefault()"
                >
                    <div class="field">
                        <label for="user-domain" id="user-domain-label">{{
                            'DOMAINS.SINGULAR' | translate
                        }}</label>
                        <app-form-field class="h-12">
                            <app-select
                                id="user-domain"
                                aria-labelledby="user-domain-label"
                                [formField]="form.authority_id"
                                [placeholder]="
                                    'ADMIN.SELECT_DOMAIN' | translate
                                "
                            >
                                @for (domain of domain_list(); track domain) {
                                    <app-option [value]="domain.id">
                                        {{ domain.name }}
                                    </app-option>
                                }
                            </app-select>
                        </app-form-field>
                    </div>
                    <div class="fieldset">
                        @if (form.first_name) {
                            <div class="field">
                                <label
                                    for="first-name"
                                    [class.error]="
                                        form.first_name().invalid() &&
                                        form.first_name().touched()
                                    "
                                >
                                    {{ 'USERS.FIRST_NAME' | translate
                                    }}<span aria-hidden="true">*</span>
                                </label>
                                <app-form-field>
                                    <input
                                        id="first-name"
                                        [placeholder]="
                                            'USERS.FIRST_NAME' | translate
                                        "
                                        [formField]="form.first_name"
                                    />
                                    <div error>
                                        {{
                                            'USERS.FIRST_NAME_REQUIRED'
                                                | translate
                                        }}
                                    </div>
                                </app-form-field>
                            </div>
                        }
                        @if (form.last_name) {
                            <div class="field">
                                <label for="last-name"
                                    >{{ 'USERS.LAST_NAME' | translate
                                    }}<span aria-hidden="true">*</span>
                                </label>
                                <app-form-field>
                                    <input
                                        id="last-name"
                                        [placeholder]="
                                            'USERS.LAST_NAME' | translate
                                        "
                                        [formField]="form.last_name"
                                    />
                                    <div error>
                                        {{
                                            'USERS.LAST_NAME_REQUIRED'
                                                | translate
                                        }}
                                    </div>
                                </app-form-field>
                            </div>
                        }
                    </div>
                    @if (form.email) {
                        <div class="field">
                            <label
                                for="useremail"
                                [class.error]="
                                    form.email().invalid() &&
                                    form.email().touched()
                                "
                            >
                                {{ 'COMMON.FIELD_EMAIL' | translate
                                }}<span aria-hidden="true">*</span>
                            </label>
                            <app-form-field>
                                <input
                                    id="useremail"
                                    [placeholder]="
                                        'COMMON.FIELD_EMAIL' | translate
                                    "
                                    type="email"
                                    spellcheck="false"
                                    autocomplete="off"
                                    [formField]="form.email"
                                />
                                <div error>
                                    {{ 'USERS.EMAIL_REQUIRED' | translate }}
                                </div>
                            </app-form-field>
                        </div>
                    }
                    <div class="fieldset">
                        @if (form.staff_id) {
                            <div class="field">
                                <label for="staff-id"
                                    >{{ 'USERS.STAFF_ID' | translate }}
                                </label>
                                <app-form-field>
                                    <input
                                        id="staff-id"
                                        [placeholder]="
                                            'USERS.STAFF_ID' | translate
                                        "
                                        [formField]="form.staff_id"
                                    />
                                </app-form-field>
                            </div>
                        }
                        @if (form.card_number) {
                            <div class="field">
                                <label for="card-number"
                                    >{{ 'USERS.STAFF_CARD' | translate }}
                                </label>
                                <app-form-field>
                                    <input
                                        id="card-number"
                                        [placeholder]="
                                            'USERS.STAFF_CARD' | translate
                                        "
                                        [formField]="form.card_number"
                                    />
                                </app-form-field>
                            </div>
                        }
                    </div>
                    <div class="mb-4 flex items-center space-x-4">
                        @if (form.support && !isSubsystemUser()) {
                            <settings-toggle
                                class="max-w-1/2 flex-1"
                                [label]="'USERS.ROLE_SUPPORT' | translate"
                                [formField]="form.support"
                            />
                        }
                        @if (form.sys_admin && !isSubsystemUser()) {
                            <settings-toggle
                                class="max-w-1/2 flex-1"
                                [label]="'USERS.ROLE_ADMIN' | translate"
                                [formField]="form.sys_admin"
                            />
                        }
                    </div>
                    <div class="fieldset">
                        @if (form.staff_id) {
                            <div class="field">
                                <label
                                    for="new-password"
                                    [class.error]="
                                        form.password().invalid() &&
                                        form.password().touched()
                                    "
                                >
                                    {{ 'COMMON.PASSWORD' | translate }}
                                </label>
                                <app-form-field>
                                    <input
                                        id="new-password"
                                        autocomplete="new-password"
                                        [type]="
                                            show_password()
                                                ? 'text'
                                                : 'password'
                                        "
                                        [placeholder]="
                                            'COMMON.PASSWORD' | translate
                                        "
                                        [formField]="form.password"
                                    />
                                    <button
                                        icon
                                        suffix
                                        type="button"
                                        [attr.aria-label]="
                                            'COMMON.PASSWORD_TOGGLE' | translate
                                        "
                                        [attr.aria-pressed]="show_password()"
                                        (click)="
                                            show_password.set(!show_password());
                                            $event.stopPropagation()
                                        "
                                    >
                                        <icon>visibility</icon>
                                    </button>
                                    <div error>
                                        {{
                                            'USERS.PASSWORD_REQUIRED'
                                                | translate
                                        }}
                                    </div>
                                </app-form-field>
                            </div>
                        }
                        @if (form.confirm_password) {
                            <div class="field">
                                <label
                                    for="confirm-password"
                                    [class.error]="
                                        form.confirm_password().invalid() &&
                                        form.confirm_password().touched()
                                    "
                                >
                                    {{ 'USERS.PASSWORD_CONFIRM' | translate }}
                                </label>
                                <app-form-field>
                                    <input
                                        id="confirm-password"
                                        [type]="
                                            show_confirm() ? 'text' : 'password'
                                        "
                                        [placeholder]="
                                            'USERS.PASSWORD_CONFIRM' | translate
                                        "
                                        [formField]="form.confirm_password"
                                    />
                                    <button
                                        icon
                                        suffix
                                        type="button"
                                        [attr.aria-label]="
                                            'COMMON.PASSWORD_TOGGLE' | translate
                                        "
                                        [attr.aria-pressed]="show_confirm()"
                                        (click)="
                                            show_confirm.set(!show_confirm());
                                            $event.stopPropagation()
                                        "
                                    >
                                        <icon>visibility</icon>
                                    </button>
                                    <div error>
                                        {{
                                            'USERS.PASSWORDS_MATCH' | translate
                                        }}
                                    </div>
                                </app-form-field>
                            </div>
                        }
                    </div>
                    @if (form.groups && !isSubsystemUser()) {
                        <div class="field">
                            <label
                                for="groups"
                                [class.error]="
                                    form.groups().invalid() &&
                                    form.groups().touched()
                                "
                            >
                                {{ 'USERS.FIELD_GROUPS' | translate }}
                            </label>
                            <app-form-field class="w-full">
                                <app-chip-list
                                    inputId="groups"
                                    [attr.aria-label]="
                                        'USERS.FIELD_GROUPS' | translate
                                    "
                                    [placeholder]="
                                        'USERS.FIELD_GROUPS' | translate
                                    "
                                    [formField]="form.groups"
                                />
                            </app-form-field>
                        </div>
                    }
                    @if (form.image) {
                        <div class="field">
                            <label
                                for="image"
                                [class.error]="
                                    form.image().invalid() &&
                                    form.image().touched()
                                "
                            >
                                {{ 'USERS.IMAGE' | translate }}
                            </label>
                            <app-form-field>
                                <input
                                    id="image"
                                    [placeholder]="'USERS.IMAGE' | translate"
                                    spellcheck="false"
                                    autocapitalize="none"
                                    [formField]="form.image"
                                />
                                <div error>
                                    {{ 'USERS.IMAGE_INVALID' | translate }}
                                </div>
                            </app-form-field>
                        </div>
                    }
                    @if (form.locatable) {
                        <settings-toggle
                            [formField]="form.locatable"
                            [label]="'USERS.LOCATABLE' | translate"
                            class="mb-4"
                        />
                    }
                </form>
            }
        </fullscreen-modal-shell>
    `, imports: [
      OptionComponent,
      SelectComponent,
      FormFieldComponent,
      SettingsToggleComponent,
      FormField,
      TranslatePipe,
      ChipListComponent,
      IconComponent,
      FullscreenModalShellComponent
    ] }]
  }], () => [], { event: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UserFormComponent, { className: "UserFormComponent", filePath: "src/app/users/user-form.component.ts", lineNumber: 370 });
})();
export {
  UserFormComponent
};
//# debugId=a3651377-eeef-524c-97c0-4acf205f1ff5
//# sourceMappingURL=chunk-HYNANTXR.js.map
