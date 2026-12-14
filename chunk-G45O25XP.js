import {
  SimpleTableComponent
} from "./chunk-3DVJVAYC.js";
import "./chunk-YEE5WZYT.js";
import {
  ChipListComponent
} from "./chunk-A2KIR2TV.js";
import "./chunk-MPVBRWZL.js";
import {
  mergeFormItem,
  onSaveHotkey,
  submitFormDialog
} from "./chunk-4CCR6YDL.js";
import {
  FullscreenModalShellComponent
} from "./chunk-6I4MOTJB.js";
import "./chunk-MJKMSE2U.js";
import "./chunk-LNZW7QPO.js";
import {
  confirmAndRun
} from "./chunk-5MHTSNXM.js";
import "./chunk-TLCQIXCX.js";
import "./chunk-EBMIEMLI.js";
import {
  ProgressBarComponent
} from "./chunk-4CE4BPPS.js";
import {
  describeError
} from "./chunk-2ULLNPDE.js";
import "./chunk-3LEOF4YV.js";
import {
  notifyError
} from "./chunk-XCGD35EN.js";
import "./chunk-ZQCGAG5H.js";
import {
  newItem,
  toBody
} from "./chunk-GHADS22E.js";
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
  form,
  required
} from "./chunk-L2Q22MKN.js";
import "./chunk-ZLNYX3MW.js";
import "./chunk-4DP4D7UR.js";
import {
  DIALOG_DATA,
  Dialog,
  DialogRef
} from "./chunk-SPYPJVZM.js";
import {
  TranslatePipe
} from "./chunk-LOVYFBPX.js";
import {
  i18n
} from "./chunk-NH77SELP.js";
import {
  Broker,
  brokers_exports
} from "./chunk-6SNQLZ3Q.js";
import {
  AuthType,
  orThrow,
  orThrowPage
} from "./chunk-AWXRCAV3.js";
import {
  escapeHtml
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
import {
  JsonPipe
} from "./chunk-RICEPD7D.js";
import {
  Component,
  EventEmitter,
  Output,
  computed,
  inject,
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
  ɵɵpureFunction8,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-SS35FG4L.js";
import "./chunk-RQBZITXC.js";

// src/app/admin/brokers.utilities.ts
function generateBrokerFormModel(broker = {}) {
  const auth_type = broker.auth_type ?? AuthType.UserPassword;
  return {
    name: broker.name || "",
    description: broker.description || "",
    auth_type,
    host: broker.host || "",
    port: broker.port || 1883,
    tls: !!broker.tls,
    username: broker.username || "",
    password: broker.password || "",
    certificate: broker.certificate || "",
    filters: broker.filters || []
  };
}
var applyBrokerFormSchema = (path) => {
  required(path.name);
  required(path.host);
  required(path.port);
  required(path.username, {
    when({ valueOf }) {
      return valueOf(path.auth_type) === AuthType.UserPassword;
    }
  });
  required(path.password, {
    when({ valueOf }) {
      return valueOf(path.auth_type) === AuthType.UserPassword;
    }
  });
  required(path.certificate, {
    when({ valueOf }) {
      return valueOf(path.auth_type) === AuthType.Certificate;
    }
  });
};

// src/app/admin/broker-form.component.ts
function BrokerFormComponent_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "label", 5);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementStart(4, "span", 6);
    \u0275\u0275text(5, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "app-form-field")(7, "input", 7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 8);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("error", ctx_r0.form.name().invalid() && ctx_r0.form.name().touched());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 6, "COMMON.FIELD_NAME"));
    \u0275\u0275advance(5);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(8, 8, "COMMON.FIELD_NAME"))("formField", ctx_r0.form.name);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 10, "ADMIN.BROKERS_NAME_REQUIRED"), " ");
  }
}
function BrokerFormComponent_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "label", 9);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "textarea", 10);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 3, "COMMON.FIELD_DESCRIPTION"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(6, 5, "COMMON.FIELD_DESCRIPTION"))("formField", ctx_r0.form.description);
    \u0275\u0275control();
  }
}
function BrokerFormComponent_Conditional_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "label", 11);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementStart(4, "span", 6);
    \u0275\u0275text(5, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "app-form-field")(7, "input", 12);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 8);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("error", ctx_r0.form.host().invalid() && ctx_r0.form.host().touched());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 6, "ADMIN.BROKERS_FIELD_HOST"));
    \u0275\u0275advance(5);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(8, 8, "ADMIN.BROKERS_FIELD_HOST"))("formField", ctx_r0.form.host);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 10, "ADMIN.BROKERS_HOST_REQUIRED"), " ");
  }
}
function BrokerFormComponent_Conditional_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "label", 13);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementStart(4, "span", 6);
    \u0275\u0275text(5, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "app-form-field")(7, "input", 14);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 8);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("error", ctx_r0.form.port().invalid() && ctx_r0.form.port().touched());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 6, "ADMIN.BROKERS_FIELD_PORT"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(8, 8, "ADMIN.BROKERS_FIELD_PORT"))("formField", ctx_r0.form.port);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 10, "ADMIN.BROKERS_PORT_REQUIRED"), " ");
  }
}
function BrokerFormComponent_Conditional_1_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "settings-toggle", 15);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("label", \u0275\u0275pipeBind1(2, 2, "COMMON.TLS"))("formField", ctx_r0.form.tls);
    \u0275\u0275control();
  }
}
function BrokerFormComponent_Conditional_1_Conditional_7_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const type_r2 = ctx.$implicit;
    \u0275\u0275property("value", type_r2.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", type_r2.name, " ");
  }
}
function BrokerFormComponent_Conditional_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "label", 16);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "app-select", 17);
    \u0275\u0275controlCreate();
    \u0275\u0275repeaterCreate(6, BrokerFormComponent_Conditional_1_Conditional_7_For_7_Template, 2, 2, "app-option", 18, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 2, "ADMIN.BROKERS_FIELD_AUTH_TYPE"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("formField", ctx_r0.form.auth_type);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.auth_types);
  }
}
function BrokerFormComponent_Conditional_1_Conditional_8_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "label", 19);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementStart(4, "span", 6);
    \u0275\u0275text(5, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "app-form-field")(7, "input", 20);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 8);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275classProp("error", ctx_r0.form.username().invalid() && ctx_r0.form.username().touched());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 6, "ADMIN.BROKERS_USERNAME"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(8, 8, "ADMIN.BROKERS_USERNAME"))("formField", ctx_r0.form.username);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 10, "ADMIN.BROKERS_USERNAME_REQUIRED"), " ");
  }
}
function BrokerFormComponent_Conditional_1_Conditional_8_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "label", 21);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "input", 22);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 23);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275listener("click", function BrokerFormComponent_Conditional_1_Conditional_8_Conditional_2_Template_button_click_7_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(3);
      ctx_r0.show_password.set(!ctx_r0.show_password());
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(9, "icon");
    \u0275\u0275text(10, "visibility");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 8);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275classProp("error", ctx_r0.form.password().invalid() && ctx_r0.form.password().touched());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 9, "ADMIN.BROKERS_PASSWORD"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("type", ctx_r0.show_password() ? "text" : "password")("placeholder", \u0275\u0275pipeBind1(6, 11, "ADMIN.BROKERS_PASSWORD"))("formField", ctx_r0.form.password);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(8, 13, "COMMON.PASSWORD_TOGGLE"))("aria-pressed", ctx_r0.show_password());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 15, "ADMIN.BROKERS_PASSWORD_REQUIRED"), " ");
  }
}
function BrokerFormComponent_Conditional_1_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275conditionalCreate(1, BrokerFormComponent_Conditional_1_Conditional_8_Conditional_1_Template, 12, 12, "div", 3);
    \u0275\u0275conditionalCreate(2, BrokerFormComponent_Conditional_1_Conditional_8_Conditional_2_Template, 14, 17, "div", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form.username ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form.password ? 2 : -1);
  }
}
function BrokerFormComponent_Conditional_1_Conditional_9_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "label", 24);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "textarea", 25);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 8);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 4, "ADMIN.BROKERS_CERT"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(6, 6, "ADMIN.BROKERS_CERT"))("formField", ctx_r0.form.certificate);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 8, "ADMIN.BROKERS_CERT_REQUIRED"), " ");
  }
}
function BrokerFormComponent_Conditional_1_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, BrokerFormComponent_Conditional_1_Conditional_9_Conditional_0_Template, 10, 10, "div", 3);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r0.form.certificate ? 0 : -1);
  }
}
function BrokerFormComponent_Conditional_1_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "label", 26);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field", 27)(5, "app-chip-list", 28);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 4, "ADMIN.BROKERS_FIELD_FILTERS"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(6, 6, "ADMIN.BROKERS_FIELD_FILTERS"))("formField", ctx_r0.form.filters);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(7, 8, "ADMIN.BROKERS_FIELD_FILTERS"));
    \u0275\u0275control();
  }
}
function BrokerFormComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "form", 2);
    \u0275\u0275listener("submit", function BrokerFormComponent_Conditional_1_Template_form_submit_0_listener($event) {
      return $event.preventDefault();
    });
    \u0275\u0275conditionalCreate(1, BrokerFormComponent_Conditional_1_Conditional_1_Template, 12, 12, "div", 3);
    \u0275\u0275conditionalCreate(2, BrokerFormComponent_Conditional_1_Conditional_2_Template, 7, 7, "div", 3);
    \u0275\u0275conditionalCreate(3, BrokerFormComponent_Conditional_1_Conditional_3_Template, 12, 12, "div", 3);
    \u0275\u0275elementStart(4, "div", 4);
    \u0275\u0275conditionalCreate(5, BrokerFormComponent_Conditional_1_Conditional_5_Template, 12, 12, "div", 3);
    \u0275\u0275conditionalCreate(6, BrokerFormComponent_Conditional_1_Conditional_6_Template, 3, 4, "div", 3);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, BrokerFormComponent_Conditional_1_Conditional_7_Template, 8, 4, "div", 3);
    \u0275\u0275conditionalCreate(8, BrokerFormComponent_Conditional_1_Conditional_8_Template, 3, 2, "div", 4);
    \u0275\u0275conditionalCreate(9, BrokerFormComponent_Conditional_1_Conditional_9_Template, 1, 1);
    \u0275\u0275conditionalCreate(10, BrokerFormComponent_Conditional_1_Conditional_10_Template, 8, 10, "div", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form.name ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form.description ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form.host ? 3 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.form.port ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form.tls ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form.auth_type ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.auth_type() === 2 ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.auth_type() === 0 ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form.filters ? 10 : -1);
  }
}
var BrokerFormComponent = class _BrokerFormComponent {
  _dialog_ref = inject(DialogRef);
  _data = inject(DIALOG_DATA);
  _name = "ADMIN.BROKERS";
  event = new EventEmitter();
  formModel = signal(
    generateBrokerFormModel(this._data.item),
    ...ngDevMode ? [{ debugName: "formModel" }] : (
      /* istanbul ignore next */
      []
    )
  );
  form = form(this.formModel, applyBrokerFormSchema);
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
  heading = i18n(`${this._name}_${this._data.item.id ? "EDIT" : "NEW"}`);
  /** List of available authentication types */
  auth_types = [
    {
      id: AuthType.Certificate,
      name: i18n("ADMIN.BROKERS_AUTH_TYPE_CERT")
    },
    {
      id: AuthType.NoAuth,
      name: i18n("ADMIN.BROKERS_AUTH_TYPE_NONE")
    },
    {
      id: AuthType.UserPassword,
      name: i18n("ADMIN.BROKERS_AUTH_TYPE_PASS")
    }
  ];
  /** Whether to show password field value */
  show_password = signal(
    false,
    ...ngDevMode ? [{ debugName: "show_password" }] : (
      /* istanbul ignore next */
      []
    )
  );
  auth_type = computed(
    () => this.formModel().auth_type,
    ...ngDevMode ? [{ debugName: "auth_type" }] : (
      /* istanbul ignore next */
      []
    )
  );
  constructor() {
    onSaveHotkey(() => this.submit());
  }
  async submit() {
    await submitFormDialog(this.form, {
      loading: this.loading,
      validation: this.validation,
      event: this.event,
      close: () => this._dialog_ref.close()
    }, `${this._name}_`, () => {
      const form_item = mergeFormItem(this._data.item, this.formModel());
      const body = toBody(Broker, form_item);
      return form_item.id ? brokers_exports.update({ id: form_item.id, body }).then(orThrow) : brokers_exports.create({ body }).then(orThrow);
    });
  }
  static \u0275fac = function BrokerFormComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _BrokerFormComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BrokerFormComponent, selectors: [["broker-form"]], outputs: { event: "event" }, decls: 2, vars: 4, consts: [[3, "validationChange", "save", "validation", "heading", "loading"], ["broker", "", 1, "flex", "flex-col"], ["broker", "", 1, "flex", "flex-col", 3, "submit"], [1, "field"], [1, "fieldset"], ["for", "broker-name"], ["aria-hidden", "true"], ["id", "broker-name", 3, "placeholder", "formField"], ["error", ""], ["for", "description"], ["id", "description", 3, "placeholder", "formField"], ["for", "host"], ["id", "host", 3, "placeholder", "formField"], ["for", "port-number"], ["id", "port-number", "type", "number", 3, "placeholder", "formField"], [1, "mt-6", "w-full", 3, "label", "formField"], ["for", "broker-auth-type", "id", "broker-auth-type-label"], ["id", "broker-auth-type", "aria-labelledby", "broker-auth-type-label", 3, "formField"], [3, "value"], ["for", "username"], ["id", "username", 3, "placeholder", "formField"], ["for", "new-password"], ["id", "new-password", "autocomplete", "new-password", 3, "type", "placeholder", "formField"], ["icon", "", "suffix", "", "type", "button", 3, "click"], ["for", "cert"], ["id", "cert", 3, "placeholder", "formField"], ["for", "filters"], [1, "w-full"], ["inputId", "filters", 3, "placeholder", "formField"]], template: function BrokerFormComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "fullscreen-modal-shell", 0);
      \u0275\u0275twoWayListener("validationChange", function BrokerFormComponent_Template_fullscreen_modal_shell_validationChange_0_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.validation, $event) || (ctx.validation = $event);
        return $event;
      });
      \u0275\u0275listener("save", function BrokerFormComponent_Template_fullscreen_modal_shell_save_0_listener() {
        return ctx.submit();
      });
      \u0275\u0275conditionalCreate(1, BrokerFormComponent_Conditional_1_Template, 11, 9, "form", 1);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275twoWayProperty("validation", ctx.validation);
      \u0275\u0275property("heading", ctx.heading)("loading", ctx.loading());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.form ? 1 : -1);
    }
  }, dependencies: [
    OptionComponent,
    SelectComponent,
    FormFieldComponent,
    ChipListComponent,
    IconComponent,
    FormField,
    SettingsToggleComponent,
    FullscreenModalShellComponent,
    TranslatePipe
  ], styles: ["\nsettings-form-field[_ngcontent-%COMP%] {\n  margin-bottom: 1.5em;\n}\n/*# sourceMappingURL=broker-form.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BrokerFormComponent, [{
    type: Component,
    args: [{ selector: "broker-form", template: `
        <fullscreen-modal-shell
            [(validation)]="validation"
            [heading]="heading"
            [loading]="loading()"
            (save)="submit()"
        >
            @if (form) {
                <form
                    broker
                    class="flex flex-col"
                    (submit)="$event.preventDefault()"
                >
                    @if (form.name) {
                        <div class="field">
                            <label
                                for="broker-name"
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
                                    id="broker-name"
                                    [placeholder]="
                                        'COMMON.FIELD_NAME' | translate
                                    "
                                    [formField]="form.name"
                                />
                                <div error>
                                    {{
                                        'ADMIN.BROKERS_NAME_REQUIRED'
                                            | translate
                                    }}
                                </div>
                            </app-form-field>
                        </div>
                    }
                    @if (form.description) {
                        <div class="field">
                            <label for="description">
                                {{ 'COMMON.FIELD_DESCRIPTION' | translate }}
                            </label>
                            <app-form-field>
                                <textarea
                                    id="description"
                                    [placeholder]="
                                        'COMMON.FIELD_DESCRIPTION' | translate
                                    "
                                    [formField]="form.description"
                                ></textarea>
                            </app-form-field>
                        </div>
                    }
                    @if (form.host) {
                        <div class="field">
                            <label
                                for="host"
                                [class.error]="
                                    form.host().invalid() &&
                                    form.host().touched()
                                "
                            >
                                {{ 'ADMIN.BROKERS_FIELD_HOST' | translate
                                }}<span aria-hidden="true">*</span>
                            </label>
                            <app-form-field>
                                <input
                                    id="host"
                                    [placeholder]="
                                        'ADMIN.BROKERS_FIELD_HOST' | translate
                                    "
                                    [formField]="form.host"
                                />
                                <div error>
                                    {{
                                        'ADMIN.BROKERS_HOST_REQUIRED'
                                            | translate
                                    }}
                                </div>
                            </app-form-field>
                        </div>
                    }
                    <div class="fieldset">
                        @if (form.port) {
                            <div class="field">
                                <label
                                    for="port-number"
                                    [class.error]="
                                        form.port().invalid() &&
                                        form.port().touched()
                                    "
                                >
                                    {{ 'ADMIN.BROKERS_FIELD_PORT' | translate }}
                                    <span aria-hidden="true">*</span>
                                </label>
                                <app-form-field>
                                    <input
                                        id="port-number"
                                        type="number"
                                        [placeholder]="
                                            'ADMIN.BROKERS_FIELD_PORT'
                                                | translate
                                        "
                                        [formField]="form.port"
                                    />
                                    <div error>
                                        {{
                                            'ADMIN.BROKERS_PORT_REQUIRED'
                                                | translate
                                        }}
                                    </div>
                                </app-form-field>
                            </div>
                        }
                        @if (form.tls) {
                            <div class="field">
                                <settings-toggle
                                    class="mt-6 w-full"
                                    [label]="'COMMON.TLS' | translate"
                                    [formField]="form.tls"
                                />
                            </div>
                        }
                    </div>
                    @if (form.auth_type) {
                        <div class="field">
                            <label
                                for="broker-auth-type"
                                id="broker-auth-type-label"
                                >{{
                                    'ADMIN.BROKERS_FIELD_AUTH_TYPE' | translate
                                }}
                            </label>
                            <app-form-field>
                                <app-select
                                    id="broker-auth-type"
                                    aria-labelledby="broker-auth-type-label"
                                    [formField]="form.auth_type"
                                >
                                    @for (type of auth_types; track type) {
                                        <app-option [value]="type.id">
                                            {{ type.name }}
                                        </app-option>
                                    }
                                </app-select>
                            </app-form-field>
                        </div>
                    }
                    @if (auth_type() === 2) {
                        <div class="fieldset">
                            @if (form.username) {
                                <div class="field">
                                    <label
                                        for="username"
                                        [class.error]="
                                            form.username().invalid() &&
                                            form.username().touched()
                                        "
                                    >
                                        {{
                                            'ADMIN.BROKERS_USERNAME' | translate
                                        }}
                                        <span aria-hidden="true">*</span>
                                    </label>
                                    <app-form-field>
                                        <input
                                            id="username"
                                            [placeholder]="
                                                'ADMIN.BROKERS_USERNAME'
                                                    | translate
                                            "
                                            [formField]="form.username"
                                        />
                                        <div error>
                                            {{
                                                'ADMIN.BROKERS_USERNAME_REQUIRED'
                                                    | translate
                                            }}
                                        </div>
                                    </app-form-field>
                                </div>
                            }
                            @if (form.password) {
                                <div class="field">
                                    <label
                                        for="new-password"
                                        [class.error]="
                                            form.password().invalid() &&
                                            form.password().touched()
                                        "
                                    >
                                        {{
                                            'ADMIN.BROKERS_PASSWORD' | translate
                                        }}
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
                                                'ADMIN.BROKERS_PASSWORD'
                                                    | translate
                                            "
                                            [formField]="form.password"
                                        />
                                        <button
                                            icon
                                            suffix
                                            type="button"
                                            [attr.aria-label]="
                                                'COMMON.PASSWORD_TOGGLE'
                                                    | translate
                                            "
                                            [attr.aria-pressed]="
                                                show_password()
                                            "
                                            (click)="
                                                show_password.set(
                                                    !show_password()
                                                );
                                                $event.stopPropagation()
                                            "
                                        >
                                            <icon>visibility</icon>
                                        </button>
                                        <div error>
                                            {{
                                                'ADMIN.BROKERS_PASSWORD_REQUIRED'
                                                    | translate
                                            }}
                                        </div>
                                    </app-form-field>
                                </div>
                            }
                        </div>
                    }
                    @if (auth_type() === 0) {
                        @if (form.certificate) {
                            <div class="field">
                                <label for="cert">
                                    {{ 'ADMIN.BROKERS_CERT' | translate }}
                                </label>
                                <app-form-field>
                                    <textarea
                                        id="cert"
                                        [placeholder]="
                                            'ADMIN.BROKERS_CERT' | translate
                                        "
                                        [formField]="form.certificate"
                                    ></textarea>
                                    <div error>
                                        {{
                                            'ADMIN.BROKERS_CERT_REQUIRED'
                                                | translate
                                        }}
                                    </div>
                                </app-form-field>
                            </div>
                        }
                    }
                    @if (form.filters) {
                        <div class="field">
                            <label for="filters">
                                {{ 'ADMIN.BROKERS_FIELD_FILTERS' | translate }}
                            </label>
                            <app-form-field class="w-full">
                                <app-chip-list
                                    inputId="filters"
                                    [attr.aria-label]="
                                        'ADMIN.BROKERS_FIELD_FILTERS'
                                            | translate
                                    "
                                    [placeholder]="
                                        'ADMIN.BROKERS_FIELD_FILTERS'
                                            | translate
                                    "
                                    [formField]="form.filters"
                                />
                            </app-form-field>
                        </div>
                    }
                </form>
            }
        </fullscreen-modal-shell>
    `, imports: [
      OptionComponent,
      SelectComponent,
      FormFieldComponent,
      ChipListComponent,
      IconComponent,
      TranslatePipe,
      FormField,
      SettingsToggleComponent,
      FullscreenModalShellComponent
    ], styles: ["/* angular:styles/component:css;7d9f4f199b56d3a7;/home/runner/work/backoffice/backoffice/src/app/admin/broker-form.component.ts */\nsettings-form-field {\n  margin-bottom: 1.5em;\n}\n/*# sourceMappingURL=broker-form.component.css.map */\n"] }]
  }], () => [], { event: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BrokerFormComponent, { className: "BrokerFormComponent", filePath: "src/app/admin/broker-form.component.ts", lineNumber: 350 });
})();

// src/app/admin/brokers.component.ts
var _c0 = (a0) => ({ key: "name", sticky: "start", name: a0 });
var _c1 = (a0, a1) => ({ key: "auth_type", priority: 3, name: a0, content: a1 });
var _c2 = (a0) => ({ key: "description", priority: 5, name: a0 });
var _c3 = (a0, a1) => ({ key: "host", name: a0, content: a1 });
var _c4 = (a0, a1) => ({ key: "port", priority: 2, align: "end", name: a0, content: a1, size: "6rem" });
var _c5 = (a0, a1) => ({ key: "tls", priority: 1, name: a0, content: a1, size: "6rem" });
var _c6 = (a0, a1) => ({ key: "filters", priority: 4, name: a0, content: a1 });
var _c7 = (a0, a1) => ({ key: "actions", sticky: "end", name: a0, hide_name: true, size: "6rem", content: a1, sortable: false });
var _c8 = (a0, a1, a2, a3, a4, a5, a6, a7) => [a0, a1, a2, a3, a4, a5, a6, a7];
function AdminBrokersComponent_ng_template_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r1 = ctx.data;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(data_r1);
  }
}
function AdminBrokersComponent_ng_template_25_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 15);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "ADMIN.BROKERS_AUTH_TYPE_CERT"));
  }
}
function AdminBrokersComponent_ng_template_25_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 15);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "ADMIN.BROKERS_AUTH_TYPE_PASS"));
  }
}
function AdminBrokersComponent_ng_template_25_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 15);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "ADMIN.BROKERS_AUTH_TYPE_NONE"));
  }
}
function AdminBrokersComponent_ng_template_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275conditionalCreate(1, AdminBrokersComponent_ng_template_25_Case_1_Template, 3, 3, "span", 15)(2, AdminBrokersComponent_ng_template_25_Case_2_Template, 3, 3, "span", 15)(3, AdminBrokersComponent_ng_template_25_Case_3_Template, 3, 3, "span", 15);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_7_0;
    const data_r2 = ctx.data;
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_7_0 = data_r2) === 0 ? 1 : tmp_7_0 === 2 ? 2 : 3);
  }
}
function AdminBrokersComponent_ng_template_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 16);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r3 = ctx.data;
    \u0275\u0275attribute("status-pill", data_r3 ? "success" : "error");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, data_r3 ? "COMMON.TLS" : "COMMON.NO_TLS"), " ");
  }
}
function AdminBrokersComponent_ng_template_29_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "code", 18);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "json");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r4 = \u0275\u0275nextContext().data;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, data_r4));
  }
}
function AdminBrokersComponent_ng_template_29_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "ADMIN.BROKERS_FILTERS_EMPTY"), " ");
  }
}
function AdminBrokersComponent_ng_template_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275conditionalCreate(1, AdminBrokersComponent_ng_template_29_Conditional_1_Template, 3, 3, "code", 18);
    \u0275\u0275conditionalCreate(2, AdminBrokersComponent_ng_template_29_Conditional_2_Template, 3, 3, "span", 19);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r4 = ctx.data;
    \u0275\u0275advance();
    \u0275\u0275conditional(data_r4 ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!data_r4 ? 2 : -1);
  }
}
function AdminBrokersComponent_ng_template_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 20)(1, "button", 21);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275listener("click", function AdminBrokersComponent_ng_template_31_Template_button_click_1_listener() {
      const row_r6 = \u0275\u0275restoreView(_r5).row;
      const ctx_r6 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r6.editBroker(row_r6));
    });
    \u0275\u0275elementStart(4, "icon");
    \u0275\u0275text(5, "edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 22);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275listener("click", function AdminBrokersComponent_ng_template_31_Template_button_click_6_listener() {
      const row_r6 = \u0275\u0275restoreView(_r5).row;
      const ctx_r6 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r6.deleteBroker(row_r6));
    });
    \u0275\u0275elementStart(9, "icon");
    \u0275\u0275text(10, "delete");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const row_r6 = ctx.row;
    \u0275\u0275advance();
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(2, 4, "ADMIN.BROKERS_EDIT"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(3, 6, "ADMIN.BROKERS_EDIT") + ": " + row_r6.name);
    \u0275\u0275advance(5);
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(7, 8, "ADMIN.BROKERS_REMOVE"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(8, 10, "ADMIN.BROKERS_REMOVE") + ": " + row_r6.name);
  }
}
var AdminBrokersComponent = class _AdminBrokersComponent {
  _dialog = inject(Dialog);
  loading = signal(
    false,
    ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  brokers = signal(
    [],
    ...ngDevMode ? [{ debugName: "brokers" }] : (
      /* istanbul ignore next */
      []
    )
  );
  ngOnInit() {
    this.loadBrokers();
  }
  /** Open the broker form for a new or existing broker */
  editBroker(item = newItem(Broker)) {
    const ref = this._dialog.open(BrokerFormComponent, { data: { item } });
    ref.componentInstance.event.subscribe((event) => {
      if (event.reason === "done")
        this.loadBrokers();
    });
  }
  async deleteBroker(item) {
    if (item) {
      const removed = await confirmAndRun(this._dialog, {
        title: `Delete MQTT Broker`,
        content: `<p>Delete the broker <strong>${escapeHtml(item.name)}</strong>?</p><p>The broker is deleted <strong>immediately</strong>.</p>`,
        icon: { type: "icon", content: "delete" },
        destructive: true
      }, {
        loading: "Deleting broker...",
        action: () => brokers_exports.destroy({ id: item.id }).then(orThrow),
        error: (reason) => `Error deleting broker. Error: ${reason}`,
        success: `Successfully deleted broker "${item.name}".`
      });
      if (removed)
        this.loadBrokers();
    }
  }
  async loadBrokers() {
    this.loading.set(true);
    try {
      const brokers = await brokers_exports.collection({}).then(orThrowPage).then((r) => [...r.data]);
      this.brokers.set(brokers);
    } catch (err) {
      notifyError(`Failed to load brokers. Error: ${describeError(err)}`);
    } finally {
      this.loading.set(false);
    }
  }
  static \u0275fac = function AdminBrokersComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminBrokersComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminBrokersComponent, selectors: [["app-brokers"]], decls: 33, vars: 64, consts: [["mono_template", ""], ["auth_type_template", ""], ["tls_template", ""], ["filters_template", ""], ["actions_template", ""], [1, "flex", "h-full", "w-full", "flex-col"], [1, "my-4", "flex", "items-center", "justify-between", "space-x-2", "px-4"], [1, "text-2xl"], [1, "flex", "items-center", "space-x-2"], ["icon", "", "default", "", "ripple", "", 1, "text-xl", 3, "click", "appTooltip"], [1, "h-1/2", "w-full", "flex-1", "overflow-auto", "px-4"], ["mode", "indeterminate", 1, "w-full"], [1, "block", "text-sm", 3, "data", "columns", "sortable", "empty_message"], [1, "px-4", "py-3", "font-mono", "text-xs"], [1, "px-4"], ["tag", ""], [1, "ml-4"], [1, "px-4", "py-3"], [1, "font-mono", "text-xs"], [1, "text-xs", "opacity-60"], [1, "flex", "items-center", "gap-1", "px-2", "py-1"], ["icon", "", "default", "", "ripple", "", 3, "click", "appTooltip"], ["icon", "", "default", "", "error", "", "ripple", "", 3, "click", "appTooltip"]], template: function AdminBrokersComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 5)(1, "div", 6)(2, "h2", 7);
      \u0275\u0275text(3);
      \u0275\u0275pipe(4, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div", 8)(6, "button", 9);
      \u0275\u0275pipe(7, "translate");
      \u0275\u0275pipe(8, "translate");
      \u0275\u0275listener("click", function AdminBrokersComponent_Template_button_click_6_listener() {
        return ctx.editBroker();
      });
      \u0275\u0275elementStart(9, "icon");
      \u0275\u0275text(10, "add");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(11, "div", 10);
      \u0275\u0275element(12, "app-progress-bar", 11)(13, "simple-table", 12);
      \u0275\u0275pipe(14, "translate");
      \u0275\u0275pipe(15, "translate");
      \u0275\u0275pipe(16, "translate");
      \u0275\u0275pipe(17, "translate");
      \u0275\u0275pipe(18, "translate");
      \u0275\u0275pipe(19, "translate");
      \u0275\u0275pipe(20, "translate");
      \u0275\u0275pipe(21, "translate");
      \u0275\u0275pipe(22, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(23, AdminBrokersComponent_ng_template_23_Template, 2, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(25, AdminBrokersComponent_ng_template_25_Template, 4, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(27, AdminBrokersComponent_ng_template_27_Template, 3, 4, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(29, AdminBrokersComponent_ng_template_29_Template, 3, 2, "ng-template", null, 3, \u0275\u0275templateRefExtractor)(31, AdminBrokersComponent_ng_template_31_Template, 11, 12, "ng-template", null, 4, \u0275\u0275templateRefExtractor);
    }
    if (rf & 2) {
      const mono_template_r8 = \u0275\u0275reference(24);
      const auth_type_template_r9 = \u0275\u0275reference(26);
      const tls_template_r10 = \u0275\u0275reference(28);
      const filters_template_r11 = \u0275\u0275reference(30);
      const actions_template_r12 = \u0275\u0275reference(32);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 9, "ADMIN.BROKERS_HEADER"), " ");
      \u0275\u0275advance(3);
      \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(7, 11, "ADMIN.BROKERS_ADD"));
      \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(8, 13, "ADMIN.BROKERS_ADD"));
      \u0275\u0275advance(6);
      \u0275\u0275classProp("invisible", !ctx.loading());
      \u0275\u0275advance();
      \u0275\u0275property("data", ctx.brokers())("columns", \u0275\u0275pureFunction8(55, _c8, \u0275\u0275pureFunction1(33, _c0, \u0275\u0275pipeBind1(14, 15, "COMMON.FIELD_NAME")), \u0275\u0275pureFunction2(35, _c1, \u0275\u0275pipeBind1(15, 17, "ADMIN.BROKERS_FIELD_AUTH_TYPE"), auth_type_template_r9), \u0275\u0275pureFunction1(38, _c2, \u0275\u0275pipeBind1(16, 19, "COMMON.FIELD_DESCRIPTION")), \u0275\u0275pureFunction2(40, _c3, \u0275\u0275pipeBind1(17, 21, "ADMIN.BROKERS_FIELD_HOST"), mono_template_r8), \u0275\u0275pureFunction2(43, _c4, \u0275\u0275pipeBind1(18, 23, "ADMIN.BROKERS_FIELD_PORT"), mono_template_r8), \u0275\u0275pureFunction2(46, _c5, \u0275\u0275pipeBind1(19, 25, "ADMIN.BROKERS_FIELD_TLS"), tls_template_r10), \u0275\u0275pureFunction2(49, _c6, \u0275\u0275pipeBind1(20, 27, "ADMIN.BROKERS_FIELD_FILTERS"), filters_template_r11), \u0275\u0275pureFunction2(52, _c7, \u0275\u0275pipeBind1(21, 29, "COMMON.ACTIONS"), actions_template_r12)))("sortable", true)("empty_message", \u0275\u0275pipeBind1(22, 31, "ADMIN.BROKER_LIST_EMPTY"));
    }
  }, dependencies: [
    ProgressBarComponent,
    TooltipDirective,
    IconComponent,
    SimpleTableComponent,
    TranslatePipe,
    JsonPipe
  ], styles: ["\n[_nghost-%COMP%] {\n}\n/*# sourceMappingURL=brokers.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminBrokersComponent, [{
    type: Component,
    args: [{ selector: "app-brokers", template: `
        <div class="flex h-full w-full flex-col">
            <div class="my-4 flex items-center justify-between space-x-2 px-4">
                <h2 class="text-2xl">
                    {{ 'ADMIN.BROKERS_HEADER' | translate }}
                </h2>
                <div class="flex items-center space-x-2">
                    <button
                        icon
                        default
                        ripple
                        class="text-xl"
                        (click)="editBroker()"
                        [appTooltip]="'ADMIN.BROKERS_ADD' | translate"
                        [attr.aria-label]="'ADMIN.BROKERS_ADD' | translate"
                    >
                        <icon>add</icon>
                    </button>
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
                    [data]="brokers()"
                    [columns]="[
                        {
                            key: 'name',
                            sticky: 'start',
                            name: 'COMMON.FIELD_NAME' | translate,
                        },
                        {
                            key: 'auth_type',
                            priority: 3,
                            name: 'ADMIN.BROKERS_FIELD_AUTH_TYPE' | translate,
                            content: auth_type_template,
                        },
                        {
                            key: 'description',
                            priority: 5,
                            name: 'COMMON.FIELD_DESCRIPTION' | translate,
                        },
                        {
                            key: 'host',
                            name: 'ADMIN.BROKERS_FIELD_HOST' | translate,
                            content: mono_template,
                        },
                        {
                            key: 'port',
                            priority: 2,
                            align: 'end',
                            name: 'ADMIN.BROKERS_FIELD_PORT' | translate,
                            content: mono_template,
                            size: '6rem',
                        },
                        {
                            key: 'tls',
                            priority: 1,
                            name: 'ADMIN.BROKERS_FIELD_TLS' | translate,
                            content: tls_template,
                            size: '6rem',
                        },
                        {
                            key: 'filters',
                            priority: 4,
                            name: 'ADMIN.BROKERS_FIELD_FILTERS' | translate,
                            content: filters_template,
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
                    [empty_message]="'ADMIN.BROKER_LIST_EMPTY' | translate"
                />
            </div>
        </div>
        <ng-template #mono_template let-data="data">
            <div class="px-4 py-3 font-mono text-xs">{{ data }}</div>
        </ng-template>

        <ng-template #auth_type_template let-data="data">
            <div class="px-4">
                @switch (data) {
                    @case (0) {
                        <span tag>{{
                            'ADMIN.BROKERS_AUTH_TYPE_CERT' | translate
                        }}</span>
                    }
                    @case (2) {
                        <span tag>{{
                            'ADMIN.BROKERS_AUTH_TYPE_PASS' | translate
                        }}</span>
                    }
                    @default {
                        <span tag>{{
                            'ADMIN.BROKERS_AUTH_TYPE_NONE' | translate
                        }}</span>
                    }
                }
            </div>
        </ng-template>
        <ng-template #tls_template let-data="data">
            <span class="ml-4" [attr.status-pill]="data ? 'success' : 'error'">
                {{ (data ? 'COMMON.TLS' : 'COMMON.NO_TLS') | translate }}
            </span>
        </ng-template>
        <ng-template #filters_template let-data="data">
            <div class="px-4 py-3">
                @if (data) {
                    <code class="font-mono text-xs">{{ data | json }}</code>
                }
                @if (!data) {
                    <span class="text-xs opacity-60">
                        {{ 'ADMIN.BROKERS_FILTERS_EMPTY' | translate }}
                    </span>
                }
            </div>
        </ng-template>
        <ng-template #actions_template let-row="row">
            <div class="flex items-center gap-1 px-2 py-1">
                <button
                    icon
                    default
                    ripple
                    [appTooltip]="'ADMIN.BROKERS_EDIT' | translate"
                    [attr.aria-label]="
                        ('ADMIN.BROKERS_EDIT' | translate) + ': ' + row.name
                    "
                    (click)="editBroker(row)"
                >
                    <icon>edit</icon>
                </button>
                <button
                    icon
                    default
                    error
                    ripple
                    [appTooltip]="'ADMIN.BROKERS_REMOVE' | translate"
                    [attr.aria-label]="
                        ('ADMIN.BROKERS_REMOVE' | translate) + ': ' + row.name
                    "
                    (click)="deleteBroker(row)"
                >
                    <icon>delete</icon>
                </button>
            </div>
        </ng-template>
    `, imports: [
      ProgressBarComponent,
      TooltipDirective,
      IconComponent,
      TranslatePipe,
      SimpleTableComponent,
      JsonPipe
    ], styles: ["/* angular:styles/component:css;2e03dd75a776fcef;/home/runner/work/backoffice/backoffice/src/app/admin/brokers.component.ts */\n:host {\n}\n/*# sourceMappingURL=brokers.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminBrokersComponent, { className: "AdminBrokersComponent", filePath: "src/app/admin/brokers.component.ts", lineNumber: 196 });
})();
export {
  AdminBrokersComponent
};
//# debugId=8bdb5c85-8b2d-5f83-9ea3-cb299afcac75
//# sourceMappingURL=chunk-G45O25XP.js.map
