import {
  listShows,
  loadUntilShown
} from "./chunk-6NKZILYR.js";
import {
  ObjectListFieldComponent
} from "./chunk-GHYHLCQY.js";
import {
  ActiveItemService
} from "./chunk-JGLRBVEL.js";
import {
  reportLoadError
} from "./chunk-YMSLEYPF.js";
import {
  ChipListComponent
} from "./chunk-A2KIR2TV.js";
import {
  mergeFormItem,
  onSaveHotkey,
  submitFormDialog
} from "./chunk-4CCR6YDL.js";
import {
  FullscreenModalShellComponent
} from "./chunk-6I4MOTJB.js";
import {
  isValidUrl
} from "./chunk-WKU6NAJG.js";
import {
  toSignal
} from "./chunk-MJKMSE2U.js";
import {
  openConfirmModal
} from "./chunk-5MHTSNXM.js";
import {
  domainUpdateScope
} from "./chunk-7IWEKDQ7.js";
import {
  describeError,
  readError
} from "./chunk-2ULLNPDE.js";
import {
  NavigationEnd,
  Router
} from "./chunk-3LEOF4YV.js";
import {
  notifyError,
  notifySuccess
} from "./chunk-XCGD35EN.js";
import {
  newItem,
  toBody
} from "./chunk-GHADS22E.js";
import {
  waitForDialog
} from "./chunk-OTF7M54K.js";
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
  required,
  submit,
  validate
} from "./chunk-L2Q22MKN.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  ɵNgNoValidate
} from "./chunk-ZLNYX3MW.js";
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
  Authority,
  DoorkeeperApplication,
  LdapAuthentication,
  OauthAuthentication,
  SamlAuthentication,
  UserAdminMetadataResponse,
  domains_exports,
  ldap_authentications_exports,
  oauth_applications_exports,
  oauth_authentications_exports,
  saml_authentications_exports,
  tenant_consent_exports,
  users_exports
} from "./chunk-6SNQLZ3Q.js";
import {
  orThrow,
  orThrowPage
} from "./chunk-AWXRCAV3.js";
import {
  escapeHtml
} from "./chunk-RLM3T7XG.js";
import {
  Component,
  EventEmitter,
  Injector,
  Input,
  Output,
  Service,
  computed,
  effect,
  filter,
  inject,
  input,
  linkedSignal,
  map,
  resource,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵadvance,
  ɵɵclassProp,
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
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-SS35FG4L.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// src/app/domains/auth-sources.utilities.ts
function copyListMap(map2) {
  return Object.fromEntries(
    Object.entries(map2 || {}).map(([key, list]) => [key, [...list]])
  );
}
function authSourceType(source) {
  if ("issuer" in source) return "saml";
  if ("client_id" in source) return "oauth";
  return "ldap";
}
function generateOAuthSourceForm(auth_source) {
  return {
    name: auth_source?.name || "",
    client_id: auth_source?.client_id || "",
    client_secret: auth_source?.client_secret || "",
    info_mappings: auth_source?.info_mappings || {},
    authorize_params: auth_source?.authorize_params || {},
    ensure_matching: copyListMap(auth_source?.ensure_matching),
    site: auth_source?.site || "",
    authorize_url: auth_source?.authorize_url || "oauth/authorize",
    token_method: auth_source?.token_method || "post",
    auth_scheme: auth_source?.auth_scheme || "request_body",
    token_url: auth_source?.token_url || "oauth/token",
    scope: auth_source?.scope || "",
    raw_info_url: auth_source?.raw_info_url || ""
  };
}
function applyOAuthSourceFormSchema(path) {
  required(path.name);
}
function generateSAMLSourceForm(auth_source) {
  if (!auth_source) {
    throw Error("No OAuth source passed to generate form fields");
  }
  return {
    name: auth_source.name || "",
    issuer: auth_source.issuer || "",
    idp_sso_target_url: auth_source.idp_sso_target_url || "",
    name_identifier_format: auth_source.name_identifier_format || "",
    assertion_consumer_service_url: auth_source.assertion_consumer_service_url || "",
    request_attributes: auth_source.request_attributes || [],
    idp_sso_target_url_runtime_params: auth_source.idp_sso_target_url_runtime_params || {},
    uid_attribute: auth_source.uid_attribute || "",
    idp_cert: auth_source.idp_cert || "",
    idp_cert_fingerprint: auth_source.idp_cert_fingerprint || "",
    attribute_service_name: auth_source.attribute_service_name || "",
    attribute_statements: copyListMap(auth_source.attribute_statements),
    idp_slo_target_url: auth_source.idp_slo_target_url || "",
    slo_default_relay_state: auth_source.slo_default_relay_state || ""
  };
}
function isEmptyValue(value) {
  if (value === "") return true;
  if (Array.isArray(value)) return !value.length;
  return typeof value === "object" && value !== null && !Object.keys(value).length;
}
function newSAMLSourceBody(body) {
  return Object.fromEntries(
    Object.entries(body).filter(([, value]) => !isEmptyValue(value))
  );
}
function applySAMLSourceFormSchema(path) {
  required(path.name);
  required(path.issuer);
  required(path.idp_sso_target_url);
  required(path.assertion_consumer_service_url);
}
function generateLDAPSourceForm(auth_source) {
  if (!auth_source) {
    throw Error("No OAuth source passed to generate form fields");
  }
  return {
    name: auth_source.name || "",
    host: auth_source.host || "",
    port: auth_source.port || 636,
    auth_method: auth_source.auth_method || "ssl",
    uid: auth_source.uid || "",
    base: auth_source.base || "",
    bind_dn: auth_source.bind_dn || "",
    password: auth_source.password || "",
    filter: auth_source.filter || ""
  };
}
function applyLDAPSourceFormSchema(path) {
  required(path.name);
  required(path.host);
  required(path.base);
}

// src/app/ui/forms/ldap-source-form.component.ts
function LdapSourceFormComponent_Conditional_0_Conditional_1_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "DOMAINS.AUTHENTICATION_NAME_REQUIRED"), " ");
  }
}
function LdapSourceFormComponent_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "label", 5);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementStart(4, "span", 6);
    \u0275\u0275text(5, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, ": ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "app-form-field")(8, "input", 7);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(10, LdapSourceFormComponent_Conditional_0_Conditional_1_Conditional_10_Template, 3, 3, "div", 8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("error", ctx_r0.form().name().invalid() && ctx_r0.form().name().touched());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 6, "COMMON.FIELD_NAME"));
    \u0275\u0275advance(6);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(9, 8, "COMMON.FIELD_NAME"))("formField", ctx_r0.form().name);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.form().name().invalid() ? 10 : -1);
  }
}
function LdapSourceFormComponent_Conditional_0_Conditional_3_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "DOMAINS.LDAP_HOST_REQUIRED"), " ");
  }
}
function LdapSourceFormComponent_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "label", 9);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementStart(4, "span", 6);
    \u0275\u0275text(5, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, ": ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "app-form-field")(8, "input", 7);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(10, LdapSourceFormComponent_Conditional_0_Conditional_3_Conditional_10_Template, 3, 3, "div", 8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("error", ctx_r0.form().host().invalid() && ctx_r0.form().host().touched());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 6, "DOMAINS.LDAP_HOST"));
    \u0275\u0275advance(6);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(9, 8, "DOMAINS.LDAP_HOST"))("formField", ctx_r0.form().host);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.form().host().invalid() ? 10 : -1);
  }
}
function LdapSourceFormComponent_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "label", 10);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "input", 11);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 3, "DOMAINS.LDAP_PORT"), ":");
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(6, 5, "DOMAINS.LDAP_PORT"))("formField", ctx_r0.form().port);
    \u0275\u0275control();
  }
}
function LdapSourceFormComponent_Conditional_0_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "label", 12);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "input", 7);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 3, "DOMAINS.LDAP_USER_ID"), ":");
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(6, 5, "DOMAINS.LDAP_USER_ID"))("formField", ctx_r0.form().uid);
    \u0275\u0275control();
  }
}
function LdapSourceFormComponent_Conditional_0_Conditional_7_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 15);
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
function LdapSourceFormComponent_Conditional_0_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4)(1, "label", 13);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "app-select", 14);
    \u0275\u0275controlCreate();
    \u0275\u0275repeaterCreate(6, LdapSourceFormComponent_Conditional_0_Conditional_7_For_7_Template, 2, 2, "app-option", 15, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "DOMAINS.LDAP_AUTH_METHOD"), ": ");
    \u0275\u0275advance(3);
    \u0275\u0275property("formField", ctx_r0.form().auth_method);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.auth_methods);
  }
}
function LdapSourceFormComponent_Conditional_0_Conditional_9_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "DOMAINS.LDAP_BASE_REQUIRED"), " ");
  }
}
function LdapSourceFormComponent_Conditional_0_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "label", 16);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementStart(4, "span", 6);
    \u0275\u0275text(5, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, ": ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "app-form-field")(8, "input", 7);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(10, LdapSourceFormComponent_Conditional_0_Conditional_9_Conditional_10_Template, 3, 3, "div", 8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("error", ctx_r0.form().base().invalid() && ctx_r0.form().base().touched());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 6, "DOMAINS.LDAP_BASE"));
    \u0275\u0275advance(6);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(9, 8, "DOMAINS.LDAP_BASE"))("formField", ctx_r0.form().base);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.form().base().invalid() ? 10 : -1);
  }
}
function LdapSourceFormComponent_Conditional_0_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "label", 17);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "input", 7);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 3, "DOMAINS.LDAP_BIND_DN"), ":");
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(6, 5, "DOMAINS.LDAP_BIND_DN"))("formField", ctx_r0.form().bind_dn);
    \u0275\u0275control();
  }
}
function LdapSourceFormComponent_Conditional_0_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "label", 18);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "input", 7);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 3, "COMMON.PASSWORD"), ":");
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(6, 5, "COMMON.PASSWORD"))("formField", ctx_r0.form().password);
    \u0275\u0275control();
  }
}
function LdapSourceFormComponent_Conditional_0_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "label", 19);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "input", 7);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 3, "DOMAINS.LDAP_FILTER"), ":");
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(6, 5, "DOMAINS.LDAP_FILTER"))("formField", ctx_r0.form().filter);
    \u0275\u0275control();
  }
}
function LdapSourceFormComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "form", 1);
    \u0275\u0275listener("submit", function LdapSourceFormComponent_Conditional_0_Template_form_submit_0_listener($event) {
      return $event.preventDefault();
    });
    \u0275\u0275conditionalCreate(1, LdapSourceFormComponent_Conditional_0_Conditional_1_Template, 11, 10, "div", 2);
    \u0275\u0275elementStart(2, "div", 3);
    \u0275\u0275conditionalCreate(3, LdapSourceFormComponent_Conditional_0_Conditional_3_Template, 11, 10, "div", 2);
    \u0275\u0275conditionalCreate(4, LdapSourceFormComponent_Conditional_0_Conditional_4_Template, 7, 7, "div", 2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 3);
    \u0275\u0275conditionalCreate(6, LdapSourceFormComponent_Conditional_0_Conditional_6_Template, 7, 7, "div", 2);
    \u0275\u0275conditionalCreate(7, LdapSourceFormComponent_Conditional_0_Conditional_7_Template, 8, 4, "div", 4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 3);
    \u0275\u0275conditionalCreate(9, LdapSourceFormComponent_Conditional_0_Conditional_9_Template, 11, 10, "div", 2);
    \u0275\u0275conditionalCreate(10, LdapSourceFormComponent_Conditional_0_Conditional_10_Template, 7, 7, "div", 2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 3);
    \u0275\u0275conditionalCreate(12, LdapSourceFormComponent_Conditional_0_Conditional_12_Template, 7, 7, "div", 2);
    \u0275\u0275conditionalCreate(13, LdapSourceFormComponent_Conditional_0_Conditional_13_Template, 7, 7, "div", 2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form().name ? 1 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.form().host ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form().port ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.form().uid ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form().auth_method ? 7 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.form().base ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form().bind_dn ? 10 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.form().password ? 12 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form().filter ? 13 : -1);
  }
}
var LdapSourceFormComponent = class _LdapSourceFormComponent {
  /** Signal form fields used for editing the LDAP source */
  form = input(
    void 0,
    ...ngDevMode ? [{ debugName: "form" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** List of available authentication schemes */
  auth_methods = [
    { id: "plain", name: "Plain" },
    { id: "ssl", name: "SSL" },
    { id: "tls", name: "TLS" }
  ];
  static \u0275fac = function LdapSourceFormComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LdapSourceFormComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LdapSourceFormComponent, selectors: [["ldap-source-form"]], inputs: { form: [1, "form"] }, decls: 1, vars: 1, consts: [["ldap-source", "", 1, "flex", "flex-col"], ["ldap-source", "", 1, "flex", "flex-col", 3, "submit"], [1, "field"], [1, "fieldset"], [1, "field", "type"], ["for", "auth-source-name"], ["aria-hidden", "true"], [3, "placeholder", "formField"], ["error", ""], ["for", "host"], ["for", "port"], ["type", "number", 3, "placeholder", "formField"], ["for", "uid"], ["for", "auth-method"], [3, "formField"], [3, "value"], ["for", "base"], ["for", "bind-dn"], ["for", "password"], ["for", "filter"]], template: function LdapSourceFormComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, LdapSourceFormComponent_Conditional_0_Template, 14, 9, "form", 0);
    }
    if (rf & 2) {
      \u0275\u0275conditional(ctx.form() ? 0 : -1);
    }
  }, dependencies: [
    OptionComponent,
    SelectComponent,
    FormFieldComponent,
    FormField,
    TranslatePipe
  ], styles: ["\n[_nghost-%COMP%] {\n  max-width: 100%;\n}\n/*# sourceMappingURL=ldap-source-form.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LdapSourceFormComponent, [{
    type: Component,
    args: [{ selector: "ldap-source-form", template: `
        @if (form()) {
            <form
                ldap-source
                class="flex flex-col"
                (submit)="$event.preventDefault()"
            >
                @if (form().name) {
                    <div class="field">
                        <label
                            for="auth-source-name"
                            [class.error]="
                                form().name().invalid() &&
                                form().name().touched()
                            "
                        >
                            {{ 'COMMON.FIELD_NAME' | translate
                            }}<span aria-hidden="true">*</span>:
                        </label>
                        <app-form-field>
                            <input
                                [placeholder]="'COMMON.FIELD_NAME' | translate"
                                [formField]="form().name"
                            />
                            @if (form().name().invalid()) {
                                <div error>
                                    {{
                                        'DOMAINS.AUTHENTICATION_NAME_REQUIRED'
                                            | translate
                                    }}
                                </div>
                            }
                        </app-form-field>
                    </div>
                }
                <div class="fieldset">
                    @if (form().host) {
                        <div class="field">
                            <label
                                for="host"
                                [class.error]="
                                    form().host().invalid() &&
                                    form().host().touched()
                                "
                            >
                                {{ 'DOMAINS.LDAP_HOST' | translate
                                }}<span aria-hidden="true">*</span>:
                            </label>
                            <app-form-field>
                                <input
                                    [placeholder]="
                                        'DOMAINS.LDAP_HOST' | translate
                                    "
                                    [formField]="form().host"
                                />
                                @if (form().host().invalid()) {
                                    <div error>
                                        {{
                                            'DOMAINS.LDAP_HOST_REQUIRED'
                                                | translate
                                        }}
                                    </div>
                                }
                            </app-form-field>
                        </div>
                    }
                    @if (form().port) {
                        <div class="field">
                            <label for="port"
                                >{{ 'DOMAINS.LDAP_PORT' | translate }}:</label
                            >
                            <app-form-field>
                                <input
                                    type="number"
                                    [placeholder]="
                                        'DOMAINS.LDAP_PORT' | translate
                                    "
                                    [formField]="form().port"
                                />
                            </app-form-field>
                        </div>
                    }
                </div>
                <div class="fieldset">
                    @if (form().uid) {
                        <div class="field">
                            <label for="uid"
                                >{{
                                    'DOMAINS.LDAP_USER_ID' | translate
                                }}:</label
                            >
                            <app-form-field>
                                <input
                                    [placeholder]="
                                        'DOMAINS.LDAP_USER_ID' | translate
                                    "
                                    [formField]="form().uid"
                                />
                            </app-form-field>
                        </div>
                    }
                    @if (form().auth_method) {
                        <div class="field type">
                            <label for="auth-method">
                                {{ 'DOMAINS.LDAP_AUTH_METHOD' | translate }}:
                            </label>
                            <app-form-field>
                                <app-select [formField]="form().auth_method">
                                    @for (type of auth_methods; track type) {
                                        <app-option [value]="type.id">
                                            {{ type.name }}
                                        </app-option>
                                    }
                                </app-select>
                            </app-form-field>
                        </div>
                    }
                </div>
                <div class="fieldset">
                    @if (form().base) {
                        <div class="field">
                            <label
                                for="base"
                                [class.error]="
                                    form().base().invalid() &&
                                    form().base().touched()
                                "
                            >
                                {{ 'DOMAINS.LDAP_BASE' | translate
                                }}<span aria-hidden="true">*</span>:
                            </label>
                            <app-form-field>
                                <input
                                    [placeholder]="
                                        'DOMAINS.LDAP_BASE' | translate
                                    "
                                    [formField]="form().base"
                                />
                                @if (form().base().invalid()) {
                                    <div error>
                                        {{
                                            'DOMAINS.LDAP_BASE_REQUIRED'
                                                | translate
                                        }}
                                    </div>
                                }
                            </app-form-field>
                        </div>
                    }
                    @if (form().bind_dn) {
                        <div class="field">
                            <label for="bind-dn"
                                >{{
                                    'DOMAINS.LDAP_BIND_DN' | translate
                                }}:</label
                            >
                            <app-form-field>
                                <input
                                    [placeholder]="
                                        'DOMAINS.LDAP_BIND_DN' | translate
                                    "
                                    [formField]="form().bind_dn"
                                />
                            </app-form-field>
                        </div>
                    }
                </div>
                <div class="fieldset">
                    @if (form().password) {
                        <div class="field">
                            <label for="password"
                                >{{ 'COMMON.PASSWORD' | translate }}:</label
                            >
                            <app-form-field>
                                <input
                                    [placeholder]="
                                        'COMMON.PASSWORD' | translate
                                    "
                                    [formField]="form().password"
                                />
                            </app-form-field>
                        </div>
                    }
                    @if (form().filter) {
                        <div class="field">
                            <label for="filter"
                                >{{ 'DOMAINS.LDAP_FILTER' | translate }}:</label
                            >
                            <app-form-field>
                                <input
                                    [placeholder]="
                                        'DOMAINS.LDAP_FILTER' | translate
                                    "
                                    [formField]="form().filter"
                                />
                            </app-form-field>
                        </div>
                    }
                </div>
            </form>
        }
    `, imports: [
      OptionComponent,
      SelectComponent,
      FormFieldComponent,
      FormField,
      TranslatePipe
    ], styles: ["/* angular:styles/component:css;6b3fb9ac8283199b;/home/runner/work/backoffice/backoffice/src/app/ui/forms/ldap-source-form.component.ts */\n:host {\n  max-width: 100%;\n}\n/*# sourceMappingURL=ldap-source-form.component.css.map */\n"] }]
  }], null, { form: [{ type: Input, args: [{ isSignal: true, alias: "form", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LdapSourceFormComponent, { className: "LdapSourceFormComponent", filePath: "src/app/ui/forms/ldap-source-form.component.ts", lineNumber: 229 });
})();

// src/app/ui/forms/oauth-source-form.component.ts
var _c0 = () => ({ standalone: true });
var _c1 = () => ["PlaceOS", "Remote"];
var _c2 = () => ["Parameter", "Value"];
function OauthSourceFormComponent_Conditional_0_Conditional_1_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "DOMAINS.AUTHENTICATION_NAME_REQUIRED"), " ");
  }
}
function OauthSourceFormComponent_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1)(1, "label", 5);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementStart(4, "span", 6);
    \u0275\u0275text(5, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, ": ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "app-form-field")(8, "input", 7);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(10, OauthSourceFormComponent_Conditional_0_Conditional_1_Conditional_10_Template, 3, 3, "div", 8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("error", ctx_r0.form().name().invalid() && ctx_r0.form().name().touched());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 6, "COMMON.FIELD_NAME"));
    \u0275\u0275advance(6);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(9, 8, "COMMON.FIELD_NAME"))("formField", ctx_r0.form().name);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.form().name().invalid() ? 10 : -1);
  }
}
function OauthSourceFormComponent_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1)(1, "label", 9);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "input", 7);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 3, "DOMAINS.CLIENT_ID"), ":");
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(6, 5, "DOMAINS.CLIENT_ID"))("formField", ctx_r0.form().client_id);
    \u0275\u0275control();
  }
}
function OauthSourceFormComponent_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1)(1, "label", 10);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "input", 7);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 3, "DOMAINS.CLIENT_SECRET"), ": ");
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(6, 5, "DOMAINS.CLIENT_SECRET"))("formField", ctx_r0.form().client_secret);
    \u0275\u0275control();
  }
}
function OauthSourceFormComponent_Conditional_0_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1)(1, "label", 11);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "input", 7);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 3, "DOMAINS.OAUTH_SITE"), ":");
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(6, 5, "DOMAINS.OAUTH_SITE_PLACEHOLDER"))("formField", ctx_r0.form().site);
    \u0275\u0275control();
  }
}
function OauthSourceFormComponent_Conditional_0_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1)(1, "label", 12);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "input", 7);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 3, "DOMAINS.OAUTH_SCOPES"), ":");
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(6, 5, "DOMAINS.OAUTH_SCOPES"))("formField", ctx_r0.form().scope);
    \u0275\u0275control();
  }
}
function OauthSourceFormComponent_Conditional_0_Conditional_9_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 15);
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
function OauthSourceFormComponent_Conditional_0_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "label", 13);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "app-select", 14);
    \u0275\u0275controlCreate();
    \u0275\u0275repeaterCreate(6, OauthSourceFormComponent_Conditional_0_Conditional_9_For_7_Template, 2, 2, "app-option", 15, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 2, "DOMAINS.OAUTH_TOKEN_METHOD"), ": ");
    \u0275\u0275advance(3);
    \u0275\u0275property("formField", ctx_r0.form().token_method);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.token_methods);
  }
}
function OauthSourceFormComponent_Conditional_0_Conditional_10_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 15);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const type_r3 = ctx.$implicit;
    \u0275\u0275property("value", type_r3.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, type_r3.id === "request_body" ? "DOMAINS.OAUTH_SCHEME_BODY" : "DOMAINS.OAUTH_SCHEME_BASIC"), " ");
  }
}
function OauthSourceFormComponent_Conditional_0_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "label", 16);
    \u0275\u0275text(2, " Authentication Scheme: ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "app-form-field")(4, "app-select", 14);
    \u0275\u0275controlCreate();
    \u0275\u0275repeaterCreate(5, OauthSourceFormComponent_Conditional_0_Conditional_10_For_6_Template, 3, 4, "app-option", 15, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275property("formField", ctx_r0.form().auth_scheme);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.auth_schemes);
  }
}
function OauthSourceFormComponent_Conditional_0_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1)(1, "label", 17);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "input", 7);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 3, "DOMAINS.OAUTH_TOKEN_URL"), ":");
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(6, 5, "DOMAINS.OAUTH_TOKEN_URL"))("formField", ctx_r0.form().token_url);
    \u0275\u0275control();
  }
}
function OauthSourceFormComponent_Conditional_0_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1)(1, "label", 18);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "input", 7);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 3, "DOMAINS.OAUTH_AUTHORISE_URL"), ": ");
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(6, 5, "DOMAINS.OAUTH_AUTHORISE_URL"))("formField", ctx_r0.form().authorize_url);
    \u0275\u0275control();
  }
}
function OauthSourceFormComponent_Conditional_0_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1)(1, "label", 19);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "input", 7);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 3, "DOMAINS.OAUTH_PROFILE_URL"), ":");
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(6, 5, "DOMAINS.OAUTH_PROFILE_URL"))("formField", ctx_r0.form().raw_info_url);
    \u0275\u0275control();
  }
}
function OauthSourceFormComponent_Conditional_0_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "label", 10);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "object-list-field", 20);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function OauthSourceFormComponent_Conditional_0_Conditional_15_Template_object_list_field_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.info_mapping_list, $event) || (ctx_r0.info_mapping_list = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function OauthSourceFormComponent_Conditional_0_Conditional_15_Template_object_list_field_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.updateMappings($event, "info_mappings"));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 4, "DOMAINS.OAUTH_INFO_MAPPINGS"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.info_mapping_list);
    \u0275\u0275property("ngModelOptions", \u0275\u0275pureFunction0(6, _c0))("fields", \u0275\u0275pureFunction0(7, _c1));
    \u0275\u0275control();
  }
}
function OauthSourceFormComponent_Conditional_0_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "label", 10);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "object-list-field", 20);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function OauthSourceFormComponent_Conditional_0_Conditional_16_Template_object_list_field_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.auth_params_list, $event) || (ctx_r0.auth_params_list = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function OauthSourceFormComponent_Conditional_0_Conditional_16_Template_object_list_field_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.updateMappings($event, "authorize_params", false, ["Parameter", "Value"]));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 4, "DOMAINS.OAUTH_AUTHORISE_PARAMS"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.auth_params_list);
    \u0275\u0275property("ngModelOptions", \u0275\u0275pureFunction0(6, _c0))("fields", \u0275\u0275pureFunction0(7, _c2));
    \u0275\u0275control();
  }
}
function OauthSourceFormComponent_Conditional_0_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "label", 10);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "object-list-field", 20);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function OauthSourceFormComponent_Conditional_0_Conditional_17_Template_object_list_field_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.ensure_matching_list, $event) || (ctx_r0.ensure_matching_list = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function OauthSourceFormComponent_Conditional_0_Conditional_17_Template_object_list_field_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.updateMappings($event, "ensure_matching", true, ["Parameter", "Value"]));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 4, "DOMAINS.OAUTH_ENSURE_MATCHING"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.ensure_matching_list);
    \u0275\u0275property("ngModelOptions", \u0275\u0275pureFunction0(6, _c0))("fields", \u0275\u0275pureFunction0(7, _c2));
    \u0275\u0275control();
  }
}
function OauthSourceFormComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "form", 0);
    \u0275\u0275conditionalCreate(1, OauthSourceFormComponent_Conditional_0_Conditional_1_Template, 11, 10, "div", 1);
    \u0275\u0275elementStart(2, "div", 2);
    \u0275\u0275conditionalCreate(3, OauthSourceFormComponent_Conditional_0_Conditional_3_Template, 7, 7, "div", 1);
    \u0275\u0275conditionalCreate(4, OauthSourceFormComponent_Conditional_0_Conditional_4_Template, 7, 7, "div", 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 2);
    \u0275\u0275conditionalCreate(6, OauthSourceFormComponent_Conditional_0_Conditional_6_Template, 7, 7, "div", 1);
    \u0275\u0275conditionalCreate(7, OauthSourceFormComponent_Conditional_0_Conditional_7_Template, 7, 7, "div", 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 2);
    \u0275\u0275conditionalCreate(9, OauthSourceFormComponent_Conditional_0_Conditional_9_Template, 8, 4, "div", 3);
    \u0275\u0275conditionalCreate(10, OauthSourceFormComponent_Conditional_0_Conditional_10_Template, 7, 1, "div", 3);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(11, OauthSourceFormComponent_Conditional_0_Conditional_11_Template, 7, 7, "div", 1);
    \u0275\u0275elementStart(12, "div", 2);
    \u0275\u0275conditionalCreate(13, OauthSourceFormComponent_Conditional_0_Conditional_13_Template, 7, 7, "div", 1);
    \u0275\u0275conditionalCreate(14, OauthSourceFormComponent_Conditional_0_Conditional_14_Template, 7, 7, "div", 1);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(15, OauthSourceFormComponent_Conditional_0_Conditional_15_Template, 5, 8, "div", 4);
    \u0275\u0275conditionalCreate(16, OauthSourceFormComponent_Conditional_0_Conditional_16_Template, 5, 8, "div", 4);
    \u0275\u0275conditionalCreate(17, OauthSourceFormComponent_Conditional_0_Conditional_17_Template, 5, 8, "div", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form().name ? 1 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.form().client_id ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form().client_secret ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.form().site ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form().scope ? 7 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.form().token_method ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form().auth_scheme ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form().token_url ? 11 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.form().authorize_url ? 13 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form().raw_info_url ? 14 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form().info_mappings ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form().authorize_params ? 16 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form().ensure_matching ? 17 : -1);
  }
}
var OauthSourceFormComponent = class _OauthSourceFormComponent {
  /** Signal form fields used for editing the OAuth source */
  form = input(
    void 0,
    ...ngDevMode ? [{ debugName: "form" }] : (
      /* istanbul ignore next */
      []
    )
  );
  formModel = input(
    void 0,
    ...ngDevMode ? [{ debugName: "formModel" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** List of available token request methods */
  token_methods = [
    { id: "get", name: "GET" },
    { id: "post", name: "POST" },
    { id: "put", name: "PUT" }
  ];
  /** List of available authentication schemes */
  auth_schemes = [
    { id: "request_body", name: "Request Body" },
    { id: "basic_auth", name: "Basic Auth" }
  ];
  /** List of info mapping pairs */
  info_mapping_list = signal(
    [],
    ...ngDevMode ? [{ debugName: "info_mapping_list" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** List of authorize params pairs */
  auth_params_list = signal(
    [],
    ...ngDevMode ? [{ debugName: "auth_params_list" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** List of ensure_matching pairs */
  ensure_matching_list = signal(
    [],
    ...ngDevMode ? [{ debugName: "ensure_matching_list" }] : (
      /* istanbul ignore next */
      []
    )
  );
  ngOnChanges(changes) {
    const form2 = this.form();
    if (changes.form && form2) {
      const model = this.formModel()();
      if (form2.info_mappings) {
        const map2 = model.info_mappings || {};
        this.info_mapping_list.set(Object.keys(map2).map((key) => {
          return { PlaceOS: key, Remote: map2[key] };
        }));
      }
      if (form2.authorize_params) {
        const map2 = model.authorize_params || {};
        this.auth_params_list.set(Object.keys(map2).map((key) => {
          return { Parameter: key, Value: map2[key] };
        }));
      }
      if (form2.ensure_matching) {
        const map2 = model.ensure_matching || {};
        this.ensure_matching_list.set(Object.keys(map2).map((key) => {
          const value = map2[key];
          return {
            Parameter: key,
            Value: Array.isArray(value) ? value.join(",") : value
          };
        }));
      }
    }
  }
  updateMappings(mappings, key, split = false, fields = ["PlaceOS", "Remote"]) {
    const map2 = {};
    for (const pair of mappings) {
      if (pair[fields[0]] && pair[fields[1]]) {
        map2[pair[fields[0]]] = !split ? pair[fields[1]] : (pair[fields[1]] || "").split(",");
      }
    }
    this.formModel().update((model) => __spreadProps(__spreadValues({}, model), { [key]: map2 }));
  }
  static \u0275fac = function OauthSourceFormComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _OauthSourceFormComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OauthSourceFormComponent, selectors: [["oauth-source-form"]], inputs: { form: [1, "form"], formModel: [1, "formModel"] }, features: [\u0275\u0275NgOnChangesFeature], decls: 1, vars: 1, consts: [["oauth-source", "", 1, "flex", "flex-col"], [1, "field"], [1, "fieldset"], [1, "field", "type"], [1, "field", "mb-4"], ["for", "auth-source-name"], ["aria-hidden", "true"], [3, "placeholder", "formField"], ["error", ""], ["for", "client-id"], ["for", "client-secret"], ["for", "site"], ["for", "scope"], ["for", "token-method"], [3, "formField"], [3, "value"], ["for", "auth-scheme"], ["for", "token-url"], ["for", "authorize-url"], ["for", "info-url"], [3, "ngModelChange", "ngModel", "ngModelOptions", "fields"]], template: function OauthSourceFormComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, OauthSourceFormComponent_Conditional_0_Template, 18, 13, "form", 0);
    }
    if (rf & 2) {
      \u0275\u0275conditional(ctx.form() ? 0 : -1);
    }
  }, dependencies: [
    OptionComponent,
    SelectComponent,
    FormFieldComponent,
    ObjectListFieldComponent,
    FormsModule,
    \u0275NgNoValidate,
    NgControlStatus,
    NgControlStatusGroup,
    NgModel,
    NgForm,
    FormField,
    TranslatePipe
  ], styles: ["\n[_nghost-%COMP%] {\n  max-width: 100%;\n}\n/*# sourceMappingURL=oauth-source-form.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OauthSourceFormComponent, [{
    type: Component,
    args: [{ selector: "oauth-source-form", template: `
        @if (form()) {
            <form oauth-source class="flex flex-col">
                @if (form().name) {
                    <div class="field">
                        <label
                            for="auth-source-name"
                            [class.error]="
                                form().name().invalid() &&
                                form().name().touched()
                            "
                        >
                            {{ 'COMMON.FIELD_NAME' | translate
                            }}<span aria-hidden="true">*</span>:
                        </label>
                        <app-form-field>
                            <input
                                [placeholder]="'COMMON.FIELD_NAME' | translate"
                                [formField]="form().name"
                            />
                            @if (form().name().invalid()) {
                                <div error>
                                    {{
                                        'DOMAINS.AUTHENTICATION_NAME_REQUIRED'
                                            | translate
                                    }}
                                </div>
                            }
                        </app-form-field>
                    </div>
                }
                <div class="fieldset">
                    @if (form().client_id) {
                        <div class="field">
                            <label for="client-id"
                                >{{ 'DOMAINS.CLIENT_ID' | translate }}:</label
                            >
                            <app-form-field>
                                <input
                                    [placeholder]="
                                        'DOMAINS.CLIENT_ID' | translate
                                    "
                                    [formField]="form().client_id"
                                />
                            </app-form-field>
                        </div>
                    }
                    @if (form().client_secret) {
                        <div class="field">
                            <label for="client-secret"
                                >{{ 'DOMAINS.CLIENT_SECRET' | translate }}:
                            </label>
                            <app-form-field>
                                <input
                                    [placeholder]="
                                        'DOMAINS.CLIENT_SECRET' | translate
                                    "
                                    [formField]="form().client_secret"
                                />
                            </app-form-field>
                        </div>
                    }
                </div>
                <div class="fieldset">
                    @if (form().site) {
                        <div class="field">
                            <label for="site"
                                >{{ 'DOMAINS.OAUTH_SITE' | translate }}:</label
                            >
                            <app-form-field>
                                <input
                                    [placeholder]="
                                        'DOMAINS.OAUTH_SITE_PLACEHOLDER'
                                            | translate
                                    "
                                    [formField]="form().site"
                                />
                            </app-form-field>
                        </div>
                    }
                    @if (form().scope) {
                        <div class="field">
                            <label for="scope"
                                >{{
                                    'DOMAINS.OAUTH_SCOPES' | translate
                                }}:</label
                            >
                            <app-form-field>
                                <input
                                    [placeholder]="
                                        'DOMAINS.OAUTH_SCOPES' | translate
                                    "
                                    [formField]="form().scope"
                                />
                            </app-form-field>
                        </div>
                    }
                </div>
                <div class="fieldset">
                    @if (form().token_method) {
                        <div class="field type">
                            <label for="token-method"
                                >{{ 'DOMAINS.OAUTH_TOKEN_METHOD' | translate }}:
                            </label>
                            <app-form-field>
                                <app-select [formField]="form().token_method">
                                    @for (type of token_methods; track type) {
                                        <app-option [value]="type.id">
                                            {{ type.name }}
                                        </app-option>
                                    }
                                </app-select>
                            </app-form-field>
                        </div>
                    }
                    @if (form().auth_scheme) {
                        <div class="field type">
                            <label for="auth-scheme">
                                Authentication Scheme:
                            </label>
                            <app-form-field>
                                <app-select [formField]="form().auth_scheme">
                                    @for (type of auth_schemes; track type) {
                                        <app-option [value]="type.id">
                                            {{
                                                (type.id === 'request_body'
                                                    ? 'DOMAINS.OAUTH_SCHEME_BODY'
                                                    : 'DOMAINS.OAUTH_SCHEME_BASIC'
                                                ) | translate
                                            }}
                                        </app-option>
                                    }
                                </app-select>
                            </app-form-field>
                        </div>
                    }
                </div>
                @if (form().token_url) {
                    <div class="field">
                        <label for="token-url"
                            >{{ 'DOMAINS.OAUTH_TOKEN_URL' | translate }}:</label
                        >
                        <app-form-field>
                            <input
                                [placeholder]="
                                    'DOMAINS.OAUTH_TOKEN_URL' | translate
                                "
                                [formField]="form().token_url"
                            />
                        </app-form-field>
                    </div>
                }
                <div class="fieldset">
                    @if (form().authorize_url) {
                        <div class="field">
                            <label for="authorize-url"
                                >{{
                                    'DOMAINS.OAUTH_AUTHORISE_URL' | translate
                                }}:
                            </label>
                            <app-form-field>
                                <input
                                    [placeholder]="
                                        'DOMAINS.OAUTH_AUTHORISE_URL'
                                            | translate
                                    "
                                    [formField]="form().authorize_url"
                                />
                            </app-form-field>
                        </div>
                    }
                    @if (form().raw_info_url) {
                        <div class="field">
                            <label for="info-url"
                                >{{
                                    'DOMAINS.OAUTH_PROFILE_URL' | translate
                                }}:</label
                            >
                            <app-form-field>
                                <input
                                    [placeholder]="
                                        'DOMAINS.OAUTH_PROFILE_URL' | translate
                                    "
                                    [formField]="form().raw_info_url"
                                />
                            </app-form-field>
                        </div>
                    }
                </div>
                @if (form().info_mappings) {
                    <div class="field mb-4">
                        <label for="client-secret"
                            >{{
                                'DOMAINS.OAUTH_INFO_MAPPINGS' | translate
                            }}:</label
                        >
                        <object-list-field
                            [(ngModel)]="info_mapping_list"
                            (ngModelChange)="
                                updateMappings($event, 'info_mappings')
                            "
                            [ngModelOptions]="{ standalone: true }"
                            [fields]="['PlaceOS', 'Remote']"
                        />
                    </div>
                }
                @if (form().authorize_params) {
                    <div class="field mb-4">
                        <label for="client-secret"
                            >{{
                                'DOMAINS.OAUTH_AUTHORISE_PARAMS' | translate
                            }}:</label
                        >
                        <object-list-field
                            [(ngModel)]="auth_params_list"
                            (ngModelChange)="
                                updateMappings(
                                    $event,
                                    'authorize_params',
                                    false,
                                    ['Parameter', 'Value']
                                )
                            "
                            [ngModelOptions]="{ standalone: true }"
                            [fields]="['Parameter', 'Value']"
                        />
                    </div>
                }
                @if (form().ensure_matching) {
                    <div class="field mb-4">
                        <label for="client-secret"
                            >{{
                                'DOMAINS.OAUTH_ENSURE_MATCHING' | translate
                            }}:</label
                        >
                        <object-list-field
                            [(ngModel)]="ensure_matching_list"
                            (ngModelChange)="
                                updateMappings(
                                    $event,
                                    'ensure_matching',
                                    true,
                                    ['Parameter', 'Value']
                                )
                            "
                            [ngModelOptions]="{ standalone: true }"
                            [fields]="['Parameter', 'Value']"
                        />
                    </div>
                }
            </form>
        }
    `, imports: [
      OptionComponent,
      SelectComponent,
      FormFieldComponent,
      ObjectListFieldComponent,
      FormsModule,
      TranslatePipe,
      FormField
    ], styles: ["/* angular:styles/component:css;6b3fb9ac8283199b;/home/runner/work/backoffice/backoffice/src/app/ui/forms/oauth-source-form.component.ts */\n:host {\n  max-width: 100%;\n}\n/*# sourceMappingURL=oauth-source-form.component.css.map */\n"] }]
  }], null, { form: [{ type: Input, args: [{ isSignal: true, alias: "form", required: false }] }], formModel: [{ type: Input, args: [{ isSignal: true, alias: "formModel", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(OauthSourceFormComponent, { className: "OauthSourceFormComponent", filePath: "src/app/ui/forms/oauth-source-form.component.ts", lineNumber: 292 });
})();

// src/app/ui/forms/saml-source-form.component.ts
var _c02 = () => ["name", "name_format", "friendly_name"];
var _c12 = () => ({ standalone: true });
var _c22 = () => ["name", "mappings"];
var _c3 = () => ["name", "mapping"];
function SamlSourceFormComponent_Conditional_0_Conditional_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "DOMAINS.AUTHENTICATION_NAME_REQUIRED"), " ");
  }
}
function SamlSourceFormComponent_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "label", 4);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementStart(4, "span", 5);
    \u0275\u0275text(5, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, ": ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "app-form-field")(8, "input", 6);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(10, SamlSourceFormComponent_Conditional_0_Conditional_2_Conditional_10_Template, 3, 3, "div", 7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("error", ctx_r0.form().name().invalid() && ctx_r0.form().name().touched());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 6, "COMMON.FIELD_NAME"));
    \u0275\u0275advance(6);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(9, 8, "COMMON.FIELD_NAME"))("formField", ctx_r0.form().name);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.form().name().invalid() ? 10 : -1);
  }
}
function SamlSourceFormComponent_Conditional_0_Conditional_3_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "DOMAINS.SAML_ISSUER_REQUIRED"), " ");
  }
}
function SamlSourceFormComponent_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "label", 8);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementStart(4, "span", 5);
    \u0275\u0275text(5, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, ": ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "app-form-field")(8, "input", 6);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(10, SamlSourceFormComponent_Conditional_0_Conditional_3_Conditional_10_Template, 3, 3, "div", 7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("error", ctx_r0.form().issuer().invalid() && ctx_r0.form().issuer().touched());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 6, "DOMAINS.SAML_ISSUER"));
    \u0275\u0275advance(6);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(9, 8, "DOMAINS.SAML_ISSUER"))("formField", ctx_r0.form().issuer);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.form().issuer().invalid() ? 10 : -1);
  }
}
function SamlSourceFormComponent_Conditional_0_Conditional_5_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "DOMAINS.SAML_IDP_TARGET_URL_REQUIRED"), " ");
  }
}
function SamlSourceFormComponent_Conditional_0_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "label", 9);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementStart(4, "span", 5);
    \u0275\u0275text(5, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, ": ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "app-form-field")(8, "input", 6);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(10, SamlSourceFormComponent_Conditional_0_Conditional_5_Conditional_10_Template, 3, 3, "div", 7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("error", ctx_r0.form().idp_sso_target_url().invalid() && ctx_r0.form().idp_sso_target_url().touched());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 6, "DOMAINS.SAML_IDP_TARGET_URL"));
    \u0275\u0275advance(6);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(9, 8, "DOMAINS.SAML_IDP_TARGET_URL"))("formField", ctx_r0.form().idp_sso_target_url);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.form().idp_sso_target_url().invalid() ? 10 : -1);
  }
}
function SamlSourceFormComponent_Conditional_0_Conditional_6_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "DOMAINS.SAML_NAME_ID_FORMAT_REQUIRED"), " ");
  }
}
function SamlSourceFormComponent_Conditional_0_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "label", 10);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "input", 6);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, SamlSourceFormComponent_Conditional_0_Conditional_6_Conditional_7_Template, 3, 3, "div", 7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("error", ctx_r0.form().name_identifier_format().invalid() && ctx_r0.form().name_identifier_format().touched());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 6, "DOMAINS.SAML_NAME_ID_FORMAT"), ": ");
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(6, 8, "DOMAINS.SAML_NAME_ID_FORMAT"))("formField", ctx_r0.form().name_identifier_format);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.form().name_identifier_format().invalid() ? 7 : -1);
  }
}
function SamlSourceFormComponent_Conditional_0_Conditional_7_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "DOMAINS.SAML_REQUEST_ATTRIBUTES_REQUIRED"), " ");
  }
}
function SamlSourceFormComponent_Conditional_0_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "label", 11);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "object-list-field", 12);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, SamlSourceFormComponent_Conditional_0_Conditional_7_Conditional_5_Template, 3, 3, "div", 13);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("error", ctx_r0.form().request_attributes().invalid() && ctx_r0.form().request_attributes().touched());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 6, "DOMAINS.SAML_REQUEST_ATTRIBUTES"), ": ");
    \u0275\u0275advance(2);
    \u0275\u0275property("formField", ctx_r0.form().request_attributes)("fields", \u0275\u0275pureFunction0(8, _c02));
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form().request_attributes().invalid() && ctx_r0.form().request_attributes().touched() ? 5 : -1);
  }
}
function SamlSourceFormComponent_Conditional_0_Conditional_9_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "DOMAINS.SAML_ASSERTION_URL_REQUIRED"), " ");
  }
}
function SamlSourceFormComponent_Conditional_0_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "label", 14);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementStart(4, "span", 5);
    \u0275\u0275text(5, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, ": ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "app-form-field")(8, "input", 6);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(10, SamlSourceFormComponent_Conditional_0_Conditional_9_Conditional_10_Template, 3, 3, "div", 7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("error", ctx_r0.form().assertion_consumer_service_url().invalid() && ctx_r0.form().assertion_consumer_service_url().touched());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 6, "DOMAINS.SAML_ASSERTION_URL"));
    \u0275\u0275advance(6);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(9, 8, "DOMAINS.SAML_ASSERTION_URL"))("formField", ctx_r0.form().assertion_consumer_service_url);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.form().assertion_consumer_service_url().invalid() ? 10 : -1);
  }
}
function SamlSourceFormComponent_Conditional_0_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "label", 15);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "input", 6);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 3, "DOMAINS.SAML_CERT_FINGERPRINT"), ":");
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(6, 5, "DOMAINS.SAML_CERT_FINGERPRINT"))("formField", ctx_r0.form().idp_cert_fingerprint);
    \u0275\u0275control();
  }
}
function SamlSourceFormComponent_Conditional_0_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "label", 16);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "textarea", 6);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 3, "DOMAINS.SAML_CERT_FULL"), ":");
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(6, 5, "DOMAINS.SAML_CERT_FULL"))("formField", ctx_r0.form().idp_cert);
    \u0275\u0275control();
  }
}
function SamlSourceFormComponent_Conditional_0_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "label", 17);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "input", 6);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 3, "DOMAINS.SAML_UID_ATTRIBUTE"), ":");
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(6, 5, "DOMAINS.SAML_UID_ATTRIBUTE"))("formField", ctx_r0.form().uid_attribute);
    \u0275\u0275control();
  }
}
function SamlSourceFormComponent_Conditional_0_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "label", 18);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "input", 6);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 3, "DOMAINS.SAML_ATTRIBUTE_SERVICE_NAME"), ":");
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(6, 5, "DOMAINS.SAML_ATTRIBUTE_SERVICE_NAME"))("formField", ctx_r0.form().attribute_service_name);
    \u0275\u0275control();
  }
}
function SamlSourceFormComponent_Conditional_0_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "label", 19);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "object-list-field", 20);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function SamlSourceFormComponent_Conditional_0_Conditional_15_Template_object_list_field_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.attribute_statement_mappings, $event) || (ctx_r0.attribute_statement_mappings = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function SamlSourceFormComponent_Conditional_0_Conditional_15_Template_object_list_field_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.updateAttributeStatements($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 4, "DOMAINS.SAML_ATTRIBUTE_STATEMENTS"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.attribute_statement_mappings);
    \u0275\u0275property("ngModelOptions", \u0275\u0275pureFunction0(6, _c12))("fields", \u0275\u0275pureFunction0(7, _c22));
    \u0275\u0275control();
  }
}
function SamlSourceFormComponent_Conditional_0_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "label", 19);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "object-list-field", 20);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function SamlSourceFormComponent_Conditional_0_Conditional_16_Template_object_list_field_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.runtime_param_list, $event) || (ctx_r0.runtime_param_list = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function SamlSourceFormComponent_Conditional_0_Conditional_16_Template_object_list_field_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.updateRuntimeParams($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 4, "DOMAINS.SAML_IDP_SSO_RUNTIME_PARAMS"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.runtime_param_list);
    \u0275\u0275property("ngModelOptions", \u0275\u0275pureFunction0(6, _c12))("fields", \u0275\u0275pureFunction0(7, _c3));
    \u0275\u0275control();
  }
}
function SamlSourceFormComponent_Conditional_0_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "label", 21);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "input", 6);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 3, "DOMAINS.SAML_IDP_SLO_TARGET_URL"), ":");
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(6, 5, "DOMAINS.SAML_IDP_SLO_TARGET_URL"))("formField", ctx_r0.form().idp_slo_target_url);
    \u0275\u0275control();
  }
}
function SamlSourceFormComponent_Conditional_0_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "label", 22);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "input", 6);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 3, "DOMAINS.SAML_SLO_DEFAULT_RELAY_STATE"), ":");
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(6, 5, "DOMAINS.SAML_SLO_DEFAULT_RELAY_STATE"))("formField", ctx_r0.form().slo_default_relay_state);
    \u0275\u0275control();
  }
}
function SamlSourceFormComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "form", 0)(1, "div", 1);
    \u0275\u0275conditionalCreate(2, SamlSourceFormComponent_Conditional_0_Conditional_2_Template, 11, 10, "div", 2);
    \u0275\u0275conditionalCreate(3, SamlSourceFormComponent_Conditional_0_Conditional_3_Template, 11, 10, "div", 2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 1);
    \u0275\u0275conditionalCreate(5, SamlSourceFormComponent_Conditional_0_Conditional_5_Template, 11, 10, "div", 2);
    \u0275\u0275conditionalCreate(6, SamlSourceFormComponent_Conditional_0_Conditional_6_Template, 8, 10, "div", 2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, SamlSourceFormComponent_Conditional_0_Conditional_7_Template, 6, 9, "div", 3);
    \u0275\u0275elementStart(8, "div", 1);
    \u0275\u0275conditionalCreate(9, SamlSourceFormComponent_Conditional_0_Conditional_9_Template, 11, 10, "div", 2);
    \u0275\u0275conditionalCreate(10, SamlSourceFormComponent_Conditional_0_Conditional_10_Template, 7, 7, "div", 2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(11, SamlSourceFormComponent_Conditional_0_Conditional_11_Template, 7, 7, "div", 2);
    \u0275\u0275elementStart(12, "div", 1);
    \u0275\u0275conditionalCreate(13, SamlSourceFormComponent_Conditional_0_Conditional_13_Template, 7, 7, "div", 2);
    \u0275\u0275conditionalCreate(14, SamlSourceFormComponent_Conditional_0_Conditional_14_Template, 7, 7, "div", 2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(15, SamlSourceFormComponent_Conditional_0_Conditional_15_Template, 5, 8, "div", 3);
    \u0275\u0275conditionalCreate(16, SamlSourceFormComponent_Conditional_0_Conditional_16_Template, 5, 8, "div", 3);
    \u0275\u0275elementStart(17, "div", 1);
    \u0275\u0275conditionalCreate(18, SamlSourceFormComponent_Conditional_0_Conditional_18_Template, 7, 7, "div", 2);
    \u0275\u0275conditionalCreate(19, SamlSourceFormComponent_Conditional_0_Conditional_19_Template, 7, 7, "div", 2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.form().name ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form().issuer ? 3 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.form().idp_sso_target_url ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form().name_identifier_format ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form().request_attributes ? 7 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.form().assertion_consumer_service_url ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form().idp_cert_fingerprint ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form().idp_cert ? 11 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.form().uid_attribute ? 13 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form().attribute_service_name ? 14 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form().attribute_statements ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form().idp_sso_target_url_runtime_params ? 16 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.form().idp_slo_target_url ? 18 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form().slo_default_relay_state ? 19 : -1);
  }
}
var SamlSourceFormComponent = class _SamlSourceFormComponent {
  /** Signal form fields used for editing the SAML source */
  form = input(
    void 0,
    ...ngDevMode ? [{ debugName: "form" }] : (
      /* istanbul ignore next */
      []
    )
  );
  formModel = input(
    void 0,
    ...ngDevMode ? [{ debugName: "formModel" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** List of attribute statement pairs */
  attribute_statement_mappings = signal(
    [],
    ...ngDevMode ? [{ debugName: "attribute_statement_mappings" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** List of runtime param pairs */
  runtime_param_list = signal(
    [],
    ...ngDevMode ? [{ debugName: "runtime_param_list" }] : (
      /* istanbul ignore next */
      []
    )
  );
  ngOnChanges(changes) {
    const form2 = this.form();
    if (changes.form && form2) {
      const model = this.formModel()();
      if (form2.attribute_statements) {
        const map2 = model.attribute_statements || {};
        this.attribute_statement_mappings.set(Object.keys(map2).map((key) => {
          return { name: key, mappings: map2[key].join(",") };
        }));
      }
      if (form2.idp_sso_target_url_runtime_params) {
        const map2 = model.idp_sso_target_url_runtime_params || {};
        this.runtime_param_list.set(Object.keys(map2).map((key) => {
          return { name: key, mapping: map2[key] };
        }));
      }
    }
  }
  /**
   * Update the form control value for attribute statements. No delay, so
   * a save directly after a change still has it
   * @param mappings Mapping listing
   */
  updateAttributeStatements(mappings) {
    const map2 = {};
    for (const pair of mappings) {
      if (pair.name && pair.mappings) {
        map2[pair.name] = pair.mappings.split(",");
      }
    }
    this.formModel().update((model) => __spreadProps(__spreadValues({}, model), {
      attribute_statements: map2
    }));
  }
  /**
   * Update the form control value for runtime parameters
   * @param mappings Mapping listing
   */
  updateRuntimeParams(mappings) {
    const map2 = {};
    for (const pair of mappings) {
      if (pair.name && pair.mapping) {
        map2[pair.name] = pair.mapping;
      }
    }
    this.formModel().update((model) => __spreadProps(__spreadValues({}, model), {
      idp_sso_target_url_runtime_params: map2
    }));
  }
  static \u0275fac = function SamlSourceFormComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SamlSourceFormComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SamlSourceFormComponent, selectors: [["saml-source-form"]], inputs: { form: [1, "form"], formModel: [1, "formModel"] }, features: [\u0275\u0275NgOnChangesFeature], decls: 1, vars: 1, consts: [["saml-source", "", 1, "flex", "flex-col"], [1, "fieldset"], [1, "field"], [1, "field", "mb-4"], ["for", "auth-source-name"], ["aria-hidden", "true"], [3, "placeholder", "formField"], ["error", ""], ["for", "issuer"], ["for", "idp-target"], ["for", "name-identifier-format"], ["for", "request-attributes"], [3, "formField", "fields"], [1, "error-message"], ["for", "assertion-url"], ["for", "cert-fingerprint"], ["for", "cert"], ["for", "uid-attribute"], ["for", "attribute-service-name"], ["for", "client-secret"], [3, "ngModelChange", "ngModel", "ngModelOptions", "fields"], ["for", "slo-target"], ["for", "slo-relay"]], template: function SamlSourceFormComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, SamlSourceFormComponent_Conditional_0_Template, 20, 14, "form", 0);
    }
    if (rf & 2) {
      \u0275\u0275conditional(ctx.form() ? 0 : -1);
    }
  }, dependencies: [
    FormFieldComponent,
    FormField,
    FormsModule,
    \u0275NgNoValidate,
    NgControlStatus,
    NgControlStatusGroup,
    NgModel,
    NgForm,
    ObjectListFieldComponent,
    TranslatePipe
  ], styles: ["\n[_nghost-%COMP%] {\n  max-width: 100%;\n}\n.error-message[_ngcontent-%COMP%] {\n  color: var(--%NS%error);\n  font-size: 0.75em;\n  font-weight: 400;\n  padding: 0.5em;\n}\n/*# sourceMappingURL=saml-source-form.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SamlSourceFormComponent, [{
    type: Component,
    args: [{ selector: "saml-source-form", template: `
        @if (form()) {
            <form saml-source class="flex flex-col">
                <div class="fieldset">
                    @if (form().name) {
                        <div class="field">
                            <label
                                for="auth-source-name"
                                [class.error]="
                                    form().name().invalid() &&
                                    form().name().touched()
                                "
                            >
                                {{ 'COMMON.FIELD_NAME' | translate
                                }}<span aria-hidden="true">*</span>:
                            </label>
                            <app-form-field>
                                <input
                                    [placeholder]="
                                        'COMMON.FIELD_NAME' | translate
                                    "
                                    [formField]="form().name"
                                />
                                @if (form().name().invalid()) {
                                    <div error>
                                        {{
                                            'DOMAINS.AUTHENTICATION_NAME_REQUIRED'
                                                | translate
                                        }}
                                    </div>
                                }
                            </app-form-field>
                        </div>
                    }
                    @if (form().issuer) {
                        <div class="field">
                            <label
                                for="issuer"
                                [class.error]="
                                    form().issuer().invalid() &&
                                    form().issuer().touched()
                                "
                            >
                                {{ 'DOMAINS.SAML_ISSUER' | translate
                                }}<span aria-hidden="true">*</span>:
                            </label>
                            <app-form-field>
                                <input
                                    [placeholder]="
                                        'DOMAINS.SAML_ISSUER' | translate
                                    "
                                    [formField]="form().issuer"
                                />
                                @if (form().issuer().invalid()) {
                                    <div error>
                                        {{
                                            'DOMAINS.SAML_ISSUER_REQUIRED'
                                                | translate
                                        }}
                                    </div>
                                }
                            </app-form-field>
                        </div>
                    }
                </div>
                <div class="fieldset">
                    @if (form().idp_sso_target_url) {
                        <div class="field">
                            <label
                                for="idp-target"
                                [class.error]="
                                    form().idp_sso_target_url().invalid() &&
                                    form().idp_sso_target_url().touched()
                                "
                            >
                                {{ 'DOMAINS.SAML_IDP_TARGET_URL' | translate
                                }}<span aria-hidden="true">*</span>:
                            </label>
                            <app-form-field>
                                <input
                                    [placeholder]="
                                        'DOMAINS.SAML_IDP_TARGET_URL'
                                            | translate
                                    "
                                    [formField]="form().idp_sso_target_url"
                                />
                                @if (form().idp_sso_target_url().invalid()) {
                                    <div error>
                                        {{
                                            'DOMAINS.SAML_IDP_TARGET_URL_REQUIRED'
                                                | translate
                                        }}
                                    </div>
                                }
                            </app-form-field>
                        </div>
                    }
                    @if (form().name_identifier_format) {
                        <div class="field">
                            <label
                                for="name-identifier-format"
                                [class.error]="
                                    form().name_identifier_format().invalid() &&
                                    form().name_identifier_format().touched()
                                "
                            >
                                {{ 'DOMAINS.SAML_NAME_ID_FORMAT' | translate }}:
                            </label>
                            <app-form-field>
                                <input
                                    [placeholder]="
                                        'DOMAINS.SAML_NAME_ID_FORMAT'
                                            | translate
                                    "
                                    [formField]="form().name_identifier_format"
                                />
                                @if (
                                    form().name_identifier_format().invalid()
                                ) {
                                    <div error>
                                        {{
                                            'DOMAINS.SAML_NAME_ID_FORMAT_REQUIRED'
                                                | translate
                                        }}
                                    </div>
                                }
                            </app-form-field>
                        </div>
                    }
                </div>
                @if (form().request_attributes) {
                    <div class="field mb-4">
                        <label
                            for="request-attributes"
                            [class.error]="
                                form().request_attributes().invalid() &&
                                form().request_attributes().touched()
                            "
                        >
                            {{ 'DOMAINS.SAML_REQUEST_ATTRIBUTES' | translate }}:
                        </label>
                        <object-list-field
                            [formField]="form().request_attributes"
                            [fields]="['name', 'name_format', 'friendly_name']"
                        />
                        @if (
                            form().request_attributes().invalid() &&
                            form().request_attributes().touched()
                        ) {
                            <div class="error-message">
                                {{
                                    'DOMAINS.SAML_REQUEST_ATTRIBUTES_REQUIRED'
                                        | translate
                                }}
                            </div>
                        }
                    </div>
                }
                <div class="fieldset">
                    @if (form().assertion_consumer_service_url) {
                        <div class="field">
                            <label
                                for="assertion-url"
                                [class.error]="
                                    form()
                                        .assertion_consumer_service_url()
                                        .invalid() &&
                                    form()
                                        .assertion_consumer_service_url()
                                        .touched()
                                "
                            >
                                {{ 'DOMAINS.SAML_ASSERTION_URL' | translate
                                }}<span aria-hidden="true">*</span>:
                            </label>
                            <app-form-field>
                                <input
                                    [placeholder]="
                                        'DOMAINS.SAML_ASSERTION_URL' | translate
                                    "
                                    [formField]="
                                        form().assertion_consumer_service_url
                                    "
                                />
                                @if (
                                    form()
                                        .assertion_consumer_service_url()
                                        .invalid()
                                ) {
                                    <div error>
                                        {{
                                            'DOMAINS.SAML_ASSERTION_URL_REQUIRED'
                                                | translate
                                        }}
                                    </div>
                                }
                            </app-form-field>
                        </div>
                    }
                    @if (form().idp_cert_fingerprint) {
                        <div class="field">
                            <label for="cert-fingerprint"
                                >{{
                                    'DOMAINS.SAML_CERT_FINGERPRINT' | translate
                                }}:</label
                            >
                            <app-form-field>
                                <input
                                    [placeholder]="
                                        'DOMAINS.SAML_CERT_FINGERPRINT'
                                            | translate
                                    "
                                    [formField]="form().idp_cert_fingerprint"
                                />
                            </app-form-field>
                        </div>
                    }
                </div>
                @if (form().idp_cert) {
                    <div class="field">
                        <label for="cert"
                            >{{ 'DOMAINS.SAML_CERT_FULL' | translate }}:</label
                        >
                        <app-form-field>
                            <textarea
                                [placeholder]="
                                    'DOMAINS.SAML_CERT_FULL' | translate
                                "
                                [formField]="form().idp_cert"
                            ></textarea>
                        </app-form-field>
                    </div>
                }
                <div class="fieldset">
                    @if (form().uid_attribute) {
                        <div class="field">
                            <label for="uid-attribute"
                                >{{
                                    'DOMAINS.SAML_UID_ATTRIBUTE' | translate
                                }}:</label
                            >
                            <app-form-field>
                                <input
                                    [placeholder]="
                                        'DOMAINS.SAML_UID_ATTRIBUTE' | translate
                                    "
                                    [formField]="form().uid_attribute"
                                />
                            </app-form-field>
                        </div>
                    }
                    @if (form().attribute_service_name) {
                        <div class="field">
                            <label for="attribute-service-name"
                                >{{
                                    'DOMAINS.SAML_ATTRIBUTE_SERVICE_NAME'
                                        | translate
                                }}:</label
                            >
                            <app-form-field>
                                <input
                                    [placeholder]="
                                        'DOMAINS.SAML_ATTRIBUTE_SERVICE_NAME'
                                            | translate
                                    "
                                    [formField]="form().attribute_service_name"
                                />
                            </app-form-field>
                        </div>
                    }
                </div>
                @if (form().attribute_statements) {
                    <div class="field mb-4">
                        <label for="client-secret"
                            >{{
                                'DOMAINS.SAML_ATTRIBUTE_STATEMENTS' | translate
                            }}:</label
                        >
                        <object-list-field
                            [(ngModel)]="attribute_statement_mappings"
                            (ngModelChange)="updateAttributeStatements($event)"
                            [ngModelOptions]="{ standalone: true }"
                            [fields]="['name', 'mappings']"
                        />
                    </div>
                }
                @if (form().idp_sso_target_url_runtime_params) {
                    <div class="field mb-4">
                        <label for="client-secret"
                            >{{
                                'DOMAINS.SAML_IDP_SSO_RUNTIME_PARAMS'
                                    | translate
                            }}:</label
                        >
                        <object-list-field
                            [(ngModel)]="runtime_param_list"
                            (ngModelChange)="updateRuntimeParams($event)"
                            [ngModelOptions]="{ standalone: true }"
                            [fields]="['name', 'mapping']"
                        />
                    </div>
                }
                <div class="fieldset">
                    @if (form().idp_slo_target_url) {
                        <div class="field">
                            <label for="slo-target"
                                >{{
                                    'DOMAINS.SAML_IDP_SLO_TARGET_URL'
                                        | translate
                                }}:</label
                            >
                            <app-form-field>
                                <input
                                    [placeholder]="
                                        'DOMAINS.SAML_IDP_SLO_TARGET_URL'
                                            | translate
                                    "
                                    [formField]="form().idp_slo_target_url"
                                />
                            </app-form-field>
                        </div>
                    }
                    @if (form().slo_default_relay_state) {
                        <div class="field">
                            <label for="slo-relay"
                                >{{
                                    'DOMAINS.SAML_SLO_DEFAULT_RELAY_STATE'
                                        | translate
                                }}:</label
                            >
                            <app-form-field>
                                <input
                                    [placeholder]="
                                        'DOMAINS.SAML_SLO_DEFAULT_RELAY_STATE'
                                            | translate
                                    "
                                    [formField]="form().slo_default_relay_state"
                                />
                            </app-form-field>
                        </div>
                    }
                </div>
            </form>
        }
    `, imports: [
      FormFieldComponent,
      FormField,
      TranslatePipe,
      FormsModule,
      ObjectListFieldComponent
    ], styles: ["/* angular:styles/component:css;af991bfb9e0d9e64;/home/runner/work/backoffice/backoffice/src/app/ui/forms/saml-source-form.component.ts */\n:host {\n  max-width: 100%;\n}\n.error-message {\n  color: var(--error);\n  font-size: 0.75em;\n  font-weight: 400;\n  padding: 0.5em;\n}\n/*# sourceMappingURL=saml-source-form.component.css.map */\n"] }]
  }], null, { form: [{ type: Input, args: [{ isSignal: true, alias: "form", required: false }] }], formModel: [{ type: Input, args: [{ isSignal: true, alias: "formModel", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SamlSourceFormComponent, { className: "SamlSourceFormComponent", filePath: "src/app/ui/forms/saml-source-form.component.ts", lineNumber: 387 });
})();

// src/app/overlays/auth-source-modal.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function AuthSourceModalComponent_Conditional_2_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const type_r3 = ctx.$implicit;
    \u0275\u0275property("value", type_r3.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", type_r3.name, " ");
  }
}
function AuthSourceModalComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "label", 2);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "app-select", 3);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function AuthSourceModalComponent_Conditional_2_Template_app_select_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.active_type, $event) || (ctx_r1.active_type = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function AuthSourceModalComponent_Conditional_2_Template_app_select_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setType($event));
    });
    \u0275\u0275repeaterCreate(7, AuthSourceModalComponent_Conditional_2_For_8_Template, 2, 2, "app-option", 4, _forTrack0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 3, "DOMAINS.AUTHENTICATION_SOURCE_TYPE"), ": ");
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.active_type);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(6, 5, "DOMAINS.AUTHENTICATION_SOURCE_SELECT"));
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.source_types);
  }
}
function AuthSourceModalComponent_Conditional_3_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "saml-source-form", 5);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("form", ctx_r1.samlForm)("formModel", ctx_r1.samlFormModel);
  }
}
function AuthSourceModalComponent_Conditional_3_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "ldap-source-form", 6);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("form", ctx_r1.ldapForm);
  }
}
function AuthSourceModalComponent_Conditional_3_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "oauth-source-form", 5);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("form", ctx_r1.oauthForm)("formModel", ctx_r1.oauthFormModel);
  }
}
function AuthSourceModalComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, AuthSourceModalComponent_Conditional_3_Case_0_Template, 1, 2, "saml-source-form", 5)(1, AuthSourceModalComponent_Conditional_3_Case_1_Template, 1, 1, "ldap-source-form", 6)(2, AuthSourceModalComponent_Conditional_3_Case_2_Template, 1, 2, "oauth-source-form", 5);
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional((tmp_1_0 = ctx_r1.type()) === "saml" ? 0 : tmp_1_0 === "ldap" ? 1 : 2);
  }
}
var AuthSourceModalComponent = class _AuthSourceModalComponent {
  _dialog = inject(DialogRef);
  _data = inject(DIALOG_DATA);
  /** List of available authentication sources */
  source_types = [
    { id: "oauth", name: "OAuth" },
    { id: "ldap", name: "LDAP" },
    { id: "saml", name: "SAML2" }
  ];
  /** Emitter for events on the modal */
  event = new EventEmitter();
  loading = signal(
    "",
    ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  oauthFormModel = signal(
    generateOAuthSourceForm(),
    ...ngDevMode ? [{ debugName: "oauthFormModel" }] : (
      /* istanbul ignore next */
      []
    )
  );
  oauthForm = form(this.oauthFormModel, applyOAuthSourceFormSchema);
  samlFormModel = signal(
    generateSAMLSourceForm(newItem(SamlAuthentication, { authority_id: this._data.domain.id })),
    ...ngDevMode ? [{ debugName: "samlFormModel" }] : (
      /* istanbul ignore next */
      []
    )
  );
  samlForm = form(this.samlFormModel, applySAMLSourceFormSchema);
  ldapFormModel = signal(
    generateLDAPSourceForm(newItem(LdapAuthentication, { authority_id: this._data.domain.id })),
    ...ngDevMode ? [{ debugName: "ldapFormModel" }] : (
      /* istanbul ignore next */
      []
    )
  );
  ldapForm = form(this.ldapFormModel, applyLDAPSourceFormSchema);
  item = signal(
    null,
    ...ngDevMode ? [{ debugName: "item" }] : (
      /* istanbul ignore next */
      []
    )
  );
  active_type = signal(
    null,
    ...ngDevMode ? [{ debugName: "active_type" }] : (
      /* istanbul ignore next */
      []
    )
  );
  type = computed(
    () => this.item() ? authSourceType(this.item()) : "oauth",
    ...ngDevMode ? [{ debugName: "type" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Whether the triggers is new or not */
  get is_new() {
    return !this._data.auth_source;
  }
  ngOnInit() {
    if (this._data.auth_source) {
      this.item.set(this._data.auth_source);
      this.active_type.set(this.type());
    }
    this.initialiseForm();
  }
  /**
   * Set the type of auth source to create
   * @param type Type of auth source
   */
  setType(type) {
    const data = { authority_id: this._data.domain.id };
    switch (type) {
      case "saml":
        this.item.set(newItem(SamlAuthentication, data));
        break;
      case "ldap":
        this.item.set(newItem(LdapAuthentication, data));
        break;
      default:
        this.item.set(newItem(OauthAuthentication, data));
        break;
    }
    this.initialiseForm();
  }
  updateMethod(item) {
    const data = item;
    const id = item.id;
    switch (this.type()) {
      case "saml": {
        const body2 = toBody(SamlAuthentication, data);
        return id ? saml_authentications_exports.update({ id, body: body2 }).then(orThrow) : saml_authentications_exports.create({ body: newSAMLSourceBody(body2) }).then(orThrow);
      }
      case "ldap": {
        const body2 = toBody(LdapAuthentication, data);
        return id ? ldap_authentications_exports.update({ id, body: body2 }).then(orThrow) : ldap_authentications_exports.create({ body: body2 }).then(orThrow);
      }
    }
    const body = toBody(OauthAuthentication, data);
    return id ? oauth_authentications_exports.update({ id, body }).then(orThrow) : oauth_authentications_exports.create({ body }).then(orThrow);
  }
  /**
   * Create item if new or update if exsiting
   */
  async save() {
    if (!this.item())
      return;
    if (!await this.submitActiveForm()) {
      return;
    }
    this.loading.set("Saving authentication source...");
    const method = this.updateMethod(__spreadValues(__spreadValues({}, this.item()), this.activeFormModel()));
    method.then((item) => {
      this.event.emit({ reason: "done", metadata: { source: item } });
      notifySuccess(i18n("DOMAINS.AUTHENTICATION_SAVE_SUCCESS"));
      this._dialog.close();
    }, async (err) => {
      this.loading.set("");
      notifyError(i18n("DOMAINS.AUTHENTICATION_SAVE_ERROR", {
        error: await readError(err)
      }));
    });
  }
  /**
   * Generate the form fields for the active item type
   */
  initialiseForm() {
    if (!this.item())
      return;
    const item = this.item();
    if ("client_id" in item) {
      this.oauthFormModel.set(generateOAuthSourceForm(item));
    } else if ("issuer" in item) {
      this.samlFormModel.set(generateSAMLSourceForm(item));
    } else {
      this.ldapFormModel.set(generateLDAPSourceForm(item));
    }
  }
  async submitActiveForm() {
    switch (this.type()) {
      case "saml":
        await submit(this.samlForm, async () => void 0);
        return !this.samlForm().invalid();
      case "ldap":
        await submit(this.ldapForm, async () => void 0);
        return !this.ldapForm().invalid();
    }
    await submit(this.oauthForm, async () => void 0);
    return !this.oauthForm().invalid();
  }
  activeFormModel() {
    switch (this.type()) {
      case "saml":
        return this.samlFormModel();
      case "ldap":
        return this.ldapFormModel();
    }
    return this.oauthFormModel();
  }
  static \u0275fac = function AuthSourceModalComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AuthSourceModalComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AuthSourceModalComponent, selectors: [["app-auth-source-modal"]], decls: 4, vars: 7, consts: [[3, "save", "heading", "loading", "disable_confirm"], [1, "flex", "flex-col"], ["for", "type"], ["name", "type", 3, "ngModelChange", "ngModel", "placeholder"], [3, "value"], [3, "form", "formModel"], [3, "form"]], template: function AuthSourceModalComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "fullscreen-modal-shell", 0);
      \u0275\u0275pipe(1, "translate");
      \u0275\u0275listener("save", function AuthSourceModalComponent_Template_fullscreen_modal_shell_save_0_listener() {
        return ctx.save();
      });
      \u0275\u0275conditionalCreate(2, AuthSourceModalComponent_Conditional_2_Template, 9, 7, "div", 1);
      \u0275\u0275conditionalCreate(3, AuthSourceModalComponent_Conditional_3_Template, 3, 1);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275property("heading", \u0275\u0275pipeBind1(1, 5, ctx.is_new ? "DOMAINS.AUTHENTICATION_NEW" : "DOMAINS.AUTHENTICATION_EDIT"))("loading", ctx.loading())("disable_confirm", !ctx.item());
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.is_new ? 2 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.item() ? 3 : -1);
    }
  }, dependencies: [
    OptionComponent,
    SelectComponent,
    FormFieldComponent,
    FullscreenModalShellComponent,
    FormsModule,
    NgControlStatus,
    NgModel,
    SamlSourceFormComponent,
    LdapSourceFormComponent,
    OauthSourceFormComponent,
    TranslatePipe
  ], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuthSourceModalComponent, [{
    type: Component,
    args: [{ selector: "app-auth-source-modal", template: `
        <fullscreen-modal-shell
            [heading]="
                (is_new
                    ? 'DOMAINS.AUTHENTICATION_NEW'
                    : 'DOMAINS.AUTHENTICATION_EDIT'
                ) | translate
            "
            [loading]="loading()"
            [disable_confirm]="!item()"
            (save)="save()"
        >
            @if (is_new) {
                <div class="flex flex-col">
                    <label for="type"
                        >{{ 'DOMAINS.AUTHENTICATION_SOURCE_TYPE' | translate }}:
                    </label>
                    <app-form-field>
                        <app-select
                            name="type"
                            [(ngModel)]="active_type"
                            (ngModelChange)="setType($event)"
                            [placeholder]="
                                'DOMAINS.AUTHENTICATION_SOURCE_SELECT'
                                    | translate
                            "
                        >
                            @for (type of source_types; track type.id) {
                                <app-option [value]="type.id">
                                    {{ type.name }}
                                </app-option>
                            }
                        </app-select>
                    </app-form-field>
                </div>
            }
            @if (item()) {
                @switch (type()) {
                    @case ('saml') {
                        <saml-source-form
                            [form]="samlForm"
                            [formModel]="samlFormModel"
                        />
                    }
                    @case ('ldap') {
                        <ldap-source-form [form]="ldapForm" />
                    }
                    @default {
                        <oauth-source-form
                            [form]="oauthForm"
                            [formModel]="oauthFormModel"
                        />
                    }
                }
            }
        </fullscreen-modal-shell>
    `, imports: [
      OptionComponent,
      SelectComponent,
      FormFieldComponent,
      FullscreenModalShellComponent,
      TranslatePipe,
      FormsModule,
      SamlSourceFormComponent,
      LdapSourceFormComponent,
      OauthSourceFormComponent
    ] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AuthSourceModalComponent, { className: "AuthSourceModalComponent", filePath: "src/app/overlays/auth-source-modal.component.ts", lineNumber: 128 });
})();

// node_modules/ts-md5/dist/index.es.js
var c = new Int32Array(4);
var h = class _h {
  static hashStr(i, a = false) {
    return this.onePassHasher.start().appendStr(i).end(a);
  }
  static hashAsciiStr(i, a = false) {
    return this.onePassHasher.start().appendAsciiStr(i).end(a);
  }
  // Private Static Variables
  static stateIdentity = new Int32Array([
    1732584193,
    -271733879,
    -1732584194,
    271733878
  ]);
  static buffer32Identity = new Int32Array([
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ]);
  static hexChars = "0123456789abcdef";
  static hexOut = [];
  // Permanent instance is to use for one-call hashing
  static onePassHasher = new _h();
  static _hex(i) {
    const a = _h.hexChars, t = _h.hexOut;
    let e, s, r, n;
    for (n = 0; n < 4; n += 1)
      for (s = n * 8, e = i[n], r = 0; r < 8; r += 2)
        t[s + 1 + r] = a.charAt(e & 15), e >>>= 4, t[s + 0 + r] = a.charAt(e & 15), e >>>= 4;
    return t.join("");
  }
  static _md5cycle(i, a) {
    let t = i[0], e = i[1], s = i[2], r = i[3];
    t += (e & s | ~e & r) + a[0] - 680876936 | 0, t = (t << 7 | t >>> 25) + e | 0, r += (t & e | ~t & s) + a[1] - 389564586 | 0, r = (r << 12 | r >>> 20) + t | 0, s += (r & t | ~r & e) + a[2] + 606105819 | 0, s = (s << 17 | s >>> 15) + r | 0, e += (s & r | ~s & t) + a[3] - 1044525330 | 0, e = (e << 22 | e >>> 10) + s | 0, t += (e & s | ~e & r) + a[4] - 176418897 | 0, t = (t << 7 | t >>> 25) + e | 0, r += (t & e | ~t & s) + a[5] + 1200080426 | 0, r = (r << 12 | r >>> 20) + t | 0, s += (r & t | ~r & e) + a[6] - 1473231341 | 0, s = (s << 17 | s >>> 15) + r | 0, e += (s & r | ~s & t) + a[7] - 45705983 | 0, e = (e << 22 | e >>> 10) + s | 0, t += (e & s | ~e & r) + a[8] + 1770035416 | 0, t = (t << 7 | t >>> 25) + e | 0, r += (t & e | ~t & s) + a[9] - 1958414417 | 0, r = (r << 12 | r >>> 20) + t | 0, s += (r & t | ~r & e) + a[10] - 42063 | 0, s = (s << 17 | s >>> 15) + r | 0, e += (s & r | ~s & t) + a[11] - 1990404162 | 0, e = (e << 22 | e >>> 10) + s | 0, t += (e & s | ~e & r) + a[12] + 1804603682 | 0, t = (t << 7 | t >>> 25) + e | 0, r += (t & e | ~t & s) + a[13] - 40341101 | 0, r = (r << 12 | r >>> 20) + t | 0, s += (r & t | ~r & e) + a[14] - 1502002290 | 0, s = (s << 17 | s >>> 15) + r | 0, e += (s & r | ~s & t) + a[15] + 1236535329 | 0, e = (e << 22 | e >>> 10) + s | 0, t += (e & r | s & ~r) + a[1] - 165796510 | 0, t = (t << 5 | t >>> 27) + e | 0, r += (t & s | e & ~s) + a[6] - 1069501632 | 0, r = (r << 9 | r >>> 23) + t | 0, s += (r & e | t & ~e) + a[11] + 643717713 | 0, s = (s << 14 | s >>> 18) + r | 0, e += (s & t | r & ~t) + a[0] - 373897302 | 0, e = (e << 20 | e >>> 12) + s | 0, t += (e & r | s & ~r) + a[5] - 701558691 | 0, t = (t << 5 | t >>> 27) + e | 0, r += (t & s | e & ~s) + a[10] + 38016083 | 0, r = (r << 9 | r >>> 23) + t | 0, s += (r & e | t & ~e) + a[15] - 660478335 | 0, s = (s << 14 | s >>> 18) + r | 0, e += (s & t | r & ~t) + a[4] - 405537848 | 0, e = (e << 20 | e >>> 12) + s | 0, t += (e & r | s & ~r) + a[9] + 568446438 | 0, t = (t << 5 | t >>> 27) + e | 0, r += (t & s | e & ~s) + a[14] - 1019803690 | 0, r = (r << 9 | r >>> 23) + t | 0, s += (r & e | t & ~e) + a[3] - 187363961 | 0, s = (s << 14 | s >>> 18) + r | 0, e += (s & t | r & ~t) + a[8] + 1163531501 | 0, e = (e << 20 | e >>> 12) + s | 0, t += (e & r | s & ~r) + a[13] - 1444681467 | 0, t = (t << 5 | t >>> 27) + e | 0, r += (t & s | e & ~s) + a[2] - 51403784 | 0, r = (r << 9 | r >>> 23) + t | 0, s += (r & e | t & ~e) + a[7] + 1735328473 | 0, s = (s << 14 | s >>> 18) + r | 0, e += (s & t | r & ~t) + a[12] - 1926607734 | 0, e = (e << 20 | e >>> 12) + s | 0, t += (e ^ s ^ r) + a[5] - 378558 | 0, t = (t << 4 | t >>> 28) + e | 0, r += (t ^ e ^ s) + a[8] - 2022574463 | 0, r = (r << 11 | r >>> 21) + t | 0, s += (r ^ t ^ e) + a[11] + 1839030562 | 0, s = (s << 16 | s >>> 16) + r | 0, e += (s ^ r ^ t) + a[14] - 35309556 | 0, e = (e << 23 | e >>> 9) + s | 0, t += (e ^ s ^ r) + a[1] - 1530992060 | 0, t = (t << 4 | t >>> 28) + e | 0, r += (t ^ e ^ s) + a[4] + 1272893353 | 0, r = (r << 11 | r >>> 21) + t | 0, s += (r ^ t ^ e) + a[7] - 155497632 | 0, s = (s << 16 | s >>> 16) + r | 0, e += (s ^ r ^ t) + a[10] - 1094730640 | 0, e = (e << 23 | e >>> 9) + s | 0, t += (e ^ s ^ r) + a[13] + 681279174 | 0, t = (t << 4 | t >>> 28) + e | 0, r += (t ^ e ^ s) + a[0] - 358537222 | 0, r = (r << 11 | r >>> 21) + t | 0, s += (r ^ t ^ e) + a[3] - 722521979 | 0, s = (s << 16 | s >>> 16) + r | 0, e += (s ^ r ^ t) + a[6] + 76029189 | 0, e = (e << 23 | e >>> 9) + s | 0, t += (e ^ s ^ r) + a[9] - 640364487 | 0, t = (t << 4 | t >>> 28) + e | 0, r += (t ^ e ^ s) + a[12] - 421815835 | 0, r = (r << 11 | r >>> 21) + t | 0, s += (r ^ t ^ e) + a[15] + 530742520 | 0, s = (s << 16 | s >>> 16) + r | 0, e += (s ^ r ^ t) + a[2] - 995338651 | 0, e = (e << 23 | e >>> 9) + s | 0, t += (s ^ (e | ~r)) + a[0] - 198630844 | 0, t = (t << 6 | t >>> 26) + e | 0, r += (e ^ (t | ~s)) + a[7] + 1126891415 | 0, r = (r << 10 | r >>> 22) + t | 0, s += (t ^ (r | ~e)) + a[14] - 1416354905 | 0, s = (s << 15 | s >>> 17) + r | 0, e += (r ^ (s | ~t)) + a[5] - 57434055 | 0, e = (e << 21 | e >>> 11) + s | 0, t += (s ^ (e | ~r)) + a[12] + 1700485571 | 0, t = (t << 6 | t >>> 26) + e | 0, r += (e ^ (t | ~s)) + a[3] - 1894986606 | 0, r = (r << 10 | r >>> 22) + t | 0, s += (t ^ (r | ~e)) + a[10] - 1051523 | 0, s = (s << 15 | s >>> 17) + r | 0, e += (r ^ (s | ~t)) + a[1] - 2054922799 | 0, e = (e << 21 | e >>> 11) + s | 0, t += (s ^ (e | ~r)) + a[8] + 1873313359 | 0, t = (t << 6 | t >>> 26) + e | 0, r += (e ^ (t | ~s)) + a[15] - 30611744 | 0, r = (r << 10 | r >>> 22) + t | 0, s += (t ^ (r | ~e)) + a[6] - 1560198380 | 0, s = (s << 15 | s >>> 17) + r | 0, e += (r ^ (s | ~t)) + a[13] + 1309151649 | 0, e = (e << 21 | e >>> 11) + s | 0, t += (s ^ (e | ~r)) + a[4] - 145523070 | 0, t = (t << 6 | t >>> 26) + e | 0, r += (e ^ (t | ~s)) + a[11] - 1120210379 | 0, r = (r << 10 | r >>> 22) + t | 0, s += (t ^ (r | ~e)) + a[2] + 718787259 | 0, s = (s << 15 | s >>> 17) + r | 0, e += (r ^ (s | ~t)) + a[9] - 343485551 | 0, e = (e << 21 | e >>> 11) + s | 0, i[0] = t + i[0] | 0, i[1] = e + i[1] | 0, i[2] = s + i[2] | 0, i[3] = r + i[3] | 0;
  }
  _dataLength = 0;
  _bufferLength = 0;
  _state = new Int32Array(4);
  _buffer = new ArrayBuffer(68);
  _buffer8;
  _buffer32;
  constructor() {
    this._buffer8 = new Uint8Array(this._buffer, 0, 68), this._buffer32 = new Uint32Array(this._buffer, 0, 17), this.start();
  }
  /**
   * Initialise buffer to be hashed
   */
  start() {
    return this._dataLength = 0, this._bufferLength = 0, this._state.set(_h.stateIdentity), this;
  }
  // Char to code point to to array conversion:
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/charCodeAt
  // #Example.3A_Fixing_charCodeAt_to_handle_non-Basic-Multilingual-Plane_characters_if_their_presence_earlier_in_the_string_is_unknown
  /**
   * Append a UTF-8 string to the hash buffer
   * @param str String to append
   */
  appendStr(i) {
    const a = this._buffer8, t = this._buffer32;
    let e = this._bufferLength, s, r;
    for (r = 0; r < i.length; r += 1) {
      if (s = i.charCodeAt(r), s < 128)
        a[e++] = s;
      else if (s < 2048)
        a[e++] = (s >>> 6) + 192, a[e++] = s & 63 | 128;
      else if (s < 55296 || s > 56319)
        a[e++] = (s >>> 12) + 224, a[e++] = s >>> 6 & 63 | 128, a[e++] = s & 63 | 128;
      else {
        if (s = (s - 55296) * 1024 + (i.charCodeAt(++r) - 56320) + 65536, s > 1114111)
          throw new Error(
            "Unicode standard supports code points up to U+10FFFF"
          );
        a[e++] = (s >>> 18) + 240, a[e++] = s >>> 12 & 63 | 128, a[e++] = s >>> 6 & 63 | 128, a[e++] = s & 63 | 128;
      }
      e >= 64 && (this._dataLength += 64, _h._md5cycle(this._state, t), e -= 64, t[0] = t[16]);
    }
    return this._bufferLength = e, this;
  }
  /**
   * Append an ASCII string to the hash buffer
   * @param str String to append
   */
  appendAsciiStr(i) {
    const a = this._buffer8, t = this._buffer32;
    let e = this._bufferLength, s, r = 0;
    for (; ; ) {
      for (s = Math.min(i.length - r, 64 - e); s--; )
        a[e++] = i.charCodeAt(r++);
      if (e < 64)
        break;
      this._dataLength += 64, _h._md5cycle(this._state, t), e = 0;
    }
    return this._bufferLength = e, this;
  }
  /**
   * Append a byte array to the hash buffer
   * @param input array to append
   */
  appendByteArray(i) {
    const a = this._buffer8, t = this._buffer32;
    let e = this._bufferLength, s, r = 0;
    for (; ; ) {
      for (s = Math.min(i.length - r, 64 - e); s--; )
        a[e++] = i[r++];
      if (e < 64)
        break;
      this._dataLength += 64, _h._md5cycle(this._state, t), e = 0;
    }
    return this._bufferLength = e, this;
  }
  /**
   * Get the state of the hash buffer
   */
  getState() {
    const i = this._state;
    return {
      buffer: String.fromCharCode.apply(null, Array.from(this._buffer8)),
      buflen: this._bufferLength,
      length: this._dataLength,
      state: [i[0], i[1], i[2], i[3]]
    };
  }
  /**
   * Override the current state of the hash buffer
   * @param state New hash buffer state
   */
  setState(i) {
    const a = i.buffer, t = i.state, e = this._state;
    let s;
    for (this._dataLength = i.length, this._bufferLength = i.buflen, e[0] = t[0], e[1] = t[1], e[2] = t[2], e[3] = t[3], s = 0; s < a.length; s += 1)
      this._buffer8[s] = a.charCodeAt(s);
  }
  /**
   * Hash the current state of the hash buffer and return the result
   * @param raw Whether to return the value as an `Int32Array`
   */
  end(i = false) {
    const a = this._bufferLength, t = this._buffer8, e = this._buffer32, s = (a >> 2) + 1;
    this._dataLength += a;
    const r = this._dataLength * 8;
    if (t[a] = 128, t[a + 1] = t[a + 2] = t[a + 3] = 0, e.set(_h.buffer32Identity.subarray(s), s), a > 55 && (_h._md5cycle(this._state, e), e.set(_h.buffer32Identity)), r <= 4294967295)
      e[14] = r;
    else {
      const n = r.toString(16).match(/(.*?)(.{0,8})$/);
      if (n === null) return i ? c : "";
      const o = parseInt(n[2], 16), _ = parseInt(n[1], 16) || 0;
      e[14] = o, e[15] = _;
    }
    return _h._md5cycle(this._state, e), i ? this._state : _h._hex(this._state);
  }
};
if (h.hashStr("hello") !== "5d41402abc4b2a76b9719d911017c592")
  throw new Error("Md5 self test failed.");

// src/app/domains/applications.utilities.ts
function generateApplicationFormModel(app) {
  return {
    name: app?.name || "",
    scopes: app?.scopes || "",
    subsystems: app?.subsystems || [],
    skip_authorization: !!app?.skip_authorization,
    redirect_uri: app?.redirect_uri || "",
    client_id: app?.uid || "",
    // The API has no such field, so it is not saved. It starts off for each form
    preserve_client_id: false
  };
}
var applyApplicationFormSchema = (path) => {
  required(path.name);
  validate(
    path.redirect_uri,
    ({ value }) => isValidUrl(value()) ? void 0 : { kind: "url", message: "Invalid URL" }
  );
};

// src/app/domains/application-form.component.ts
var _c03 = () => ["Enter", ",", " "];
var _c13 = () => ({ standalone: true });
function ApplicationFormComponent_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "label", 6);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementStart(4, "span", 7);
    \u0275\u0275text(5, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, ": ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "app-form-field")(8, "input", 8);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 9);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("error", ctx_r0.form.name().invalid() && ctx_r0.form.name().touched());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 5, "COMMON.FIELD_NAME"));
    \u0275\u0275advance(6);
    \u0275\u0275property("formField", ctx_r0.form.name);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 7, "DOMAINS.APP_NAME_REQUIRED"), " ");
  }
}
function ApplicationFormComponent_Conditional_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "label", 10);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "input", 11);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 3, "DOMAINS.APP_SCOPES"), ":");
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(6, 5, "DOMAINS.APP_SCOPES"))("formField", ctx_r0.form.scopes);
    \u0275\u0275control();
  }
}
function ApplicationFormComponent_Conditional_1_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "label", 12);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field", 13)(5, "app-chip-list", 14);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 4, "DOMAINS.APP_SUBSYSTEMS"), ":");
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(6, 6, "DOMAINS.APP_SUBSYSTEMS"))("separators", \u0275\u0275pureFunction0(8, _c03))("formField", ctx_r0.form.subsystems);
    \u0275\u0275control();
  }
}
function ApplicationFormComponent_Conditional_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "label", 15);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "input", 16);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 9);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 3, "DOMAINS.APP_REDIRECT_URL"), ": ");
    \u0275\u0275advance(3);
    \u0275\u0275property("formField", ctx_r0.form.redirect_uri);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 5, "DOMAINS.APP_REDIRECT_URL_REQUIRED"), " ");
  }
}
function ApplicationFormComponent_Conditional_1_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "label", 17);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "input", 18);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 5, "DOMAINS.APP_CLIENT_ID"), ": ");
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(6, 7, "DOMAINS.APP_CLIENT_PLACEHOLDER"))("disabled", true)("ngModel", ctx_r0.client_id())("ngModelOptions", \u0275\u0275pureFunction0(9, _c13));
    \u0275\u0275control();
  }
}
function ApplicationFormComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "form", 1)(1, "div", 2);
    \u0275\u0275conditionalCreate(2, ApplicationFormComponent_Conditional_1_Conditional_2_Template, 12, 9, "div", 3);
    \u0275\u0275conditionalCreate(3, ApplicationFormComponent_Conditional_1_Conditional_3_Template, 7, 7, "div", 3);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, ApplicationFormComponent_Conditional_1_Conditional_4_Template, 7, 9, "div", 3);
    \u0275\u0275conditionalCreate(5, ApplicationFormComponent_Conditional_1_Conditional_5_Template, 9, 7, "div", 3);
    \u0275\u0275elementStart(6, "div", 4)(7, "settings-toggle", 5);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "settings-toggle", 5);
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(11, ApplicationFormComponent_Conditional_1_Conditional_11_Template, 7, 10, "div", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.form.name ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form.scopes ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form.subsystems ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form.redirect_uri ? 5 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("label", \u0275\u0275pipeBind1(8, 9, "DOMAINS.APP_SKIP"))("formField", ctx_r0.form.skip_authorization);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275property("label", \u0275\u0275pipeBind1(10, 11, "DOMAINS.APP_PRESERVE_ID"))("formField", ctx_r0.form.preserve_client_id);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.form.redirect_uri ? 11 : -1);
  }
}
var ApplicationFormComponent = class _ApplicationFormComponent {
  _dialog_ref = inject(DialogRef);
  _data = inject(DIALOG_DATA);
  _name = "DOMAINS.APPLICATION";
  _injector = inject(Injector);
  event = new EventEmitter();
  formModel = signal(
    generateApplicationFormModel(this._data.item),
    ...ngDevMode ? [{ debugName: "formModel" }] : (
      /* istanbul ignore next */
      []
    )
  );
  form = form(this.formModel, applyApplicationFormSchema);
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
  client_id = signal(
    "",
    ...ngDevMode ? [{ debugName: "client_id" }] : (
      /* istanbul ignore next */
      []
    )
  );
  constructor() {
    onSaveHotkey(() => this.submit());
  }
  ngOnInit() {
    const item = this._data.item;
    const edit = !!item.id;
    this.heading.set(i18n(`DOMAINS.APPLICATION_${edit ? "EDIT" : "NEW"}`));
    effect(() => {
      const redirect_value = `${this.formModel().redirect_uri || ""}`;
      const trimmed_value = redirect_value.trim();
      if (redirect_value !== trimmed_value) {
        this.formModel.update((value) => __spreadProps(__spreadValues({}, value), {
          redirect_uri: trimmed_value
        }));
      }
      if (item.uid) {
        this.client_id.set(item.uid);
        return;
      }
      this.client_id.set(trimmed_value ? h.hashStr(trimmed_value.toLowerCase()) : "");
    }, { injector: this._injector });
  }
  async submit() {
    await submitFormDialog(this.form, {
      loading: this.loading,
      validation: this.validation,
      event: this.event,
      close: () => this._dialog_ref.close()
    }, `${this._name}_`, () => {
      const save_item = __spreadProps(__spreadValues({}, mergeFormItem(this._data.item, this.formModel())), {
        uid: this.client_id()
      });
      const body = toBody(DoorkeeperApplication, save_item);
      return this._data.item.id ? oauth_applications_exports.update({ id: this._data.item.id, body }).then(orThrow) : oauth_applications_exports.create({ body }).then(orThrow);
    });
  }
  static \u0275fac = function ApplicationFormComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ApplicationFormComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ApplicationFormComponent, selectors: [["application-form"]], outputs: { event: "event" }, decls: 2, vars: 4, consts: [[3, "validationChange", "save", "validation", "heading", "loading"], ["application", "", 1, "flex", "flex-col"], [1, "fieldset"], [1, "field"], [1, "fieldset", "mb-4"], [1, "flex-1", 3, "label", "formField"], ["for", "application-name"], ["aria-hidden", "true"], ["id", "application-name", "placeholder", "Application Name", 3, "formField"], ["error", ""], ["for", "scopes"], ["id", "scopes", 3, "placeholder", "formField"], ["for", "subsystems-input"], [1, "w-full"], ["inputId", "subsystems-input", "aria-label", "Subsystem List", 3, "placeholder", "separators", "formField"], ["for", "redirect-uri"], ["id", "redirect-uri", "placeholder", "Redirect URI e.g. http://localhost:4200/oauth-resp.html", "spellcheck", "false", "autocapitalize", "none", 3, "formField"], ["for", "client-id"], ["id", "client-id", "name", "client-id", 3, "placeholder", "disabled", "ngModel", "ngModelOptions"]], template: function ApplicationFormComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "fullscreen-modal-shell", 0);
      \u0275\u0275twoWayListener("validationChange", function ApplicationFormComponent_Template_fullscreen_modal_shell_validationChange_0_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.validation, $event) || (ctx.validation = $event);
        return $event;
      });
      \u0275\u0275listener("save", function ApplicationFormComponent_Template_fullscreen_modal_shell_save_0_listener() {
        return ctx.submit();
      });
      \u0275\u0275conditionalCreate(1, ApplicationFormComponent_Conditional_1_Template, 12, 13, "form", 1);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275twoWayProperty("validation", ctx.validation);
      \u0275\u0275property("heading", ctx.heading())("loading", ctx.loading());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.form ? 1 : -1);
    }
  }, dependencies: [
    FormFieldComponent,
    ChipListComponent,
    FormsModule,
    \u0275NgNoValidate,
    DefaultValueAccessor,
    NgControlStatus,
    NgControlStatusGroup,
    NgModel,
    NgForm,
    SettingsToggleComponent,
    FormField,
    FullscreenModalShellComponent,
    TranslatePipe
  ], styles: ["\nsettings-form-field[_ngcontent-%COMP%] {\n  margin-bottom: 1.5em;\n}\n/*# sourceMappingURL=application-form.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ApplicationFormComponent, [{
    type: Component,
    args: [{ selector: "application-form", template: `
        <fullscreen-modal-shell
            [(validation)]="validation"
            [heading]="heading()"
            [loading]="loading()"
            (save)="submit()"
        >
            @if (form) {
                <form application class="flex flex-col">
                    <div class="fieldset">
                        @if (form.name) {
                            <div class="field">
                                <label
                                    for="application-name"
                                    [class.error]="
                                        form.name().invalid() &&
                                        form.name().touched()
                                    "
                                >
                                    {{ 'COMMON.FIELD_NAME' | translate
                                    }}<span aria-hidden="true">*</span>:
                                </label>
                                <app-form-field>
                                    <input
                                        id="application-name"
                                        placeholder="Application Name"
                                        [formField]="form.name"
                                    />
                                    <div error>
                                        {{
                                            'DOMAINS.APP_NAME_REQUIRED'
                                                | translate
                                        }}
                                    </div>
                                </app-form-field>
                            </div>
                        }
                        @if (form.scopes) {
                            <div class="field">
                                <label for="scopes"
                                    >{{
                                        'DOMAINS.APP_SCOPES' | translate
                                    }}:</label
                                >
                                <app-form-field>
                                    <input
                                        id="scopes"
                                        [placeholder]="
                                            'DOMAINS.APP_SCOPES' | translate
                                        "
                                        [formField]="form.scopes"
                                    />
                                </app-form-field>
                            </div>
                        }
                    </div>
                    @if (form.subsystems) {
                        <div class="field">
                            <label for="subsystems-input"
                                >{{
                                    'DOMAINS.APP_SUBSYSTEMS' | translate
                                }}:</label
                            >
                            <app-form-field class="w-full">
                                <app-chip-list
                                    inputId="subsystems-input"
                                    aria-label="Subsystem List"
                                    [placeholder]="
                                        'DOMAINS.APP_SUBSYSTEMS' | translate
                                    "
                                    [separators]="['Enter', ',', ' ']"
                                    [formField]="form.subsystems"
                                />
                            </app-form-field>
                        </div>
                    }
                    @if (form.redirect_uri) {
                        <div class="field">
                            <label for="redirect-uri"
                                >{{ 'DOMAINS.APP_REDIRECT_URL' | translate }}:
                            </label>
                            <app-form-field>
                                <input
                                    id="redirect-uri"
                                    placeholder="Redirect URI e.g. http://localhost:4200/oauth-resp.html"
                                    spellcheck="false"
                                    autocapitalize="none"
                                    [formField]="form.redirect_uri"
                                />
                                <div error>
                                    {{
                                        'DOMAINS.APP_REDIRECT_URL_REQUIRED'
                                            | translate
                                    }}
                                </div>
                            </app-form-field>
                        </div>
                    }
                    <div class="fieldset mb-4">
                        <settings-toggle
                            class="flex-1"
                            [label]="'DOMAINS.APP_SKIP' | translate"
                            [formField]="form.skip_authorization"
                        />
                        <settings-toggle
                            class="flex-1"
                            [label]="'DOMAINS.APP_PRESERVE_ID' | translate"
                            [formField]="form.preserve_client_id"
                        />
                    </div>
                    @if (form.redirect_uri) {
                        <div class="field">
                            <label for="client-id"
                                >{{ 'DOMAINS.APP_CLIENT_ID' | translate }}:
                            </label>
                            <app-form-field>
                                <input
                                    id="client-id"
                                    name="client-id"
                                    [placeholder]="
                                        'DOMAINS.APP_CLIENT_PLACEHOLDER'
                                            | translate
                                    "
                                    [disabled]="true"
                                    [ngModel]="client_id()"
                                    [ngModelOptions]="{ standalone: true }"
                                />
                            </app-form-field>
                        </div>
                    }
                </form>
            }
        </fullscreen-modal-shell>
    `, imports: [
      FormFieldComponent,
      ChipListComponent,
      FormsModule,
      TranslatePipe,
      SettingsToggleComponent,
      FormField,
      FullscreenModalShellComponent
    ], styles: ["/* angular:styles/component:css;7d9f4f199b56d3a7;/home/runner/work/backoffice/backoffice/src/app/domains/application-form.component.ts */\nsettings-form-field {\n  margin-bottom: 1.5em;\n}\n/*# sourceMappingURL=application-form.component.css.map */\n"] }]
  }], () => [], { event: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ApplicationFormComponent, { className: "ApplicationFormComponent", filePath: "src/app/domains/application-form.component.ts", lineNumber: 189 });
})();

// src/app/domains/domain-state.service.ts
var DomainStateService = class _DomainStateService {
  _state = inject(ActiveItemService);
  _dialog = inject(Dialog);
  _router = inject(Router);
  _url = toSignal(this._router.events.pipe(filter((event) => event instanceof NavigationEnd), map((event) => event.urlAfterRedirects)), { initialValue: this._router.url });
  _changed = signal(
    0,
    ...ngDevMode ? [{ debugName: "_changed" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** The last save or removal that the tab lists must show */
  _application_change = null;
  _auth_source_change = null;
  item = computed(
    () => this._state.activeOf("domains"),
    ...ngDevMode ? [{ debugName: "item" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _domain_id = computed(
    () => this.item()?.id || void 0,
    ...ngDevMode ? [{ debugName: "_domain_id" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _tab = computed(
    () => this._url().split(/[?#]/)[0].split("/")[3],
    ...ngDevMode ? [{ debugName: "_tab" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Once opened, retain a tab's data until the user selects another domain.
  _opened_tabs = linkedSignal(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_opened_tabs" } : (
    /* istanbul ignore next */
    {}
  )), {
    source: () => ({ id: this._domain_id(), tab: this._tab() }),
    computation: ({ id, tab }, previous) => ({
      id,
      tabs: /* @__PURE__ */ new Set([
        ...previous && previous.value.id === id ? previous.value.tabs : [],
        tab
      ])
    })
  }));
  _load_users = computed(
    () => this._opened_tabs().tabs.has("users"),
    ...ngDevMode ? [{ debugName: "_load_users" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _load_auth = computed(
    () => this._opened_tabs().tabs.has("authentication"),
    ...ngDevMode ? [{ debugName: "_load_auth" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _load_applications = computed(
    () => this._opened_tabs().tabs.has("applications"),
    ...ngDevMode ? [{ debugName: "_load_applications" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _users = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_users" } : (
    /* istanbul ignore next */
    {}
  )), {
    params: () => this._domain_id() ? {
      id: this._domain_id(),
      changed: this._changed(),
      full: this._load_users()
    } : void 0,
    loader: async ({ params, abortSignal }) => {
      const empty = { data: [], total: 0 };
      const response = await users_exports.query({
        authority_id: params.id,
        limit: params.full ? 1e3 : 1
      }, { signal: abortSignal }).then(orThrowPage).catch(reportLoadError(empty));
      return __spreadProps(__spreadValues({}, response), {
        data: response.data.map((user) => newItem(UserAdminMetadataResponse, user)).sort((a, b) => a.name.localeCompare(b.name))
      });
    }
  }));
  users = computed(
    () => this._load_users() ? this._users.value()?.data || [] : [],
    ...ngDevMode ? [{ debugName: "users" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _auth_sources = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_auth_sources" } : (
    /* istanbul ignore next */
    {}
  )), {
    params: () => this._domain_id() ? {
      id: this._domain_id(),
      changed: this._changed(),
      full: this._load_auth()
    } : void 0,
    loader: async ({ params, abortSignal }) => {
      const options = { signal: abortSignal };
      const q = __spreadValues({
        authority_id: params.id
      }, params.full ? {} : { limit: 1 });
      const load = async () => {
        const results = await Promise.allSettled([
          saml_authentications_exports.query(q, options).then(orThrowPage),
          oauth_authentications_exports.query(q, options).then(orThrowPage),
          ldap_authentications_exports.query(q, options).then(orThrowPage)
        ]);
        const responses = results.filter((result) => result.status === "fulfilled").map((result) => result.value);
        return {
          data: responses.flatMap((response2) => response2.data),
          total: responses.map((response2) => response2.total).reduce((total, count) => total + count, 0)
        };
      };
      const change = this._auth_source_change;
      const response = await loadUntilShown(load, (list) => !params.full || listShows(list.data, change));
      if (params.full)
        this._auth_source_change = null;
      return response;
    }
  }));
  auth_sources = computed(
    () => this._load_auth() ? this._auth_sources.value()?.data || [] : [],
    ...ngDevMode ? [{ debugName: "auth_sources" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _applications = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_applications" } : (
    /* istanbul ignore next */
    {}
  )), {
    params: () => this._domain_id() ? {
      id: this._domain_id(),
      changed: this._changed(),
      full: this._load_applications()
    } : void 0,
    loader: async ({ params, abortSignal }) => {
      const empty = { data: [], total: 0 };
      const change = this._application_change;
      const load = async () => {
        const response2 = await oauth_applications_exports.query(__spreadValues({
          authority_id: params.id
        }, params.full ? {} : { limit: 1 }), { signal: abortSignal }).then(orThrowPage);
        return __spreadProps(__spreadValues({}, response2), {
          data: response2.data.map((app) => newItem(DoorkeeperApplication, app)).sort((a, b) => a.name.localeCompare(b.name))
        });
      };
      const response = await loadUntilShown(load, (list) => !params.full || listShows(list.data, change)).catch(reportLoadError(empty));
      if (params.full)
        this._application_change = null;
      return response;
    }
  }));
  applications = computed(
    () => this._load_applications() ? this._applications.value()?.data || [] : [],
    ...ngDevMode ? [{ debugName: "applications" }] : (
      /* istanbul ignore next */
      []
    )
  );
  loading = computed(
    () => this._users.isLoading() || this._auth_sources.isLoading() || this._applications.isLoading(),
    ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  counts = computed(
    () => ({
      applications: this._applications.value()?.total || 0,
      auth_sources: this._auth_sources.value()?.total || 0,
      users: this._users.value()?.total || 0
    }),
    ...ngDevMode ? [{ debugName: "counts" }] : (
      /* istanbul ignore next */
      []
    )
  );
  get active_item() {
    return this._state.activeOf("domains");
  }
  async update(domain) {
    const item = await domains_exports.update(__spreadProps(__spreadValues({
      id: domain.id
    }, domainUpdateScope()), {
      body: toBody(Authority, domain)
    })).then(orThrow);
    this._state.replaceItem(item);
  }
  async performAzureIntegration() {
    const item = this._state.activeOf("domains");
    if (!item)
      return;
    const result = await tenant_consent_exports.query({ id: item.id }).then(orThrow).catch((error) => {
      notifyError(i18n("DOMAINS.AZURE_INTEGRATION_ERROR", {
        error: describeError(error)
      }));
      return null;
    });
    if (result?.url) {
      window.open(result.url, "_blank", "noopener noreferrer");
    }
  }
  /**
   * Open the modal to create a new system
   */
  async editApplication(item) {
    item = item || newItem(DoorkeeperApplication, { owner_id: this.active_item.id });
    const ref = this._dialog.open(ApplicationFormComponent, {
      data: { item, name: "DOMAINS.APPLICATION" }
    });
    const details = await waitForDialog(ref, "done");
    if (details?.reason !== "done")
      return;
    this._application_change = savedChange(details.metadata?.item);
    this._changed.set((/* @__PURE__ */ new Date()).valueOf());
  }
  /**
   * Remove application from domain
   * @param item Application to delete
   */
  async deleteApplication(item) {
    const details = await openConfirmModal({
      title: `Delete application`,
      content: `<p>Are you sure you want delete the application ${escapeHtml(item.name)}?</p><p>Configuration will be <strong>immediately</strong> updated</p>`,
      icon: { type: "icon", content: "delete" }
    }, this._dialog);
    if (details.reason !== "done")
      return;
    details.loading("Deleting domain application...");
    const err = await oauth_applications_exports.destroy({ id: item.id }).then(orThrow).catch((_) => _);
    details.close();
    if (err)
      return notifyError(`Error removing domain application. Error: ${describeError(err)}`);
    notifySuccess("Successfully removed domain application.");
    this._application_change = { id: item.id, removed: true };
    this._changed.set((/* @__PURE__ */ new Date()).valueOf());
  }
  /**
   * Open the modal to create a new system
   */
  async editAuthSource(item) {
    const ref = this._dialog.open(AuthSourceModalComponent, {
      data: {
        auth_source: item,
        domain: this.active_item
      }
    });
    const details = await waitForDialog(ref, "done");
    if (details?.reason !== "done")
      return;
    this._auth_source_change = savedChange(details.metadata?.source);
    this._changed.set((/* @__PURE__ */ new Date()).valueOf());
  }
  /**
   * Remove application from domain
   * @param item Application to delete
   */
  async deleteAuthSource(item) {
    const details = await openConfirmModal({
      title: `Delete auth source`,
      content: `<p>Are you sure you want delete this auth source?</p><p>Deleting this will remove this auth source <strong>immediately</strong></p>`,
      icon: { type: "icon", content: "delete" }
    }, this._dialog);
    if (details.reason !== "done")
      return;
    details?.loading("Deleting domain auth source...");
    const api = {
      saml: saml_authentications_exports,
      oauth: oauth_authentications_exports,
      ldap: ldap_authentications_exports
    }[authSourceType(item)];
    const err = await api.destroy({ id: item.id }).then(orThrow).then(() => null).catch((_) => _);
    details.close();
    if (err)
      return notifyError(`Error removing domain auth source. Error: ${describeError(err)}`);
    notifySuccess("Successfully removed domain auth source.");
    this._auth_source_change = { id: item.id, removed: true };
    this._changed.set((/* @__PURE__ */ new Date()).valueOf());
  }
  static \u0275fac = function DomainStateService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DomainStateService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineService({ token: _DomainStateService, factory: _DomainStateService.\u0275fac });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DomainStateService, [{
    type: Service
  }], null, null);
})();
function savedChange(item) {
  return item?.id ? { id: item.id, updated_at: item.updated_at } : null;
}

export {
  DomainStateService
};
//# debugId=7aba7fbc-863c-5076-a7e8-cb8799041548
//# sourceMappingURL=chunk-NYQQ4IVU.js.map
