import {
  RelativeTimeComponent
} from "./chunk-54TCXXWL.js";
import "./chunk-WIPCOUVN.js";
import "./chunk-S2SB26WJ.js";
import {
  SettingsFieldComponent
} from "./chunk-OQTL7VNL.js";
import "./chunk-QCXUCRNS.js";
import {
  SimpleTableComponent
} from "./chunk-3DVJVAYC.js";
import "./chunk-YEE5WZYT.js";
import {
  AdminDomainSelectComponent
} from "./chunk-OYRQAGIW.js";
import "./chunk-KGXKPED3.js";
import "./chunk-TPDHL3PI.js";
import {
  AdminDataService
} from "./chunk-T4UC4IGR.js";
import {
  onSaveHotkey,
  reportInvalidForm
} from "./chunk-4CCR6YDL.js";
import {
  FullscreenModalShellComponent
} from "./chunk-6I4MOTJB.js";
import "./chunk-MJKMSE2U.js";
import "./chunk-LNZW7QPO.js";
import {
  confirmAndRun
} from "./chunk-5MHTSNXM.js";
import {
  SpinnerComponent
} from "./chunk-TLCQIXCX.js";
import {
  copyText
} from "./chunk-EBMIEMLI.js";
import {
  ProgressBarComponent
} from "./chunk-4CE4BPPS.js";
import {
  tenancyEnforced
} from "./chunk-7IWEKDQ7.js";
import {
  describeError,
  readError
} from "./chunk-2ULLNPDE.js";
import "./chunk-3LEOF4YV.js";
import {
  notifyError,
  notifySuccess
} from "./chunk-XCGD35EN.js";
import "./chunk-CCRTAEU6.js";
import "./chunk-WXEPIGRB.js";
import "./chunk-ZQCGAG5H.js";
import "./chunk-KKZJTZNE.js";
import {
  asDomain,
  authority,
  isMock,
  validCredential
} from "./chunk-GHADS22E.js";
import {
  waitForDialog
} from "./chunk-OTF7M54K.js";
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
  maxLength,
  pattern,
  required,
  submit
} from "./chunk-L2Q22MKN.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  RequiredValidator,
  ɵNgNoValidate
} from "./chunk-ZLNYX3MW.js";
import "./chunk-4DP4D7UR.js";
import {
  DIALOG_DATA,
  Dialog
} from "./chunk-SPYPJVZM.js";
import {
  TranslatePipe
} from "./chunk-LOVYFBPX.js";
import {
  i18n
} from "./chunk-NH77SELP.js";
import {
  device_proxies_exports,
  domains_exports
} from "./chunk-6SNQLZ3Q.js";
import {
  mockFetch,
  orThrow,
  orThrowPage
} from "./chunk-AWXRCAV3.js";
import "./chunk-RLM3T7XG.js";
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
  EventEmitter,
  Output,
  Service,
  ViewChild,
  computed,
  effect,
  inject,
  linkedSignal,
  resource,
  setClassMetadata,
  signal,
  untracked,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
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
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction7,
  ɵɵqueryAdvance,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuerySignal
} from "./chunk-SS35FG4L.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// src/app/admin/device-proxies/device-proxy.utilities.ts
var AUTH_TYPES = [
  { id: "none", name: "ADMIN.DEVICE_PROXIES_AUTH_NONE", secrets: [] },
  {
    id: "basic",
    name: "ADMIN.DEVICE_PROXIES_AUTH_BASIC",
    secrets: ["username", "password"]
  },
  {
    id: "digest",
    name: "ADMIN.DEVICE_PROXIES_AUTH_DIGEST",
    secrets: ["username", "password"]
  },
  {
    id: "bearer",
    name: "ADMIN.DEVICE_PROXIES_AUTH_BEARER",
    secrets: ["token"]
  },
  {
    id: "header",
    name: "ADMIN.DEVICE_PROXIES_AUTH_HEADER",
    secrets: ["header", "value"]
  },
  {
    id: "query_param",
    name: "ADMIN.DEVICE_PROXIES_AUTH_QUERY_PARAM",
    secrets: ["param", "value"]
  }
];
function requiredSecrets(auth_type) {
  return AUTH_TYPES.find(({ id }) => id === auth_type)?.secrets ?? [];
}
var PLAIN_SECRET_KEYS = /* @__PURE__ */ new Set(["header", "param", "username"]);
function isHiddenSecret(key) {
  return !PLAIN_SECRET_KEYS.has(key.trim());
}
var SLUG_MAX_LENGTH = 64;
var SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
function slugFromName(name) {
  return name.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, SLUG_MAX_LENGTH).replace(/-+$/, "");
}
function secretsProblems(rows, auth_type, has_script) {
  const problems = [];
  const keys = rows.map(({ key }) => key.trim());
  if (keys.some((key) => !key)) {
    problems.push({ key: "ADMIN.DEVICE_PROXIES_SECRET_KEY_EMPTY" });
  }
  const repeated = keys.filter(
    (key, index) => key && keys.indexOf(key) !== index
  );
  if (repeated.length) {
    problems.push({
      key: "ADMIN.DEVICE_PROXIES_SECRET_KEY_REPEATED",
      params: { keys: [...new Set(repeated)].join(", ") }
    });
  }
  if (!has_script) {
    const missing = requiredSecrets(auth_type).filter(
      (needed) => !rows.some(
        ({ key, value }) => key.trim() === needed && value !== ""
      )
    );
    if (missing.length) {
      problems.push({
        key: "ADMIN.DEVICE_PROXIES_SECRET_REQUIRED",
        params: { keys: missing.join(", ") }
      });
    }
  }
  return problems;
}
function secretsObject(rows) {
  const secrets = {};
  for (const { key, value } of rows) {
    if (key.trim()) secrets[key.trim()] = value;
  }
  return secrets;
}
function secretRows(auth_type, keys = []) {
  const ordered = [.../* @__PURE__ */ new Set([...requiredSecrets(auth_type), ...keys])];
  return ordered.map((key) => ({ key, value: "" }));
}
function encodeSegment(segment) {
  return segment.split(/(%[0-9a-f]{2})/i).map((part, index) => index % 2 ? part : encodeURIComponent(part)).join("");
}
function proxyPath(route, slug, scheme, host, path = "", query = "") {
  const segments = path.split("/").filter((segment, index) => segment || index > 0).map(encodeSegment).join("/");
  const search = query.replace(/^\?/, "");
  return `/api/engine/v2/proxy/${route}/${encodeURIComponent(slug)}/${encodeURIComponent(scheme)}/${encodeURIComponent(host).replace(/%3A/gi, ":")}` + (segments ? `/${segments}` : "") + (search ? `?${search}` : "");
}
function proxyPathTemplate(route, slug) {
  return `/api/engine/v2/proxy/${route}/${encodeURIComponent(slug)}/https/<host>/<path>`;
}
var SCRIPT_TEMPLATE = `// Runs in Chrome (browserless) before a request through this proxy, when
// there is no cached output (see ttl).
// context.secrets: the secrets of this proxy
// context.request: { method, scheme, host, path, query } of the request
export default async ({ context }) => {
    const { secrets, request } = context;

    return {
        // seconds to reuse this output for every request through the proxy,
        // 0 when the output depends on the request
        ttl: 0,
        // added to the secrets, i.e. a token for bearer auth
        secrets: {},
        // replaces parts of the request to the device
        request: {
            // url: 'https://' + request.host + request.path,
            // method: 'GET',
            // headers: {},
        },
    };
};
`;
var REGEX_AFTER = /* @__PURE__ */ new Set([..."(,=:[!&|?{};+-*%<>~^"]);
var REGEX_AFTER_WORDS = /* @__PURE__ */ new Set([
  "return",
  "typeof",
  "case",
  "do",
  "else",
  "in",
  "of",
  "new",
  "delete",
  "void",
  "throw",
  "await",
  "yield"
]);
function blankLiterals(code) {
  const out = code.split("");
  const templates = [];
  let depth = 0;
  let index = 0;
  const blank = (from, to) => {
    for (let i = from; i < to && i < out.length; i++) {
      if (out[i] !== "\n") out[i] = " ";
    }
  };
  const previousToken = (before) => {
    let i = before - 1;
    while (i >= 0 && /\s/.test(out[i])) i--;
    if (i < 0) return "";
    if (!/[\w$]/.test(out[i])) return out[i];
    let start = i;
    while (start > 0 && /[\w$]/.test(out[start - 1])) start--;
    return out.slice(start, i + 1).join("");
  };
  const templateText = () => {
    const start = index;
    while (index < code.length) {
      const char = code[index];
      if (char === "\\") {
        index += 2;
        continue;
      }
      if (char === "`") {
        blank(start, index);
        index++;
        return;
      }
      if (char === "$" && code[index + 1] === "{") {
        blank(start, index);
        templates.push(depth);
        depth++;
        index += 2;
        return;
      }
      index++;
    }
    blank(start, index);
  };
  while (index < code.length) {
    const char = code[index];
    const next = code[index + 1];
    if (char === "/" && next === "/") {
      const end = code.indexOf("\n", index);
      const stop = end < 0 ? code.length : end;
      blank(index, stop);
      index = stop;
    } else if (char === "/" && next === "*") {
      const end = code.indexOf("*/", index + 2);
      const stop = end < 0 ? code.length : end + 2;
      blank(index, stop);
      index = stop;
    } else if (char === '"' || char === "'") {
      let i = index + 1;
      while (i < code.length && code[i] !== char && code[i] !== "\n") {
        i += code[i] === "\\" ? 2 : 1;
      }
      blank(index + 1, i);
      index = i + 1;
    } else if (char === "`") {
      index++;
      templateText();
    } else if (char === "{") {
      depth++;
      index++;
    } else if (char === "}") {
      depth--;
      index++;
      if (templates.length && templates[templates.length - 1] === depth) {
        templates.pop();
        templateText();
      }
    } else if (char === "/") {
      const token = previousToken(index);
      const regex = token === "" || REGEX_AFTER.has(token) || REGEX_AFTER_WORDS.has(token);
      if (!regex) {
        index++;
        continue;
      }
      let i = index + 1;
      let in_class = false;
      while (i < code.length && code[i] !== "\n") {
        if (code[i] === "\\") {
          i += 2;
          continue;
        }
        if (code[i] === "[") in_class = true;
        else if (code[i] === "]") in_class = false;
        else if (code[i] === "/" && !in_class) break;
        i++;
      }
      blank(index + 1, i);
      index = i + 1;
    } else {
      index++;
    }
  }
  return out.join("");
}
var AsyncFunction = Object.getPrototypeOf(async () => void 0).constructor;
function syntaxError(code, blanked) {
  const body = code.split("");
  const replace = (from, length, text = "") => {
    for (let i = 0; i < length; i++) {
      if (body[from + i] !== "\n") body[from + i] = text[i] ?? " ";
    }
  };
  for (const match of blanked.matchAll(/\bexport\s+default\b/g)) {
    replace(match.index, match[0].length, "return");
  }
  for (const match of blanked.matchAll(EXPORT_CLAUSE)) {
    replace(match.index, match[0].length);
  }
  for (const match of blanked.matchAll(/\bexport\b(?!\s+default\b)/g)) {
    replace(match.index, match[0].length);
  }
  for (const match of blanked.matchAll(IMPORT_STATEMENT)) {
    replace(match.index, match[0].length);
  }
  for (const match of blanked.matchAll(
    /(?<!(?:^|[^.])\.\s*)(?<!\$)\bimport\s*\.\s*meta\b/g
  )) {
    replace(match.index, match[0].length, "({})");
  }
  try {
    new AsyncFunction(body.join(""));
    return null;
  } catch (error) {
    if (error instanceof SyntaxError) return error.message;
    return void 0;
  }
}
var IMPORT_STATEMENT = /(?:^|(?<=[;\n]))[ \t]*import\b(?!\s*[(.])[^;'"`]*?(['"])[ ]*\1;?/gm;
var EXPORT_CLAUSE = /\bexport\s*(?:\{([^}]*)\}|\*(?:\s*as\s+[\w$]+)?)(?:\s*from\s*(['"])[ ]*\2)?/g;
function scriptExports(blanked) {
  let defaults = [...blanked.matchAll(/\bexport\s+default\b/g)].length;
  let named = /\bexport\s+(?!default\b)[\w$]/.test(blanked);
  for (const match of blanked.matchAll(EXPORT_CLAUSE)) {
    const items = (match[1] ?? "*").split(",").map((item) => item.trim());
    for (const item of items.filter(Boolean)) {
      if (/(?:^|\bas\s+)default$/.test(item)) defaults++;
      else named = true;
    }
  }
  return { defaults, named };
}
var REQUEST_FIELDS = /\brequest\s*(?:\.\s*|\[\s*['"`])(host|path|query|scheme|method)\b/;
var REQUEST_DESTRUCTURE = /\{([^{}]*)\}\s*=\s*(?:context\s*\.\s*)?request\b/;
function checkProxyScript(code, secret_keys = []) {
  if (!code.trim()) return [];
  const issues = [];
  const blanked = blankLiterals(code);
  const syntax = syntaxError(code, blanked);
  if (syntax) {
    issues.push({
      level: "error",
      key: "ADMIN.DEVICE_PROXIES_SCRIPT_SYNTAX",
      params: { error: syntax }
    });
  }
  const { defaults, named } = scriptExports(blanked);
  if (defaults === 0) {
    issues.push({
      level: "error",
      key: "ADMIN.DEVICE_PROXIES_SCRIPT_NO_DEFAULT"
    });
  } else if (defaults > 1) {
    issues.push({
      level: "error",
      key: "ADMIN.DEVICE_PROXIES_SCRIPT_MANY_DEFAULTS"
    });
  }
  if (named) {
    issues.push({
      level: "warning",
      key: "ADMIN.DEVICE_PROXIES_SCRIPT_NAMED_EXPORT"
    });
  }
  if (/(?<![.\w$])require\s*\(/.test(blanked)) {
    issues.push({
      level: "error",
      key: "ADMIN.DEVICE_PROXIES_SCRIPT_REQUIRE"
    });
  }
  const bare = /* @__PURE__ */ new Set();
  for (const match of blanked.matchAll(IMPORT_STATEMENT)) {
    const open = match.index + match[0].indexOf(match[1]);
    const specifier = code.slice(open + 1, code.indexOf(match[1], open + 1)).trim();
    if (!/^(https?:)?\/\//.test(specifier)) bare.add(specifier);
  }
  if (bare.size) {
    issues.push({
      level: "error",
      key: "ADMIN.DEVICE_PROXIES_SCRIPT_IMPORT",
      params: { modules: [...bare].join(", ") }
    });
  }
  const returns = /\breturn\b/.test(blanked) || /=>\s*\(\s*\{/.test(blanked);
  if (!returns) {
    issues.push({
      level: "warning",
      key: "ADMIN.DEVICE_PROXIES_SCRIPT_NO_RETURN"
    });
  }
  const ttl = [...blanked.matchAll(/\bttl\s*:\s*(\d+(?:\.\d+)?)/g)].some(
    (match) => Number(match[1]) > 0
  );
  if (ttl && (REQUEST_FIELDS.test(blanked) || REQUEST_DESTRUCTURE.test(blanked))) {
    issues.push({
      level: "warning",
      key: "ADMIN.DEVICE_PROXIES_SCRIPT_TTL_REQUEST"
    });
  }
  const unset = secretsRead(code, blanked).filter(
    (key) => !secret_keys.includes(key)
  );
  if (unset.length) {
    issues.push({
      level: "info",
      key: "ADMIN.DEVICE_PROXIES_SCRIPT_SECRETS_UNSET",
      params: { keys: unset.join(", ") }
    });
  }
  return issues;
}
var OBJECT_METHODS = /* @__PURE__ */ new Set([
  "hasOwnProperty",
  "toString",
  "valueOf",
  "propertyIsEnumerable"
]);
function secretsRead(code, blanked = blankLiterals(code)) {
  const keys = [];
  const add = (key) => {
    if (key && !OBJECT_METHODS.has(key) && !keys.includes(key)) {
      keys.push(key);
    }
  };
  for (const match of blanked.matchAll(
    /(?<![\w$])secrets\s*(?:\?\.|\.)\s*([A-Za-z_$][\w$]*)/g
  )) {
    add(match[1]);
  }
  for (const match of blanked.matchAll(
    /(?<![\w$])secrets\s*(?:\?\.)?\[\s*(['"])/g
  )) {
    const start = match.index + match[0].length;
    const end = code.indexOf(match[1], start);
    if (end > start) add(code.slice(start, end));
  }
  for (const match of blanked.matchAll(
    /\{([^{}]*)\}\s*=\s*(?:context\s*\.\s*)?secrets\b/g
  )) {
    for (const part of match[1].split(",")) {
      const name = part.trim().split(/\s*[:=]\s*/)[0];
      if (/^[A-Za-z_$][\w$]*$/.test(name)) add(name);
    }
  }
  return keys;
}

// src/app/admin/device-proxies/device-proxy-modal.component.ts
var _c0 = (a0) => ({ domain: a0 });
var _c1 = () => [];
var _c2 = () => ({ standalone: true });
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.key;
function DeviceProxyModalComponent_For_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 15);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const type_r1 = ctx.$implicit;
    \u0275\u0275property("value", type_r1.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, type_r1.name), " ");
  }
}
function DeviceProxyModalComponent_Conditional_57_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 27);
    \u0275\u0275listener("click", function DeviceProxyModalComponent_Conditional_57_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.replace_secrets() ? ctx_r2.keepSecrets() : ctx_r2.startReplacingSecrets());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, ctx_r2.replace_secrets() ? "ADMIN.DEVICE_PROXIES_SECRETS_KEEP" : "ADMIN.DEVICE_PROXIES_SECRETS_REPLACE"), " ");
  }
}
function DeviceProxyModalComponent_Conditional_58_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 23)(1, "input", 32);
    \u0275\u0275listener("change", function DeviceProxyModalComponent_Conditional_58_Template_input_change_1_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.show_values.set(!ctx_r2.show_values()));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r2.show_values());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "ADMIN.DEVICE_PROXIES_SHOW_VALUES"), " ");
  }
}
function DeviceProxyModalComponent_Conditional_59_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const key_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(key_r5);
  }
}
function DeviceProxyModalComponent_Conditional_59_ForEmpty_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 35);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "ADMIN.DEVICE_PROXIES_SECRETS_NONE"));
  }
}
function DeviceProxyModalComponent_Conditional_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 28);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 33);
    \u0275\u0275repeaterCreate(4, DeviceProxyModalComponent_Conditional_59_For_5_Template, 2, 1, "span", 34, \u0275\u0275repeaterTrackByIdentity, false, DeviceProxyModalComponent_Conditional_59_ForEmpty_6_Template, 3, 3, "span", 35);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "ADMIN.DEVICE_PROXIES_SECRETS_KEPT"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r2.existing_keys);
  }
}
function DeviceProxyModalComponent_Conditional_60_For_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 36)(1, "app-form-field", 38)(2, "input", 39);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275listener("ngModelChange", function DeviceProxyModalComponent_Conditional_60_For_4_Template_input_ngModelChange_2_listener($event) {
      const $index_r8 = \u0275\u0275restoreView(_r7).$index;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setSecret($index_r8, "key", $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "app-form-field", 40)(6, "input", 41);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275listener("ngModelChange", function DeviceProxyModalComponent_Conditional_60_For_4_Template_input_ngModelChange_6_listener($event) {
      const $index_r8 = \u0275\u0275restoreView(_r7).$index;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setSecret($index_r8, "value", $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 42);
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275listener("click", function DeviceProxyModalComponent_Conditional_60_For_4_Template_button_click_9_listener() {
      const $index_r8 = \u0275\u0275restoreView(_r7).$index;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.removeSecret($index_r8));
    });
    \u0275\u0275elementStart(11, "icon");
    \u0275\u0275text(12, "delete");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const row_r9 = ctx.$implicit;
    const $index_r8 = ctx.$index;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(3, 10, "ADMIN.DEVICE_PROXIES_SECRET_KEY"))("ngModel", row_r9.key)("ngModelOptions", \u0275\u0275pureFunction0(20, _c2));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(4, 12, "ADMIN.DEVICE_PROXIES_SECRET_KEY") + " " + ($index_r8 + 1));
    \u0275\u0275control();
    \u0275\u0275advance(4);
    \u0275\u0275property("type", ctx_r2.show_values() || !ctx_r2.isHiddenSecret(row_r9.key) ? "text" : "password")("placeholder", \u0275\u0275pipeBind1(7, 14, "ADMIN.DEVICE_PROXIES_SECRET_VALUE"))("ngModel", row_r9.value)("ngModelOptions", \u0275\u0275pureFunction0(21, _c2));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(8, 16, "ADMIN.DEVICE_PROXIES_SECRET_VALUE") + ": " + (row_r9.key || $index_r8 + 1));
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(10, 18, "ADMIN.DEVICE_PROXIES_SECRET_REMOVE") + ": " + (row_r9.key || $index_r8 + 1));
  }
}
function DeviceProxyModalComponent_Conditional_60_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 28);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(3, DeviceProxyModalComponent_Conditional_60_For_4_Template, 13, 22, "div", 36, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementStart(5, "button", 37);
    \u0275\u0275listener("click", function DeviceProxyModalComponent_Conditional_60_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.addSecret());
    });
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, ctx_r2.editing ? "ADMIN.DEVICE_PROXIES_SECRETS_REPLACING" : "ADMIN.DEVICE_PROXIES_SECRETS_HINT"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.secret_rows());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 4, "ADMIN.DEVICE_PROXIES_SECRET_ADD"), " ");
  }
}
function DeviceProxyModalComponent_For_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 24);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const problem_r10 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, problem_r10.key, problem_r10.params), " ");
  }
}
function DeviceProxyModalComponent_Conditional_75_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 36)(1, "icon", 44);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const issue_r11 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("text-(--error-text)", issue_r11.level === "error");
    \u0275\u0275advance();
    \u0275\u0275classProp("text-warning", issue_r11.level === "warning");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.issue_icons[issue_r11.level]);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(5, 6, issue_r11.key, issue_r11.params));
  }
}
function DeviceProxyModalComponent_Conditional_75_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 30);
    \u0275\u0275repeaterCreate(1, DeviceProxyModalComponent_Conditional_75_For_2_Template, 6, 9, "li", 43, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.script_issues());
  }
}
function DeviceProxyModalComponent_Conditional_76_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 31)(1, "icon", 45);
    \u0275\u0275text(2, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 1, "ADMIN.DEVICE_PROXIES_SCRIPT_OK"), " ");
  }
}
var ISSUE_ICONS = { error: "error", warning: "warning", info: "info" };
var DeviceProxyModalComponent = class _DeviceProxyModalComponent {
  _data = inject(DIALOG_DATA);
  event = new EventEmitter();
  domain = this._data.domain;
  editing = !!this._data.proxy?.id;
  existing_keys = this._data.proxy?.secret_keys ?? [];
  auth_types = AUTH_TYPES;
  issue_icons = ISSUE_ICONS;
  isHiddenSecret = isHiddenSecret;
  loading = signal(
    "",
    ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Whether the user typed a slug, so the name no longer sets it */
  slug_edited = signal(
    this.editing,
    ...ngDevMode ? [{ debugName: "slug_edited" }] : (
      /* istanbul ignore next */
      []
    )
  );
  show_values = signal(
    false,
    ...ngDevMode ? [{ debugName: "show_values" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Whether a save was tried, so the problems with the secrets show */
  attempted = signal(
    false,
    ...ngDevMode ? [{ debugName: "attempted" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** A new proxy sends its secrets. An edit keeps them until replaced */
  replace_secrets = signal(
    !this.editing,
    ...ngDevMode ? [{ debugName: "replace_secrets" }] : (
      /* istanbul ignore next */
      []
    )
  );
  secret_rows = signal(
    secretRows(this._data.proxy?.auth_type ?? "none"),
    ...ngDevMode ? [{ debugName: "secret_rows" }] : (
      /* istanbul ignore next */
      []
    )
  );
  formModel = signal(
    {
      name: this._data.proxy?.name ?? "",
      slug: this._data.proxy?.slug ?? "",
      description: this._data.proxy?.description ?? "",
      auth_type: this._data.proxy?.auth_type ?? "none",
      verify_tls: this._data.proxy?.verify_tls ?? true,
      script: this._data.proxy?.script ?? ""
    },
    ...ngDevMode ? [{ debugName: "formModel" }] : (
      /* istanbul ignore next */
      []
    )
  );
  form = form(this.formModel, (path) => {
    required(path.name);
    required(path.slug);
    maxLength(path.slug, SLUG_MAX_LENGTH);
    pattern(path.slug, SLUG_PATTERN);
  });
  validation = signal(
    "",
    ...ngDevMode ? [{ debugName: "validation" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** The device route of this proxy, as an example for the slug */
  example_path = computed(
    () => proxyPathTemplate("device", this.formModel().slug || "slug"),
    ...ngDevMode ? [{ debugName: "example_path" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** The secret keys the proxy has after a save */
  secret_keys = computed(
    () => this.replace_secrets() ? this.secret_rows().map(({ key }) => key.trim()).filter(Boolean) : this.existing_keys,
    ...ngDevMode ? [{ debugName: "secret_keys" }] : (
      /* istanbul ignore next */
      []
    )
  );
  has_script = computed(
    () => !!this.formModel().script.trim(),
    ...ngDevMode ? [{ debugName: "has_script" }] : (
      /* istanbul ignore next */
      []
    )
  );
  script_issues = computed(
    () => checkProxyScript(this.formModel().script, this.secret_keys()),
    ...ngDevMode ? [{ debugName: "script_issues" }] : (
      /* istanbul ignore next */
      []
    )
  );
  secret_problems = computed(
    () => {
      const has_script = this.has_script();
      const { auth_type } = this.formModel();
      if (this.replace_secrets()) {
        return secretsProblems(this.secret_rows(), auth_type, has_script);
      }
      const missing = has_script ? [] : requiredSecrets(auth_type).filter((key) => !this.existing_keys.includes(key));
      return missing.length ? [
        {
          key: "ADMIN.DEVICE_PROXIES_SECRET_REQUIRED",
          params: { keys: missing.join(", ") }
        }
      ] : [];
    },
    ...ngDevMode ? [{ debugName: "secret_problems" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _name = computed(
    () => this.formModel().name,
    ...ngDevMode ? [{ debugName: "_name" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _auth_type = computed(
    () => this.formModel().auth_type,
    ...ngDevMode ? [{ debugName: "_auth_type" }] : (
      /* istanbul ignore next */
      []
    )
  );
  constructor() {
    onSaveHotkey(() => {
      if (!this.loading())
        this.save();
    });
    effect(() => {
      const slug = slugFromName(this._name());
      if (untracked(this.slug_edited))
        return;
      if (untracked(this.formModel).slug === slug)
        return;
      this.formModel.update((model) => __spreadProps(__spreadValues({}, model), { slug }));
    });
    effect(() => {
      const auth_type = this._auth_type();
      if (!untracked(this.replace_secrets))
        return;
      const rows = untracked(this.secret_rows);
      const missing = requiredSecrets(auth_type).filter((key) => !rows.some((row) => row.key.trim() === key));
      if (!missing.length)
        return;
      this.secret_rows.set([
        ...missing.map((key) => ({ key, value: "" })),
        ...rows
      ]);
    });
  }
  setSecret(index, field, value) {
    this.secret_rows.update((rows) => rows.map((row, i) => i === index ? __spreadProps(__spreadValues({}, row), { [field]: value }) : row));
  }
  addSecret() {
    this.secret_rows.update((rows) => [...rows, { key: "", value: "" }]);
  }
  removeSecret(index) {
    this.secret_rows.update((rows) => rows.filter((_, i) => i !== index));
  }
  /** Start a new set of secrets, with the stored keys and empty values */
  startReplacingSecrets() {
    this.secret_rows.set(secretRows(this.formModel().auth_type, this.existing_keys));
    this.replace_secrets.set(true);
  }
  /** Keep the stored secrets, and drop the values typed */
  keepSecrets() {
    this.replace_secrets.set(false);
    this.secret_rows.set([]);
  }
  useTemplate() {
    this.formModel.update((model) => __spreadProps(__spreadValues({}, model), {
      script: SCRIPT_TEMPLATE
    }));
  }
  clearScript() {
    this.formModel.update((model) => __spreadProps(__spreadValues({}, model), { script: "" }));
  }
  async save() {
    this.attempted.set(true);
    const script_changed = this.formModel().script !== (this._data.proxy?.script ?? "");
    const blocked = this.secret_problems().length > 0 || script_changed && this.script_issues().some(({ level }) => level === "error");
    await submit(this.form, async () => {
      if (blocked)
        return;
      this.event.emit({ reason: "done", metadata: this.body() });
    });
    if (this.form().invalid())
      return this.validation.set(reportInvalidForm(this.form));
    if (blocked)
      this.validation.set(i18n("ADMIN.DEVICE_PROXIES_FIX_ERRORS"));
  }
  /** The request body of the save */
  body() {
    const model = this.formModel();
    const script = model.script.trim() ? model.script : "";
    return __spreadValues(__spreadValues({
      name: model.name.trim(),
      slug: model.slug.trim(),
      description: model.description,
      auth_type: model.auth_type,
      verify_tls: model.verify_tls
    }, script || this.editing ? { script } : {}), this.replace_secrets() ? { secrets: secretsObject(this.secret_rows()) } : {});
  }
  static \u0275fac = function DeviceProxyModalComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DeviceProxyModalComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DeviceProxyModalComponent, selectors: [["device-proxy-modal"]], outputs: { event: "event" }, decls: 77, vars: 63, consts: [[3, "validationChange", "save", "validation", "heading", "loading"], [1, "w-full", 3, "submit"], [1, "mb-4", "px-1", "text-sm", "opacity-70"], [1, "flex", "flex-col"], ["for", "proxy-name"], ["aria-hidden", "true"], ["id", "proxy-name", "autocomplete", "off", 3, "placeholder", "formField"], ["error", ""], ["for", "proxy-slug"], ["id", "proxy-slug", "autocomplete", "off", "spellcheck", "false", "placeholder", "rhombus-cam", "aria-describedby", "proxy-slug-hint", 1, "mono", 3, "input", "formField"], ["id", "proxy-slug-hint", 1, "-mt-2", "mb-4", "px-1", "text-xs", "break-all", "opacity-70"], ["for", "proxy-description"], ["id", "proxy-description", 3, "placeholder", "formField"], ["for", "proxy-auth", "id", "proxy-auth-label"], ["id", "proxy-auth", "aria-labelledby", "proxy-auth-label", 3, "formField"], [3, "value"], [1, "mb-4", "flex", "items-center", "gap-2", "px-1"], ["type", "checkbox", "role", "switch", 3, "formField"], ["aria-labelledby", "proxy-secrets-heading", 1, "border-base-300", "mb-4", "rounded-sm", "border", "p-3"], [1, "mb-2", "flex", "flex-wrap", "items-center", "justify-between", "gap-2"], ["id", "proxy-secrets-heading", 1, "font-medium"], [1, "flex", "items-center", "gap-2"], ["btn", "", "ripple", "", "type", "button", 1, "inverse", "shrink-0", "whitespace-nowrap"], [1, "flex", "items-center", "gap-2", "text-sm"], ["role", "alert", 1, "mb-2", "text-sm", "text-(--error-text)"], ["aria-labelledby", "proxy-script-heading", 1, "border-base-300", "rounded-sm", "border", "p-3"], ["id", "proxy-script-heading", 1, "font-medium"], ["btn", "", "ripple", "", "type", "button", 1, "inverse", "shrink-0", "whitespace-nowrap", 3, "click"], [1, "mb-2", "text-sm", "opacity-70"], ["lang", "javascript", "aria-labelledby", "proxy-script-heading", 3, "readonly", "formField"], ["aria-live", "polite", "data-testid", "script-issues", 1, "mt-2", "space-y-1", "text-sm"], [1, "mt-2", "flex", "items-center", "gap-2", "text-sm"], ["type", "checkbox", 3, "change", "checked"], [1, "mb-2", "flex", "flex-wrap", "gap-1"], ["tag", "", 1, "mono"], [1, "text-sm", "opacity-60"], [1, "flex", "items-start", "gap-2"], ["btn", "", "ripple", "", "type", "button", 1, "inverse", "mb-2", 3, "click"], [1, "w-2/5", "min-w-0", "flex-none"], ["autocomplete", "off", "spellcheck", "false", 1, "mono", 3, "ngModelChange", "placeholder", "ngModel", "ngModelOptions"], [1, "min-w-0", "flex-1"], ["autocomplete", "new-password", "spellcheck", "false", 3, "ngModelChange", "type", "placeholder", "ngModel", "ngModelOptions"], ["icon", "", "ripple", "", "type", "button", 1, "mt-1", "shrink-0", 3, "click"], [1, "flex", "items-start", "gap-2", 3, "text-(--error-text)"], [1, "text-lg"], [1, "text-success", "text-lg"]], template: function DeviceProxyModalComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "fullscreen-modal-shell", 0);
      \u0275\u0275pipe(1, "translate");
      \u0275\u0275twoWayListener("validationChange", function DeviceProxyModalComponent_Template_fullscreen_modal_shell_validationChange_0_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.validation, $event) || (ctx.validation = $event);
        return $event;
      });
      \u0275\u0275listener("save", function DeviceProxyModalComponent_Template_fullscreen_modal_shell_save_0_listener() {
        return ctx.save();
      });
      \u0275\u0275elementStart(2, "form", 1);
      \u0275\u0275listener("submit", function DeviceProxyModalComponent_Template_form_submit_2_listener($event) {
        return $event.preventDefault();
      });
      \u0275\u0275elementStart(3, "p", 2);
      \u0275\u0275text(4);
      \u0275\u0275pipe(5, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "div", 3)(7, "label", 4);
      \u0275\u0275text(8);
      \u0275\u0275pipe(9, "translate");
      \u0275\u0275elementStart(10, "span", 5);
      \u0275\u0275text(11, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(12, "app-form-field")(13, "input", 6);
      \u0275\u0275pipe(14, "translate");
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "div", 7);
      \u0275\u0275text(16);
      \u0275\u0275pipe(17, "translate");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(18, "div", 3)(19, "label", 8);
      \u0275\u0275text(20);
      \u0275\u0275pipe(21, "translate");
      \u0275\u0275elementStart(22, "span", 5);
      \u0275\u0275text(23, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(24, "app-form-field")(25, "input", 9);
      \u0275\u0275controlCreate();
      \u0275\u0275listener("input", function DeviceProxyModalComponent_Template_input_input_25_listener() {
        return ctx.slug_edited.set(true);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "div", 7);
      \u0275\u0275text(27);
      \u0275\u0275pipe(28, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(29, "p", 10);
      \u0275\u0275text(30);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(31, "div", 3)(32, "label", 11);
      \u0275\u0275text(33);
      \u0275\u0275pipe(34, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(35, "app-form-field")(36, "textarea", 12);
      \u0275\u0275pipe(37, "translate");
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(38, "div", 3)(39, "label", 13);
      \u0275\u0275text(40);
      \u0275\u0275pipe(41, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(42, "app-form-field")(43, "app-select", 14);
      \u0275\u0275controlCreate();
      \u0275\u0275repeaterCreate(44, DeviceProxyModalComponent_For_45_Template, 3, 4, "app-option", 15, _forTrack0);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(46, "label", 16)(47, "input", 17);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(48, "span");
      \u0275\u0275text(49);
      \u0275\u0275pipe(50, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(51, "section", 18)(52, "div", 19)(53, "h3", 20);
      \u0275\u0275text(54);
      \u0275\u0275pipe(55, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(56, "div", 21);
      \u0275\u0275conditionalCreate(57, DeviceProxyModalComponent_Conditional_57_Template, 3, 3, "button", 22);
      \u0275\u0275conditionalCreate(58, DeviceProxyModalComponent_Conditional_58_Template, 4, 4, "label", 23);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(59, DeviceProxyModalComponent_Conditional_59_Template, 7, 4)(60, DeviceProxyModalComponent_Conditional_60_Template, 8, 6);
      \u0275\u0275repeaterCreate(61, DeviceProxyModalComponent_For_62_Template, 3, 4, "p", 24, _forTrack1);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(63, "section", 25)(64, "div", 19)(65, "h3", 26);
      \u0275\u0275text(66);
      \u0275\u0275pipe(67, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(68, "button", 27);
      \u0275\u0275listener("click", function DeviceProxyModalComponent_Template_button_click_68_listener() {
        return ctx.has_script() ? ctx.clearScript() : ctx.useTemplate();
      });
      \u0275\u0275text(69);
      \u0275\u0275pipe(70, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(71, "p", 28);
      \u0275\u0275text(72);
      \u0275\u0275pipe(73, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(74, "settings-form-field", 29);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(75, DeviceProxyModalComponent_Conditional_75_Template, 3, 0, "ul", 30)(76, DeviceProxyModalComponent_Conditional_76_Template, 5, 3, "p", 31);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275twoWayProperty("validation", ctx.validation);
      \u0275\u0275property("heading", \u0275\u0275pipeBind1(1, 29, ctx.editing ? "ADMIN.DEVICE_PROXIES_EDIT" : "ADMIN.DEVICE_PROXIES_NEW"))("loading", ctx.loading());
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(5, 31, "ADMIN.DEVICE_PROXIES_DOMAIN_NOTE", \u0275\u0275pureFunction1(60, _c0, ctx.domain.name)), " ");
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 34, "COMMON.FIELD_NAME"));
      \u0275\u0275advance(5);
      \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(14, 36, "COMMON.FIELD_NAME"))("formField", ctx.form.name);
      \u0275\u0275control();
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(17, 38, "COMMON.FIELD_REQUIRED"), " ");
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(21, 40, "ADMIN.DEVICE_PROXIES_FIELD_SLUG"));
      \u0275\u0275advance(5);
      \u0275\u0275property("formField", ctx.form.slug);
      \u0275\u0275control();
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(28, 42, "ADMIN.DEVICE_PROXIES_SLUG_INVALID"), " ");
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", ctx.example_path(), " ");
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(34, 44, "COMMON.FIELD_DESCRIPTION"));
      \u0275\u0275advance(3);
      \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(37, 46, "COMMON.FIELD_DESCRIPTION"))("formField", ctx.form.description);
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(41, 48, "ADMIN.DEVICE_PROXIES_FIELD_AUTH"));
      \u0275\u0275advance(3);
      \u0275\u0275property("formField", ctx.form.auth_type);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.auth_types);
      \u0275\u0275advance(3);
      \u0275\u0275property("formField", ctx.form.verify_tls);
      \u0275\u0275control();
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(50, 50, "ADMIN.DEVICE_PROXIES_FIELD_VERIFY_TLS"));
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(55, 52, "ADMIN.DEVICE_PROXIES_SECRETS"), " ");
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.editing ? 57 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.replace_secrets() ? 58 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(!ctx.replace_secrets() ? 59 : 60);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.attempted() ? ctx.secret_problems() : \u0275\u0275pureFunction0(62, _c1));
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(67, 54, "ADMIN.DEVICE_PROXIES_SCRIPT"), " ");
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(70, 56, ctx.has_script() ? "ADMIN.DEVICE_PROXIES_SCRIPT_REMOVE" : "ADMIN.DEVICE_PROXIES_SCRIPT_TEMPLATE"), " ");
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(73, 58, "ADMIN.DEVICE_PROXIES_SCRIPT_HINT"), " ");
      \u0275\u0275advance(2);
      \u0275\u0275property("readonly", false)("formField", ctx.form.script);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.script_issues().length ? 75 : ctx.has_script() ? 76 : -1);
    }
  }, dependencies: [
    FormsModule,
    \u0275NgNoValidate,
    DefaultValueAccessor,
    NgControlStatus,
    NgControlStatusGroup,
    NgModel,
    NgForm,
    FormField,
    FormFieldComponent,
    FullscreenModalShellComponent,
    IconComponent,
    OptionComponent,
    SelectComponent,
    SettingsFieldComponent,
    TranslatePipe
  ], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DeviceProxyModalComponent, [{
    type: Component,
    args: [{
      selector: "device-proxy-modal",
      template: `
        <fullscreen-modal-shell
            [(validation)]="validation"
            [heading]="
                (editing
                    ? 'ADMIN.DEVICE_PROXIES_EDIT'
                    : 'ADMIN.DEVICE_PROXIES_NEW'
                ) | translate
            "
            [loading]="loading()"
            (save)="save()"
        >
            <form class="w-full" (submit)="$event.preventDefault()">
                <p class="mb-4 px-1 text-sm opacity-70">
                    {{
                        'ADMIN.DEVICE_PROXIES_DOMAIN_NOTE'
                            | translate: { domain: domain.name }
                    }}
                </p>
                <div class="flex flex-col">
                    <label for="proxy-name"
                        >{{ 'COMMON.FIELD_NAME' | translate
                        }}<span aria-hidden="true">*</span></label
                    >
                    <app-form-field>
                        <input
                            id="proxy-name"
                            autocomplete="off"
                            [placeholder]="'COMMON.FIELD_NAME' | translate"
                            [formField]="form.name"
                        />
                        <div error>
                            {{ 'COMMON.FIELD_REQUIRED' | translate }}
                        </div>
                    </app-form-field>
                </div>
                <div class="flex flex-col">
                    <label for="proxy-slug"
                        >{{ 'ADMIN.DEVICE_PROXIES_FIELD_SLUG' | translate
                        }}<span aria-hidden="true">*</span></label
                    >
                    <app-form-field>
                        <input
                            id="proxy-slug"
                            class="mono"
                            autocomplete="off"
                            spellcheck="false"
                            placeholder="rhombus-cam"
                            aria-describedby="proxy-slug-hint"
                            [formField]="form.slug"
                            (input)="slug_edited.set(true)"
                        />
                        <div error>
                            {{
                                'ADMIN.DEVICE_PROXIES_SLUG_INVALID' | translate
                            }}
                        </div>
                    </app-form-field>
                    <p
                        id="proxy-slug-hint"
                        class="-mt-2 mb-4 px-1 text-xs break-all opacity-70"
                    >
                        {{ example_path() }}
                    </p>
                </div>
                <div class="flex flex-col">
                    <label for="proxy-description">{{
                        'COMMON.FIELD_DESCRIPTION' | translate
                    }}</label>
                    <app-form-field>
                        <textarea
                            id="proxy-description"
                            [placeholder]="
                                'COMMON.FIELD_DESCRIPTION' | translate
                            "
                            [formField]="form.description"
                        ></textarea>
                    </app-form-field>
                </div>
                <div class="flex flex-col">
                    <label for="proxy-auth" id="proxy-auth-label">{{
                        'ADMIN.DEVICE_PROXIES_FIELD_AUTH' | translate
                    }}</label>
                    <app-form-field>
                        <app-select
                            id="proxy-auth"
                            aria-labelledby="proxy-auth-label"
                            [formField]="form.auth_type"
                        >
                            @for (type of auth_types; track type.id) {
                                <app-option [value]="type.id">
                                    {{ type.name | translate }}
                                </app-option>
                            }
                        </app-select>
                    </app-form-field>
                </div>
                <label class="mb-4 flex items-center gap-2 px-1">
                    <input
                        type="checkbox"
                        role="switch"
                        [formField]="form.verify_tls"
                    />
                    <span>{{
                        'ADMIN.DEVICE_PROXIES_FIELD_VERIFY_TLS' | translate
                    }}</span>
                </label>

                <section
                    class="border-base-300 mb-4 rounded-sm border p-3"
                    aria-labelledby="proxy-secrets-heading"
                >
                    <div
                        class="mb-2 flex flex-wrap items-center justify-between gap-2"
                    >
                        <h3 id="proxy-secrets-heading" class="font-medium">
                            {{ 'ADMIN.DEVICE_PROXIES_SECRETS' | translate }}
                        </h3>
                        <div class="flex items-center gap-2">
                            @if (editing) {
                                <button
                                    btn
                                    ripple
                                    type="button"
                                    class="inverse shrink-0 whitespace-nowrap"
                                    (click)="
                                        replace_secrets()
                                            ? keepSecrets()
                                            : startReplacingSecrets()
                                    "
                                >
                                    {{
                                        (replace_secrets()
                                            ? 'ADMIN.DEVICE_PROXIES_SECRETS_KEEP'
                                            : 'ADMIN.DEVICE_PROXIES_SECRETS_REPLACE'
                                        ) | translate
                                    }}
                                </button>
                            }
                            @if (replace_secrets()) {
                                <label class="flex items-center gap-2 text-sm">
                                    <input
                                        type="checkbox"
                                        [checked]="show_values()"
                                        (change)="
                                            show_values.set(!show_values())
                                        "
                                    />
                                    {{
                                        'ADMIN.DEVICE_PROXIES_SHOW_VALUES'
                                            | translate
                                    }}
                                </label>
                            }
                        </div>
                    </div>
                    @if (!replace_secrets()) {
                        <p class="mb-2 text-sm opacity-70">
                            {{
                                'ADMIN.DEVICE_PROXIES_SECRETS_KEPT' | translate
                            }}
                        </p>
                        <div class="mb-2 flex flex-wrap gap-1">
                            @for (key of existing_keys; track key) {
                                <span tag class="mono">{{ key }}</span>
                            } @empty {
                                <span class="text-sm opacity-60">{{
                                    'ADMIN.DEVICE_PROXIES_SECRETS_NONE'
                                        | translate
                                }}</span>
                            }
                        </div>
                    } @else {
                        <p class="mb-2 text-sm opacity-70">
                            {{
                                (editing
                                    ? 'ADMIN.DEVICE_PROXIES_SECRETS_REPLACING'
                                    : 'ADMIN.DEVICE_PROXIES_SECRETS_HINT'
                                ) | translate
                            }}
                        </p>
                        @for (row of secret_rows(); track $index) {
                            <div class="flex items-start gap-2">
                                <app-form-field class="w-2/5 min-w-0 flex-none">
                                    <input
                                        class="mono"
                                        autocomplete="off"
                                        spellcheck="false"
                                        [attr.aria-label]="
                                            ('ADMIN.DEVICE_PROXIES_SECRET_KEY'
                                                | translate) +
                                            ' ' +
                                            ($index + 1)
                                        "
                                        [placeholder]="
                                            'ADMIN.DEVICE_PROXIES_SECRET_KEY'
                                                | translate
                                        "
                                        [ngModel]="row.key"
                                        (ngModelChange)="
                                            setSecret($index, 'key', $event)
                                        "
                                        [ngModelOptions]="{ standalone: true }"
                                    />
                                </app-form-field>
                                <app-form-field class="min-w-0 flex-1">
                                    <input
                                        autocomplete="new-password"
                                        spellcheck="false"
                                        [type]="
                                            show_values() ||
                                            !isHiddenSecret(row.key)
                                                ? 'text'
                                                : 'password'
                                        "
                                        [attr.aria-label]="
                                            ('ADMIN.DEVICE_PROXIES_SECRET_VALUE'
                                                | translate) +
                                            ': ' +
                                            (row.key || $index + 1)
                                        "
                                        [placeholder]="
                                            'ADMIN.DEVICE_PROXIES_SECRET_VALUE'
                                                | translate
                                        "
                                        [ngModel]="row.value"
                                        (ngModelChange)="
                                            setSecret($index, 'value', $event)
                                        "
                                        [ngModelOptions]="{ standalone: true }"
                                    />
                                </app-form-field>
                                <button
                                    icon
                                    ripple
                                    type="button"
                                    class="mt-1 shrink-0"
                                    [attr.aria-label]="
                                        ('ADMIN.DEVICE_PROXIES_SECRET_REMOVE'
                                            | translate) +
                                        ': ' +
                                        (row.key || $index + 1)
                                    "
                                    (click)="removeSecret($index)"
                                >
                                    <icon>delete</icon>
                                </button>
                            </div>
                        }
                        <button
                            btn
                            ripple
                            type="button"
                            class="inverse mb-2"
                            (click)="addSecret()"
                        >
                            {{ 'ADMIN.DEVICE_PROXIES_SECRET_ADD' | translate }}
                        </button>
                    }
                    @for (
                        problem of attempted() ? secret_problems() : [];
                        track problem.key
                    ) {
                        <p
                            role="alert"
                            class="mb-2 text-sm text-(--error-text)"
                        >
                            {{ problem.key | translate: problem.params }}
                        </p>
                    }
                </section>

                <section
                    class="border-base-300 rounded-sm border p-3"
                    aria-labelledby="proxy-script-heading"
                >
                    <div
                        class="mb-2 flex flex-wrap items-center justify-between gap-2"
                    >
                        <h3 id="proxy-script-heading" class="font-medium">
                            {{ 'ADMIN.DEVICE_PROXIES_SCRIPT' | translate }}
                        </h3>
                        <button
                            btn
                            ripple
                            type="button"
                            class="inverse shrink-0 whitespace-nowrap"
                            (click)="
                                has_script() ? clearScript() : useTemplate()
                            "
                        >
                            {{
                                (has_script()
                                    ? 'ADMIN.DEVICE_PROXIES_SCRIPT_REMOVE'
                                    : 'ADMIN.DEVICE_PROXIES_SCRIPT_TEMPLATE'
                                ) | translate
                            }}
                        </button>
                    </div>
                    <p class="mb-2 text-sm opacity-70">
                        {{ 'ADMIN.DEVICE_PROXIES_SCRIPT_HINT' | translate }}
                    </p>
                    <settings-form-field
                        lang="javascript"
                        aria-labelledby="proxy-script-heading"
                        [readonly]="false"
                        [formField]="form.script"
                    />
                    @if (script_issues().length) {
                        <ul
                            class="mt-2 space-y-1 text-sm"
                            aria-live="polite"
                            data-testid="script-issues"
                        >
                            @for (issue of script_issues(); track $index) {
                                <li
                                    class="flex items-start gap-2"
                                    [class.text-(--error-text)]="
                                        issue.level === 'error'
                                    "
                                >
                                    <icon
                                        class="text-lg"
                                        [class.text-warning]="
                                            issue.level === 'warning'
                                        "
                                        >{{ issue_icons[issue.level] }}</icon
                                    >
                                    <span>{{
                                        issue.key | translate: issue.params
                                    }}</span>
                                </li>
                            }
                        </ul>
                    } @else if (has_script()) {
                        <p class="mt-2 flex items-center gap-2 text-sm">
                            <icon class="text-success text-lg"
                                >check_circle</icon
                            >
                            {{ 'ADMIN.DEVICE_PROXIES_SCRIPT_OK' | translate }}
                        </p>
                    }
                </section>
            </form>
        </fullscreen-modal-shell>
    `,
      imports: [
        FormsModule,
        FormField,
        FormFieldComponent,
        FullscreenModalShellComponent,
        IconComponent,
        OptionComponent,
        SelectComponent,
        SettingsFieldComponent,
        TooltipDirective,
        TranslatePipe
      ]
    }]
  }], () => [], { event: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DeviceProxyModalComponent, { className: "DeviceProxyModalComponent", filePath: "src/app/admin/device-proxies/device-proxy-modal.component.ts", lineNumber: 422 });
})();

// src/app/admin/device-proxies/device-proxy-test-modal.component.ts
var _c02 = () => ({ standalone: true });
function DeviceProxyTestModalComponent_Conditional_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const res_r1 = ctx;
    \u0275\u0275textInterpolate3(" ", res_r1.status || "3xx", " ", res_r1.status_text, " ", res_r1.notice, " ");
  }
}
function DeviceProxyTestModalComponent_Conditional_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27);
    \u0275\u0275element(1, "app-spinner", 30);
    \u0275\u0275elementEnd();
  }
}
function DeviceProxyTestModalComponent_Conditional_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.error(), " ");
  }
}
function DeviceProxyTestModalComponent_Conditional_60_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 33);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const res_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", res_r3.bytes, " B");
  }
}
function DeviceProxyTestModalComponent_Conditional_60_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 34);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const res_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(res_r3.notice);
  }
}
function DeviceProxyTestModalComponent_Conditional_60_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 35);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    const res_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("src", res_r3.image_url)("alt", \u0275\u0275pipeBind1(1, 2, "ADMIN.DEVICE_PROXIES_TEST_IMAGE"));
  }
}
function DeviceProxyTestModalComponent_Conditional_60_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "pre", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const res_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(res_r3.text);
  }
}
function DeviceProxyTestModalComponent_Conditional_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 29)(1, "div", 31)(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 32);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, DeviceProxyTestModalComponent_Conditional_60_Conditional_6_Template, 2, 1, "span", 33);
    \u0275\u0275elementStart(7, "span", 33);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(9, DeviceProxyTestModalComponent_Conditional_60_Conditional_9_Template, 2, 1, "p", 34)(10, DeviceProxyTestModalComponent_Conditional_60_Conditional_10_Template, 2, 4, "img", 35)(11, DeviceProxyTestModalComponent_Conditional_60_Conditional_11_Template, 2, 1, "pre", 36);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const res_r3 = ctx;
    \u0275\u0275advance(2);
    \u0275\u0275attribute("status-pill", res_r3.status >= 200 && res_r3.status < 300 ? "success" : res_r3.status < 400 ? "warning" : "error");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", res_r3.status || "3xx", " ", res_r3.status_text);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(res_r3.content_type || "\u2014");
    \u0275\u0275advance();
    \u0275\u0275conditional(!res_r3.notice ? 6 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", res_r3.duration_ms, " ms");
    \u0275\u0275advance();
    \u0275\u0275conditional(res_r3.notice ? 9 : res_r3.image_url ? 10 : res_r3.text ? 11 : -1);
  }
}
var MAX_TEXT = 4e3;
var MAX_BYTES = 8 * 1024 * 1024;
var PREVIEW_IMAGE = /^image\/(png|jpeg|gif|webp|avif|bmp)\b/i;
function previewType(content_type) {
  return PREVIEW_IMAGE.exec(content_type.trim())?.[0].toLowerCase() ?? null;
}
var TEST_TIMEOUT_MS = 6e4;
var DeviceProxyTestModalComponent = class _DeviceProxyTestModalComponent {
  _data = inject(DIALOG_DATA);
  _abort = null;
  proxy = this._data.proxy;
  route = signal(
    "device",
    ...ngDevMode ? [{ debugName: "route" }] : (
      /* istanbul ignore next */
      []
    )
  );
  scheme = signal(
    "https",
    ...ngDevMode ? [{ debugName: "scheme" }] : (
      /* istanbul ignore next */
      []
    )
  );
  host = signal(
    "",
    ...ngDevMode ? [{ debugName: "host" }] : (
      /* istanbul ignore next */
      []
    )
  );
  path = signal(
    "",
    ...ngDevMode ? [{ debugName: "path" }] : (
      /* istanbul ignore next */
      []
    )
  );
  query = signal(
    "",
    ...ngDevMode ? [{ debugName: "query" }] : (
      /* istanbul ignore next */
      []
    )
  );
  sending = signal(
    false,
    ...ngDevMode ? [{ debugName: "sending" }] : (
      /* istanbul ignore next */
      []
    )
  );
  error = signal(
    "",
    ...ngDevMode ? [{ debugName: "error" }] : (
      /* istanbul ignore next */
      []
    )
  );
  result = signal(
    null,
    ...ngDevMode ? [{ debugName: "result" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** The path of the request, on this domain */
  request_path = computed(
    () => this.host() ? proxyPath(this.route(), this.proxy.slug, this.scheme(), this.host(), this.path(), this.query()) : proxyPathTemplate(this.route(), this.proxy.slug),
    ...ngDevMode ? [{ debugName: "request_path" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** The URL to use elsewhere, such as in a camera feed */
  full_url = computed(
    () => {
      const domain = authority()?.domain;
      const origin = domain ? `https://${domain}` : location.origin;
      return `${origin}${this.request_path()}`;
    },
    ...ngDevMode ? [{ debugName: "full_url" }] : (
      /* istanbul ignore next */
      []
    )
  );
  ngOnDestroy() {
    this._abort?.abort();
    this._releaseImage();
  }
  copyUrl() {
    return copyText(this.full_url(), i18n("ADMIN.DEVICE_PROXIES_URL_COPIED"));
  }
  async send() {
    if (!this.host() || this.sending())
      return;
    this._abort?.abort();
    const abort = new AbortController();
    this._abort = abort;
    const timer = setTimeout(() => abort.abort(), TEST_TIMEOUT_MS);
    this._releaseImage();
    this.result.set(null);
    this.error.set("");
    this.sending.set(true);
    const request_path = this.request_path();
    try {
      const credential = await validCredential();
      const headers = {};
      if (credential?.kind === "bearer") {
        headers["Authorization"] = `Bearer ${credential.token}`;
      } else if (credential?.kind === "api_key") {
        headers["X-API-Key"] = credential.key;
      }
      const started = performance.now();
      const send = isMock() ? mockFetch : fetch;
      const response = await send(request_path, {
        headers,
        signal: abort.signal,
        // A redirect from the device is what the proxy answers
        redirect: "manual"
      });
      this.result.set(await readResult(response, performance.now() - started));
    } catch (error) {
      if (abort.signal.aborted && this._abort !== abort)
        return;
      this.error.set(abort.signal.aborted ? i18n("ADMIN.DEVICE_PROXIES_TEST_TIMEOUT") : i18n("ADMIN.DEVICE_PROXIES_TEST_FAILED", {
        error: error?.message || `${error}`
      }));
    } finally {
      clearTimeout(timer);
      if (this._abort === abort)
        this.sending.set(false);
    }
  }
  _releaseImage() {
    const url = this.result()?.image_url;
    if (url?.startsWith("blob:"))
      URL.revokeObjectURL(url);
  }
  static \u0275fac = function DeviceProxyTestModalComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DeviceProxyTestModalComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DeviceProxyTestModalComponent, selectors: [["device-proxy-test-modal"]], decls: 61, vars: 47, consts: [[3, "heading", "hide_confirm"], [1, "w-full", 3, "submit"], [1, "flex", "flex-wrap", "gap-x-2"], [1, "flex", "w-32", "flex-col"], ["for", "test-route", "id", "test-route-label"], ["id", "test-route", "aria-labelledby", "test-route-label", 3, "ngModelChange", "ngModel", "ngModelOptions"], ["value", "device"], ["value", "image"], [1, "flex", "w-28", "flex-col"], ["for", "test-scheme", "id", "test-scheme-label"], ["id", "test-scheme", "aria-labelledby", "test-scheme-label", 3, "ngModelChange", "ngModel", "ngModelOptions"], ["value", "https"], ["value", "http"], [1, "flex", "min-w-48", "flex-1", "flex-col"], ["for", "test-host"], ["aria-hidden", "true"], ["id", "test-host", "required", "", "autocomplete", "off", "spellcheck", "false", "placeholder", "192.168.1.50:8443", 1, "mono", 3, "ngModelChange", "ngModel", "ngModelOptions"], ["for", "test-path"], ["id", "test-path", "autocomplete", "off", "spellcheck", "false", "placeholder", "axis-cgi/jpg/image.cgi", 1, "mono", 3, "ngModelChange", "ngModel", "ngModelOptions"], [1, "flex", "min-w-48", "flex-1", "flex-col", "sm:flex-none"], ["for", "test-query"], ["id", "test-query", "autocomplete", "off", "spellcheck", "false", "placeholder", "downscale=2", 1, "mono", 3, "ngModelChange", "ngModel", "ngModelOptions"], [1, "mb-4", "flex", "items-center", "gap-2"], ["data-testid", "proxy-url", 1, "bg-base-200", "min-w-0", "flex-1", "overflow-visible", "rounded-sm", "px-2", "py-1", "text-xs", "break-all", "whitespace-normal"], ["icon", "", "ripple", "", "type", "button", 3, "click", "disabled"], ["btn", "", "ripple", "", "type", "submit", 1, "min-w-24", 3, "disabled"], ["role", "status", 1, "sr-only"], [1, "flex", "justify-center", "p-8"], ["role", "alert", 1, "p-2", "text-(--error-text)"], ["data-testid", "proxy-test-result", 1, "border-base-300", "rounded-sm", "border"], ["diameter", "32"], [1, "border-base-300", "bg-base-200", "flex", "flex-wrap", "items-center", "gap-2", "border-b", "px-3", "py-2", "text-sm"], [1, "mono", "opacity-70"], [1, "opacity-70"], [1, "p-3", "text-sm"], [1, "mx-auto", "max-h-[60vh]", "max-w-full", 3, "src", "alt"], [1, "max-h-[50vh]", "overflow-auto", "p-3", "text-xs", "whitespace-pre-wrap"]], template: function DeviceProxyTestModalComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "fullscreen-modal-shell", 0);
      \u0275\u0275pipe(1, "translate");
      \u0275\u0275elementStart(2, "form", 1);
      \u0275\u0275listener("submit", function DeviceProxyTestModalComponent_Template_form_submit_2_listener($event) {
        $event.preventDefault();
        return ctx.send();
      });
      \u0275\u0275elementStart(3, "div", 2)(4, "div", 3)(5, "label", 4);
      \u0275\u0275text(6);
      \u0275\u0275pipe(7, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "app-form-field")(9, "app-select", 5);
      \u0275\u0275controlCreate();
      \u0275\u0275listener("ngModelChange", function DeviceProxyTestModalComponent_Template_app_select_ngModelChange_9_listener($event) {
        return ctx.route.set($event);
      });
      \u0275\u0275elementStart(10, "app-option", 6);
      \u0275\u0275text(11, "device");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "app-option", 7);
      \u0275\u0275text(13, "image");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(14, "div", 8)(15, "label", 9);
      \u0275\u0275text(16);
      \u0275\u0275pipe(17, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "app-form-field")(19, "app-select", 10);
      \u0275\u0275controlCreate();
      \u0275\u0275listener("ngModelChange", function DeviceProxyTestModalComponent_Template_app_select_ngModelChange_19_listener($event) {
        return ctx.scheme.set($event);
      });
      \u0275\u0275elementStart(20, "app-option", 11);
      \u0275\u0275text(21, "https");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "app-option", 12);
      \u0275\u0275text(23, "http");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(24, "div", 13)(25, "label", 14);
      \u0275\u0275text(26);
      \u0275\u0275pipe(27, "translate");
      \u0275\u0275elementStart(28, "span", 15);
      \u0275\u0275text(29, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(30, "app-form-field")(31, "input", 16);
      \u0275\u0275controlCreate();
      \u0275\u0275listener("ngModelChange", function DeviceProxyTestModalComponent_Template_input_ngModelChange_31_listener($event) {
        return ctx.host.set($event.trim());
      });
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(32, "div", 2)(33, "div", 13)(34, "label", 17);
      \u0275\u0275text(35);
      \u0275\u0275pipe(36, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "app-form-field")(38, "input", 18);
      \u0275\u0275controlCreate();
      \u0275\u0275listener("ngModelChange", function DeviceProxyTestModalComponent_Template_input_ngModelChange_38_listener($event) {
        return ctx.path.set($event.trim());
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(39, "div", 19)(40, "label", 20);
      \u0275\u0275text(41);
      \u0275\u0275pipe(42, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(43, "app-form-field")(44, "input", 21);
      \u0275\u0275controlCreate();
      \u0275\u0275listener("ngModelChange", function DeviceProxyTestModalComponent_Template_input_ngModelChange_44_listener($event) {
        return ctx.query.set($event.trim());
      });
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(45, "div", 22)(46, "code", 23);
      \u0275\u0275text(47);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(48, "button", 24);
      \u0275\u0275pipe(49, "translate");
      \u0275\u0275listener("click", function DeviceProxyTestModalComponent_Template_button_click_48_listener() {
        return ctx.copyUrl();
      });
      \u0275\u0275elementStart(50, "icon");
      \u0275\u0275text(51, "content_copy");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(52, "button", 25);
      \u0275\u0275text(53);
      \u0275\u0275pipe(54, "translate");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(55, "p", 26);
      \u0275\u0275conditionalCreate(56, DeviceProxyTestModalComponent_Conditional_56_Template, 1, 3);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(57, "div");
      \u0275\u0275conditionalCreate(58, DeviceProxyTestModalComponent_Conditional_58_Template, 2, 0, "div", 27)(59, DeviceProxyTestModalComponent_Conditional_59_Template, 2, 1, "p", 28)(60, DeviceProxyTestModalComponent_Conditional_60_Template, 12, 7, "section", 29);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      let tmp_29_0;
      let tmp_30_0;
      \u0275\u0275property("heading", \u0275\u0275pipeBind1(1, 26, "ADMIN.DEVICE_PROXIES_TEST") + ": " + ctx.proxy.name)("hide_confirm", true);
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 28, "ADMIN.DEVICE_PROXIES_TEST_ROUTE"));
      \u0275\u0275advance(3);
      \u0275\u0275property("ngModel", ctx.route())("ngModelOptions", \u0275\u0275pureFunction0(42, _c02));
      \u0275\u0275control();
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(17, 30, "ADMIN.DEVICE_PROXIES_TEST_SCHEME"));
      \u0275\u0275advance(3);
      \u0275\u0275property("ngModel", ctx.scheme())("ngModelOptions", \u0275\u0275pureFunction0(43, _c02));
      \u0275\u0275control();
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(27, 32, "ADMIN.DEVICE_PROXIES_TEST_HOST"));
      \u0275\u0275advance(5);
      \u0275\u0275property("ngModel", ctx.host())("ngModelOptions", \u0275\u0275pureFunction0(44, _c02));
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(36, 34, "ADMIN.DEVICE_PROXIES_TEST_PATH"));
      \u0275\u0275advance(3);
      \u0275\u0275property("ngModel", ctx.path())("ngModelOptions", \u0275\u0275pureFunction0(45, _c02));
      \u0275\u0275control();
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(42, 36, "ADMIN.DEVICE_PROXIES_TEST_QUERY"));
      \u0275\u0275advance(3);
      \u0275\u0275property("ngModel", ctx.query())("ngModelOptions", \u0275\u0275pureFunction0(46, _c02));
      \u0275\u0275control();
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.full_url());
      \u0275\u0275advance();
      \u0275\u0275property("disabled", !ctx.host());
      \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(49, 38, "ADMIN.DEVICE_PROXIES_COPY_URL"));
      \u0275\u0275advance(4);
      \u0275\u0275property("disabled", !ctx.host());
      \u0275\u0275attribute("aria-disabled", ctx.sending() || null)("aria-busy", ctx.sending() || null);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(54, 40, "ADMIN.DEVICE_PROXIES_TEST_SEND"), " ");
      \u0275\u0275advance(3);
      \u0275\u0275conditional((tmp_29_0 = ctx.result()) ? 56 : -1, tmp_29_0);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.sending() ? 58 : ctx.error() ? 59 : (tmp_30_0 = ctx.result()) ? 60 : -1, tmp_30_0);
    }
  }, dependencies: [
    FormsModule,
    \u0275NgNoValidate,
    DefaultValueAccessor,
    NgControlStatus,
    NgControlStatusGroup,
    RequiredValidator,
    NgModel,
    NgForm,
    FormFieldComponent,
    FullscreenModalShellComponent,
    IconComponent,
    OptionComponent,
    SelectComponent,
    SpinnerComponent,
    TranslatePipe
  ], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DeviceProxyTestModalComponent, [{
    type: Component,
    args: [{
      selector: "device-proxy-test-modal",
      template: `
        <fullscreen-modal-shell
            [heading]="
                ('ADMIN.DEVICE_PROXIES_TEST' | translate) + ': ' + proxy.name
            "
            [hide_confirm]="true"
        >
            <form class="w-full" (submit)="$event.preventDefault(); send()">
                <div class="flex flex-wrap gap-x-2">
                    <div class="flex w-32 flex-col">
                        <label for="test-route" id="test-route-label">{{
                            'ADMIN.DEVICE_PROXIES_TEST_ROUTE' | translate
                        }}</label>
                        <app-form-field>
                            <app-select
                                id="test-route"
                                aria-labelledby="test-route-label"
                                [ngModel]="route()"
                                (ngModelChange)="route.set($event)"
                                [ngModelOptions]="{ standalone: true }"
                            >
                                <app-option value="device">device</app-option>
                                <app-option value="image">image</app-option>
                            </app-select>
                        </app-form-field>
                    </div>
                    <div class="flex w-28 flex-col">
                        <label for="test-scheme" id="test-scheme-label">{{
                            'ADMIN.DEVICE_PROXIES_TEST_SCHEME' | translate
                        }}</label>
                        <app-form-field>
                            <app-select
                                id="test-scheme"
                                aria-labelledby="test-scheme-label"
                                [ngModel]="scheme()"
                                (ngModelChange)="scheme.set($event)"
                                [ngModelOptions]="{ standalone: true }"
                            >
                                <app-option value="https">https</app-option>
                                <app-option value="http">http</app-option>
                            </app-select>
                        </app-form-field>
                    </div>
                    <div class="flex min-w-48 flex-1 flex-col">
                        <label for="test-host"
                            >{{ 'ADMIN.DEVICE_PROXIES_TEST_HOST' | translate
                            }}<span aria-hidden="true">*</span></label
                        >
                        <app-form-field>
                            <input
                                id="test-host"
                                class="mono"
                                required
                                autocomplete="off"
                                spellcheck="false"
                                placeholder="192.168.1.50:8443"
                                [ngModel]="host()"
                                (ngModelChange)="host.set($event.trim())"
                                [ngModelOptions]="{ standalone: true }"
                            />
                        </app-form-field>
                    </div>
                </div>
                <div class="flex flex-wrap gap-x-2">
                    <div class="flex min-w-48 flex-1 flex-col">
                        <label for="test-path">{{
                            'ADMIN.DEVICE_PROXIES_TEST_PATH' | translate
                        }}</label>
                        <app-form-field>
                            <input
                                id="test-path"
                                class="mono"
                                autocomplete="off"
                                spellcheck="false"
                                placeholder="axis-cgi/jpg/image.cgi"
                                [ngModel]="path()"
                                (ngModelChange)="path.set($event.trim())"
                                [ngModelOptions]="{ standalone: true }"
                            />
                        </app-form-field>
                    </div>
                    <div class="flex min-w-48 flex-1 flex-col sm:flex-none">
                        <label for="test-query">{{
                            'ADMIN.DEVICE_PROXIES_TEST_QUERY' | translate
                        }}</label>
                        <app-form-field>
                            <input
                                id="test-query"
                                class="mono"
                                autocomplete="off"
                                spellcheck="false"
                                placeholder="downscale=2"
                                [ngModel]="query()"
                                (ngModelChange)="query.set($event.trim())"
                                [ngModelOptions]="{ standalone: true }"
                            />
                        </app-form-field>
                    </div>
                </div>
                <div class="mb-4 flex items-center gap-2">
                    <code
                        class="bg-base-200 min-w-0 flex-1 overflow-visible rounded-sm px-2 py-1 text-xs break-all whitespace-normal"
                        data-testid="proxy-url"
                        >{{ full_url() }}</code
                    >
                    <button
                        icon
                        ripple
                        type="button"
                        [disabled]="!host()"
                        [attr.aria-label]="
                            'ADMIN.DEVICE_PROXIES_COPY_URL' | translate
                        "
                        (click)="copyUrl()"
                    >
                        <icon>content_copy</icon>
                    </button>
                    <button
                        btn
                        ripple
                        type="submit"
                        class="min-w-24"
                        [disabled]="!host()"
                        [attr.aria-disabled]="sending() || null"
                        [attr.aria-busy]="sending() || null"
                    >
                        {{ 'ADMIN.DEVICE_PROXIES_TEST_SEND' | translate }}
                    </button>
                </div>
            </form>
            <p class="sr-only" role="status">
                @if (result(); as res) {
                    {{ res.status || '3xx' }} {{ res.status_text }}
                    {{ res.notice }}
                }
            </p>
            <div>
                @if (sending()) {
                    <div class="flex justify-center p-8">
                        <app-spinner diameter="32" />
                    </div>
                } @else if (error()) {
                    <p role="alert" class="p-2 text-(--error-text)">
                        {{ error() }}
                    </p>
                } @else if (result(); as res) {
                    <section
                        class="border-base-300 rounded-sm border"
                        data-testid="proxy-test-result"
                    >
                        <div
                            class="border-base-300 bg-base-200 flex flex-wrap items-center gap-2 border-b px-3 py-2 text-sm"
                        >
                            <span
                                [attr.status-pill]="
                                    res.status >= 200 && res.status < 300
                                        ? 'success'
                                        : res.status < 400
                                          ? 'warning'
                                          : 'error'
                                "
                                >{{ res.status || '3xx' }}
                                {{ res.status_text }}</span
                            >
                            <span class="mono opacity-70">{{
                                res.content_type || '\u2014'
                            }}</span>
                            @if (!res.notice) {
                                <span class="opacity-70"
                                    >{{ res.bytes }} B</span
                                >
                            }
                            <span class="opacity-70"
                                >{{ res.duration_ms }} ms</span
                            >
                        </div>
                        @if (res.notice) {
                            <p class="p-3 text-sm">{{ res.notice }}</p>
                        } @else if (res.image_url) {
                            <img
                                class="mx-auto max-h-[60vh] max-w-full"
                                [src]="res.image_url"
                                [alt]="
                                    'ADMIN.DEVICE_PROXIES_TEST_IMAGE'
                                        | translate
                                "
                            />
                        } @else if (res.text) {
                            <pre
                                class="max-h-[50vh] overflow-auto p-3 text-xs whitespace-pre-wrap"
                                >{{ res.text }}</pre
                            >
                        }
                    </section>
                }
            </div>
        </fullscreen-modal-shell>
    `,
      imports: [
        FormsModule,
        FormFieldComponent,
        FullscreenModalShellComponent,
        IconComponent,
        OptionComponent,
        SelectComponent,
        SpinnerComponent,
        TranslatePipe
      ]
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DeviceProxyTestModalComponent, { className: "DeviceProxyTestModalComponent", filePath: "src/app/admin/device-proxies/device-proxy-test-modal.component.ts", lineNumber: 274 });
})();
async function readResult(response, duration_ms, max_bytes = MAX_BYTES) {
  const content_type = response.headers.get("content-type") || "";
  const { bytes, size, outcome } = await readBody(response, max_bytes);
  const result = {
    status: response.status,
    status_text: response.statusText,
    content_type,
    bytes: size,
    duration_ms: Math.round(duration_ms)
  };
  if (response.type === "opaqueredirect") {
    return __spreadProps(__spreadValues({}, result), {
      notice: i18n("ADMIN.DEVICE_PROXIES_TEST_REDIRECT")
    });
  }
  if (outcome === "too_large") {
    const size2 = `${Math.round(max_bytes / 1024 / 1024)} MB`;
    return __spreadProps(__spreadValues({}, result), {
      notice: i18n("ADMIN.DEVICE_PROXIES_TEST_TOO_LARGE", { size: size2 })
    });
  }
  if (outcome === "failed") {
    return __spreadProps(__spreadValues({}, result), {
      notice: i18n("ADMIN.DEVICE_PROXIES_TEST_INCOMPLETE")
    });
  }
  const image_type = previewType(content_type);
  if (image_type && bytes.byteLength) {
    const blob = new Blob([bytes], { type: image_type });
    return __spreadProps(__spreadValues({}, result), { image_url: URL.createObjectURL(blob) });
  }
  const text = new TextDecoder().decode(bytes);
  if (response.ok && content_type.includes("json")) {
    const payload = parseImagePayload(text);
    if (payload)
      return __spreadProps(__spreadValues({}, result), { image_url: payload });
  }
  return __spreadProps(__spreadValues({}, result), {
    text: text.length > MAX_TEXT ? `${text.slice(0, MAX_TEXT)}
\u2026` : text
  });
}
async function readBody(response, max_bytes) {
  const reader = response.body?.getReader();
  const chunks = [];
  let size = 0;
  let outcome = "complete";
  while (reader) {
    const next = await reader.read().catch(() => null);
    if (!next)
      outcome = "failed";
    if (!next || next.done)
      break;
    if (size + next.value.byteLength > max_bytes) {
      outcome = "too_large";
      break;
    }
    chunks.push(next.value);
    size += next.value.byteLength;
  }
  if (outcome !== "complete") {
    await reader?.cancel().catch(() => void 0);
    return { bytes: new Uint8Array(0), size, outcome };
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return { bytes, size, outcome };
}
function parseImagePayload(text) {
  try {
    const value = JSON.parse(text);
    if (!value || typeof value !== "object")
      return null;
    const { type, mimeType, data } = value;
    if (type !== "image" || typeof data !== "string")
      return null;
    const image_type = typeof mimeType === "string" && previewType(mimeType);
    return image_type ? `data:${image_type};base64,${data}` : null;
  } catch {
    return null;
  }
}

// src/app/admin/device-proxies/device-proxies.service.ts
var DEVICE_PROXIES_KEY = "device-proxies";
var MAX_SAVE_ATTEMPTS = 20;
var DeviceProxiesService = class _DeviceProxiesService {
  _dialog = inject(Dialog);
  _admin_data = inject(AdminDataService);
  _domain = this._admin_data.selectedDomain(DEVICE_PROXIES_KEY);
  _change = signal(
    0,
    ...ngDevMode ? [{ debugName: "_change" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** The login domain, loaded on its own. See `domain_options` */
  _login_domain = signal(
    null,
    ...ngDevMode ? [{ debugName: "_login_domain" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** The login domain lookup that runs, so a retry does not start another */
  _login_request = null;
  _login_loading = signal(
    false,
    ...ngDevMode ? [{ debugName: "_login_loading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  active_domain = this._domain.asReadonly();
  /**
   * The domains whose device proxies can be managed here. With organisations
   * kept separate, the API takes `authority_id` and these are the domains of
   * the selected organisation. Otherwise the API keeps to the domain of the
   * login, so it is the only one. It is loaded on its own, because the
   * domain list keeps to the selected organisation, which may not own it.
   */
  domain_options = computed(
    () => {
      if (tenancyEnforced())
        return this._admin_data.domain_list();
      const login = this._login_domain();
      return login ? [login] : [];
    },
    ...ngDevMode ? [{ debugName: "domain_options" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Whether the proxy routes of this Backoffice reach the selected domain.
   * The API looks up a slug in the domain of the request, so a proxy of
   * another domain can only be tested from that domain.
   */
  can_test = computed(
    () => !!this._domain() && this._domain().id === authority()?.id,
    ...ngDevMode ? [{ debugName: "can_test" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _proxies = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_proxies" } : (
    /* istanbul ignore next */
    {}
  )), {
    params: () => ({ domain: this._domain(), change: this._change() }),
    loader: async ({ params, abortSignal }) => {
      const { domain } = params;
      if (!domain)
        return [];
      const response = await device_proxies_exports.query({ authority_id: domain.id }, { signal: abortSignal }).then(orThrowPage);
      return [...response.data];
    }
  }));
  proxies = computed(
    () => this._proxies.hasValue() ? this._proxies.value() : [],
    ...ngDevMode ? [{ debugName: "proxies" }] : (
      /* istanbul ignore next */
      []
    )
  );
  loading = computed(
    () => this._proxies.isLoading() || this._login_loading(),
    ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Text of the error of the login domain lookup, or empty */
  _domain_error = signal(
    "",
    ...ngDevMode ? [{ debugName: "_domain_error" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** A retry keeps the error of the list until it ends */
  _list_error = linkedSignal(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_list_error" } : (
    /* istanbul ignore next */
    {}
  )), {
    source: () => this._proxies.status(),
    computation: (status, previous) => {
      if (status === "error")
        return describeError(this._proxies.error());
      return status === "reloading" ? previous?.value ?? "" : "";
    }
  }));
  /**
   * Text of the error of the last load, or empty when it loaded. The Retry
   * button shows while it is set
   */
  load_error = computed(
    () => this._domain_error() || this._list_error(),
    ...ngDevMode ? [{ debugName: "load_error" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Loads the domain or the list again, after a failed load */
  reload() {
    if (this._domain_error())
      return void this.selectDefaultDomain();
    this._proxies.reload();
  }
  /**
   * Picks the domain of the login when it can, or else the first domain the
   * page offers. Keeps a choice that the page still offers.
   */
  async selectDefaultDomain() {
    if (tenancyEnforced())
      await this._admin_data.loadDomains();
    else
      await this._loadLoginDomain();
    const options = this.domain_options();
    const selected = this._domain();
    if (selected && options.some(({ id }) => id === selected.id)) {
      return selected;
    }
    const login = authority()?.id;
    const next = options.find(({ id }) => id === login) || options[0] || null;
    this._admin_data.setDomain(DEVICE_PROXIES_KEY, next);
    return next;
  }
  /**
   * Loads the login domain for `domain_options`. A failure sets
   * `load_error`. Calls during a lookup share it
   */
  _loadLoginDomain() {
    this._login_request ??= this._requestLoginDomain().finally(() => {
      this._login_request = null;
    });
    return this._login_request;
  }
  async _requestLoginDomain() {
    const id = authority()?.id;
    if (!id || this._login_domain()?.id === id) {
      this._domain_error.set("");
      return;
    }
    this._login_loading.set(true);
    try {
      const login = await domains_exports.show({ id, organisation_id: null }).then(orThrow);
      this._login_domain.set(asDomain(login));
      this._domain_error.set("");
    } catch (error) {
      this._domain_error.set(describeError(error));
    } finally {
      this._login_loading.set(false);
    }
  }
  async newProxy() {
    await this._edit(void 0);
  }
  async editProxy(proxy) {
    await this._edit(proxy);
  }
  /** Opens the test request form of a proxy of the login domain */
  testProxy(proxy) {
    this._dialog.open(DeviceProxyTestModalComponent, { data: { proxy } });
  }
  async removeProxy(proxy) {
    const domain = this._domain();
    const removed = await confirmAndRun(this._dialog, {
      title: i18n("ADMIN.DEVICE_PROXIES_REMOVE"),
      content: i18n("ADMIN.DEVICE_PROXIES_REMOVE_MSG", {
        name: proxy.name
      }),
      icon: { content: "delete" }
    }, {
      loading: i18n("ADMIN.DEVICE_PROXIES_REMOVING"),
      action: () => device_proxies_exports.destroy({ id: proxy.id, authority_id: domain?.id }).then(orThrow),
      error: (reason) => i18n("ADMIN.DEVICE_PROXIES_REMOVE_ERROR", {
        error: reason
      }),
      success: i18n("ADMIN.DEVICE_PROXIES_REMOVED")
    });
    if (removed)
      this._change.update((count) => count + 1);
  }
  /** Opens the form. A failed save keeps it open to fix and save again */
  async _edit(proxy) {
    const domain = this._domain();
    if (!domain)
      return;
    const data = { domain, proxy };
    const ref = this._dialog.open(DeviceProxyModalComponent, { data });
    for (let attempt = 0; attempt < MAX_SAVE_ATTEMPTS; attempt++) {
      const details = await waitForDialog(ref, "done");
      if (details?.reason !== "done")
        return;
      ref.componentInstance.loading.set(i18n("ADMIN.DEVICE_PROXIES_SAVING"));
      const body = details.metadata;
      const request = proxy?.id ? device_proxies_exports.update({
        id: proxy.id,
        authority_id: domain.id,
        body
      }) : device_proxies_exports.create({ authority_id: domain.id, body });
      const saved = await request.then(orThrow).catch(async (error) => {
        ref.componentInstance.loading.set("");
        notifyError(i18n("ADMIN.DEVICE_PROXIES_SAVE_ERROR", {
          error: await readError(error)
        }));
        return null;
      });
      if (!saved)
        continue;
      this._change.update((count) => count + 1);
      notifySuccess(i18n("ADMIN.DEVICE_PROXIES_SAVED"));
      break;
    }
    ref.close();
  }
  static \u0275fac = function DeviceProxiesService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DeviceProxiesService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineService({ token: _DeviceProxiesService, factory: _DeviceProxiesService.\u0275fac });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DeviceProxiesService, [{
    type: Service
  }], null, null);
})();

// src/app/admin/device-proxies/device-proxies.component.ts
var _c03 = ["heading"];
var _c12 = ["retry"];
var _c22 = (a0) => ({ domain: a0 });
var _c3 = (a0) => ({ error: a0 });
var _c4 = (a0, a1) => ({ key: "name", sticky: "start", name: a0, content: a1 });
var _c5 = (a0, a1) => ({ key: "auth_type", priority: 2, name: a0, content: a1, size: "9rem" });
var _c6 = (a0, a1) => ({ key: "secret_keys", priority: 3, name: a0, content: a1, sortable: false });
var _c7 = (a0, a1) => ({ key: "script", priority: 4, name: a0, content: a1, size: "6rem", sortable: false });
var _c8 = (a0, a1) => ({ key: "verify_tls", priority: 5, name: a0, content: a1, size: "6rem" });
var _c9 = (a0, a1) => ({ key: "updated_at", priority: 6, name: a0, content: a1, size: "8rem" });
var _c10 = (a0, a1) => ({ key: "actions", sticky: "end", name: a0, hide_name: true, content: a1, size: "10rem", sortable: false });
var _c11 = (a0, a1, a2, a3, a4, a5, a6) => [a0, a1, a2, a3, a4, a5, a6];
function AdminDeviceProxiesComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "ADMIN.DEVICE_PROXIES_LOGIN_DOMAIN"));
  }
}
function AdminDeviceProxiesComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "ADMIN.DEVICE_PROXIES_OTHER_DOMAIN", \u0275\u0275pureFunction1(4, _c22, ctx_r0.domain().name)), " ");
  }
}
function AdminDeviceProxiesComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 19)(1, "icon", 22);
    \u0275\u0275text(2, "error");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 23, 8);
    \u0275\u0275listener("click", function AdminDeviceProxiesComponent_Conditional_24_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.reload());
    });
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(5, 4, "ADMIN.DEVICE_PROXIES_LOAD_ERROR", \u0275\u0275pureFunction1(9, _c3, ctx_r0.load_error())), " ");
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-disabled", ctx_r0.loading() || null)("aria-busy", ctx_r0.loading() || null);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 7, "COMMON.RETRY"), " ");
  }
}
function AdminDeviceProxiesComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "simple-table", 20);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275pipe(8, "translate");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    const name_template_r3 = \u0275\u0275reference(28);
    const auth_template_r4 = \u0275\u0275reference(30);
    const secrets_template_r5 = \u0275\u0275reference(32);
    const script_template_r6 = \u0275\u0275reference(34);
    const tls_template_r7 = \u0275\u0275reference(36);
    const time_template_r8 = \u0275\u0275reference(38);
    const actions_template_r9 = \u0275\u0275reference(40);
    \u0275\u0275property("data", ctx_r0.proxies)("columns", \u0275\u0275pureFunction7(41, _c11, \u0275\u0275pureFunction2(20, _c4, \u0275\u0275pipeBind1(1, 4, "COMMON.FIELD_NAME"), name_template_r3), \u0275\u0275pureFunction2(23, _c5, \u0275\u0275pipeBind1(2, 6, "ADMIN.DEVICE_PROXIES_FIELD_AUTH"), auth_template_r4), \u0275\u0275pureFunction2(26, _c6, \u0275\u0275pipeBind1(3, 8, "ADMIN.DEVICE_PROXIES_SECRETS"), secrets_template_r5), \u0275\u0275pureFunction2(29, _c7, \u0275\u0275pipeBind1(4, 10, "ADMIN.DEVICE_PROXIES_SCRIPT"), script_template_r6), \u0275\u0275pureFunction2(32, _c8, \u0275\u0275pipeBind1(5, 12, "ADMIN.DEVICE_PROXIES_FIELD_TLS"), tls_template_r7), \u0275\u0275pureFunction2(35, _c9, \u0275\u0275pipeBind1(6, 14, "COMMON.UPDATED_AT"), time_template_r8), \u0275\u0275pureFunction2(38, _c10, \u0275\u0275pipeBind1(7, 16, "COMMON.ACTIONS"), actions_template_r9)))("sortable", true)("empty_message", \u0275\u0275pipeBind1(8, 18, "ADMIN.DEVICE_PROXIES_EMPTY"));
  }
}
function AdminDeviceProxiesComponent_ng_template_27_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 25);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r10 = \u0275\u0275nextContext().row;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r10.description);
  }
}
function AdminDeviceProxiesComponent_ng_template_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "code", 25);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, AdminDeviceProxiesComponent_ng_template_27_Conditional_5_Template, 2, 1, "span", 25);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r10 = ctx.row;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r10.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r10.slug);
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r10.description ? 5 : -1);
  }
}
function AdminDeviceProxiesComponent_ng_template_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r11 = ctx.data;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, ctx_r0.authName(data_r11)));
  }
}
function AdminDeviceProxiesComponent_ng_template_31_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const key_r12 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(key_r12);
  }
}
function AdminDeviceProxiesComponent_ng_template_31_ForEmpty_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 25);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "ADMIN.DEVICE_PROXIES_SECRETS_NONE"));
  }
}
function AdminDeviceProxiesComponent_ng_template_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27);
    \u0275\u0275repeaterCreate(1, AdminDeviceProxiesComponent_ng_template_31_For_2_Template, 2, 1, "span", 28, \u0275\u0275repeaterTrackByIdentity, false, AdminDeviceProxiesComponent_ng_template_31_ForEmpty_3_Template, 3, 3, "span", 25);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r13 = ctx.data;
    \u0275\u0275advance();
    \u0275\u0275repeater(data_r13);
  }
}
function AdminDeviceProxiesComponent_ng_template_33_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "icon", 29);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275text(3, "code");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(1, 2, "ADMIN.DEVICE_PROXIES_HAS_SCRIPT"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(2, 4, "ADMIN.DEVICE_PROXIES_HAS_SCRIPT"));
  }
}
function AdminDeviceProxiesComponent_ng_template_33_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 30);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function AdminDeviceProxiesComponent_ng_template_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26);
    \u0275\u0275conditionalCreate(1, AdminDeviceProxiesComponent_ng_template_33_Conditional_1_Template, 4, 6, "icon", 29)(2, AdminDeviceProxiesComponent_ng_template_33_Conditional_2_Template, 2, 0, "span", 30);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r14 = ctx.data;
    \u0275\u0275advance();
    \u0275\u0275conditional(data_r14 ? 1 : 2);
  }
}
function AdminDeviceProxiesComponent_ng_template_35_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "icon", 31);
    \u0275\u0275text(1, "verified_user");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 32);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 1, "ADMIN.DEVICE_PROXIES_TLS_ON"));
  }
}
function AdminDeviceProxiesComponent_ng_template_35_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "icon", 33);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275text(2, "warning");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 32);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(1, 2, "ADMIN.DEVICE_PROXIES_TLS_OFF"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 4, "ADMIN.DEVICE_PROXIES_TLS_OFF"));
  }
}
function AdminDeviceProxiesComponent_ng_template_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26);
    \u0275\u0275conditionalCreate(1, AdminDeviceProxiesComponent_ng_template_35_Conditional_1_Template, 5, 3)(2, AdminDeviceProxiesComponent_ng_template_35_Conditional_2_Template, 6, 6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r15 = ctx.data;
    \u0275\u0275advance();
    \u0275\u0275conditional(data_r15 ? 1 : 2);
  }
}
function AdminDeviceProxiesComponent_ng_template_37_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-relative-time", 34);
  }
  if (rf & 2) {
    const data_r16 = \u0275\u0275nextContext().data;
    \u0275\u0275property("time", +data_r16 * 1e3);
  }
}
function AdminDeviceProxiesComponent_ng_template_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26);
    \u0275\u0275conditionalCreate(1, AdminDeviceProxiesComponent_ng_template_37_Conditional_1_Template, 1, 1, "app-relative-time", 34);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r16 = ctx.data;
    \u0275\u0275advance();
    \u0275\u0275conditional(data_r16 ? 1 : -1);
  }
}
function AdminDeviceProxiesComponent_ng_template_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 35)(1, "button", 36);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275listener("click", function AdminDeviceProxiesComponent_ng_template_39_Template_button_click_1_listener() {
      const row_r18 = \u0275\u0275restoreView(_r17).row;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.testProxy(row_r18));
    });
    \u0275\u0275elementStart(4, "icon");
    \u0275\u0275text(5, "science");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 37);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275listener("click", function AdminDeviceProxiesComponent_ng_template_39_Template_button_click_6_listener() {
      const row_r18 = \u0275\u0275restoreView(_r17).row;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.copyUrl(row_r18));
    });
    \u0275\u0275elementStart(9, "icon");
    \u0275\u0275text(10, "link");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "button", 37);
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275pipe(13, "translate");
    \u0275\u0275listener("click", function AdminDeviceProxiesComponent_ng_template_39_Template_button_click_11_listener() {
      const row_r18 = \u0275\u0275restoreView(_r17).row;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.editProxy(row_r18));
    });
    \u0275\u0275elementStart(14, "icon");
    \u0275\u0275text(15, "edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "button", 38);
    \u0275\u0275pipe(17, "translate");
    \u0275\u0275pipe(18, "translate");
    \u0275\u0275listener("click", function AdminDeviceProxiesComponent_ng_template_39_Template_button_click_16_listener() {
      const row_r18 = \u0275\u0275restoreView(_r17).row;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.removeProxy(row_r18));
    });
    \u0275\u0275elementStart(19, "icon");
    \u0275\u0275text(20, "delete");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const row_r18 = ctx.row;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r0.can_test())("appTooltip", \u0275\u0275pipeBind1(2, 9, ctx_r0.can_test() ? "ADMIN.DEVICE_PROXIES_TEST" : "ADMIN.DEVICE_PROXIES_TEST_UNAVAILABLE"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(3, 11, "ADMIN.DEVICE_PROXIES_TEST") + ": " + row_r18.name);
    \u0275\u0275advance(5);
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(7, 13, "ADMIN.DEVICE_PROXIES_COPY_URL"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(8, 15, "ADMIN.DEVICE_PROXIES_COPY_URL") + ": " + row_r18.name);
    \u0275\u0275advance(5);
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(12, 17, "COMMON.EDIT"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(13, 19, "COMMON.EDIT") + ": " + row_r18.name);
    \u0275\u0275advance(5);
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(17, 21, "ADMIN.DEVICE_PROXIES_REMOVE"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(18, 23, "ADMIN.DEVICE_PROXIES_REMOVE") + ": " + row_r18.name);
  }
}
var AdminDeviceProxiesComponent = class _AdminDeviceProxiesComponent {
  _service = inject(DeviceProxiesService);
  domain = this._service.active_domain;
  domain_options = this._service.domain_options;
  proxies = this._service.proxies;
  loading = this._service.loading;
  load_error = this._service.load_error;
  can_test = this._service.can_test;
  enforced = tenancyEnforced;
  newProxy = () => this._service.newProxy();
  editProxy = (proxy) => this._service.editProxy(proxy);
  testProxy = (proxy) => this._service.testProxy(proxy);
  removeProxy = (proxy) => this._service.removeProxy(proxy);
  _heading = viewChild.required(
    "heading",
    ...ngDevMode ? [{ debugName: "_heading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _retry = viewChild(
    "retry",
    ...ngDevMode ? [{ debugName: "_retry" }] : (
      /* istanbul ignore next */
      []
    )
  );
  constructor() {
    effect(() => {
      const retry = this._retry()?.nativeElement;
      if (this.loading() || this.load_error() || !retry)
        return;
      if (document.activeElement === retry) {
        this._heading().nativeElement.focus();
      }
    });
  }
  async ngOnInit() {
    await this._service.selectDefaultDomain();
  }
  /** Load the list again. Retry stays while it loads, so it keeps focus */
  reload() {
    if (!this.loading())
      this._service.reload();
  }
  authName(auth_type) {
    return AUTH_TYPES.find(({ id }) => id === auth_type)?.name ?? auth_type;
  }
  /** Copies the image route URL of the proxy, on the domain that owns it */
  copyUrl(proxy) {
    const host = this.domain()?.domain;
    const path = proxyPathTemplate("image", proxy.slug);
    return copyText(host ? `https://${host}${path}` : path, i18n("ADMIN.DEVICE_PROXIES_URL_COPIED"));
  }
  static \u0275fac = function AdminDeviceProxiesComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminDeviceProxiesComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminDeviceProxiesComponent, selectors: [["admin-device-proxies"]], viewQuery: function AdminDeviceProxiesComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx._heading, _c03, 5)(ctx._retry, _c12, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance(2);
    }
  }, decls: 41, vars: 21, consts: [["heading", ""], ["name_template", ""], ["auth_template", ""], ["secrets_template", ""], ["script_template", ""], ["tls_template", ""], ["time_template", ""], ["actions_template", ""], ["retry", ""], [1, "flex", "h-full", "w-full", "flex-col"], [1, "my-4", "flex", "flex-wrap", "items-center", "justify-between", "gap-2", "px-4"], ["tabindex", "-1", 1, "text-2xl", "outline-none", "focus-visible:outline-2", "focus-visible:outline-offset-2", "focus-visible:outline-solid"], [1, "flex", "items-center", "space-x-2"], ["id", "device-proxies-domain", 1, "sr-only"], ["key", "device-proxies", "field_class", "h-12", "labelled_by", "device-proxies-domain", 3, "options"], ["icon", "", "default", "", "ripple", "", 1, "text-xl", 3, "click", "disabled", "appTooltip"], [1, "mx-4", "mb-2", "space-y-1", "text-sm", "opacity-70"], [1, "h-1/2", "w-full", "flex-1", "overflow-auto", "px-4"], ["mode", "indeterminate", 1, "w-full"], ["role", "alert", 1, "flex", "flex-col", "items-center", "space-y-4", "p-8", "text-center"], [1, "block", "text-sm", 3, "data", "columns", "sortable", "empty_message"], [1, "h-12", "w-full"], [1, "text-error", "text-4xl"], ["btn", "", "ripple", "", 3, "click"], [1, "flex", "flex-col", "px-4", "py-2"], [1, "text-xs", "opacity-60"], [1, "px-4", "py-3"], [1, "flex", "flex-wrap", "gap-1", "px-4", "py-2"], ["tag", "", 1, "mono"], [3, "appTooltip"], [1, "opacity-60"], [1, "text-success"], [1, "sr-only"], [1, "text-warning", 3, "appTooltip"], [3, "time"], [1, "mx-auto", "flex", "items-center", "gap-1", "px-2", "py-1"], ["icon", "", "default", "", "ripple", "", 3, "click", "disabled", "appTooltip"], ["icon", "", "default", "", "ripple", "", 3, "click", "appTooltip"], ["icon", "", "default", "", "error", "", "ripple", "", 3, "click", "appTooltip"]], template: function AdminDeviceProxiesComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 9)(1, "div", 10)(2, "h2", 11, 0);
      \u0275\u0275text(4);
      \u0275\u0275pipe(5, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "div", 12)(7, "span", 13);
      \u0275\u0275text(8);
      \u0275\u0275pipe(9, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275element(10, "admin-domain-select", 14);
      \u0275\u0275elementStart(11, "button", 15);
      \u0275\u0275pipe(12, "translate");
      \u0275\u0275pipe(13, "translate");
      \u0275\u0275listener("click", function AdminDeviceProxiesComponent_Template_button_click_11_listener() {
        return ctx.newProxy();
      });
      \u0275\u0275elementStart(14, "icon");
      \u0275\u0275text(15, "add");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(16, "div", 16)(17, "p");
      \u0275\u0275text(18);
      \u0275\u0275pipe(19, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(20, AdminDeviceProxiesComponent_Conditional_20_Template, 3, 3, "p")(21, AdminDeviceProxiesComponent_Conditional_21_Template, 3, 6, "p");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "div", 17);
      \u0275\u0275element(23, "app-progress-bar", 18);
      \u0275\u0275conditionalCreate(24, AdminDeviceProxiesComponent_Conditional_24_Template, 10, 11, "div", 19)(25, AdminDeviceProxiesComponent_Conditional_25_Template, 9, 49, "simple-table", 20);
      \u0275\u0275element(26, "div", 21);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(27, AdminDeviceProxiesComponent_ng_template_27_Template, 6, 3, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(29, AdminDeviceProxiesComponent_ng_template_29_Template, 3, 3, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(31, AdminDeviceProxiesComponent_ng_template_31_Template, 4, 1, "ng-template", null, 3, \u0275\u0275templateRefExtractor)(33, AdminDeviceProxiesComponent_ng_template_33_Template, 3, 1, "ng-template", null, 4, \u0275\u0275templateRefExtractor)(35, AdminDeviceProxiesComponent_ng_template_35_Template, 3, 1, "ng-template", null, 5, \u0275\u0275templateRefExtractor)(37, AdminDeviceProxiesComponent_ng_template_37_Template, 2, 1, "ng-template", null, 6, \u0275\u0275templateRefExtractor)(39, AdminDeviceProxiesComponent_ng_template_39_Template, 21, 25, "ng-template", null, 7, \u0275\u0275templateRefExtractor);
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 11, "ADMIN.DEVICE_PROXIES_HEADER"), " ");
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 13, "ADMIN.DEVICE_PROXIES_DOMAIN"));
      \u0275\u0275advance(2);
      \u0275\u0275property("options", ctx.domain_options());
      \u0275\u0275advance();
      \u0275\u0275property("disabled", !ctx.domain())("appTooltip", \u0275\u0275pipeBind1(12, 15, "ADMIN.DEVICE_PROXIES_ADD"));
      \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(13, 17, "ADMIN.DEVICE_PROXIES_ADD"));
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(19, 19, "ADMIN.DEVICE_PROXIES_INTRO"));
      \u0275\u0275advance(2);
      \u0275\u0275conditional(!ctx.enforced() ? 20 : ctx.domain() && !ctx.can_test() ? 21 : -1);
      \u0275\u0275advance(3);
      \u0275\u0275classProp("invisible", !ctx.loading());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.load_error() ? 24 : 25);
    }
  }, dependencies: [
    AdminDomainSelectComponent,
    IconComponent,
    ProgressBarComponent,
    RelativeTimeComponent,
    SimpleTableComponent,
    TooltipDirective,
    TranslatePipe
  ], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminDeviceProxiesComponent, [{
    type: Component,
    args: [{
      selector: "admin-device-proxies",
      template: `
        <div class="flex h-full w-full flex-col">
            <div
                class="my-4 flex flex-wrap items-center justify-between gap-2 px-4"
            >
                <h2
                    #heading
                    tabindex="-1"
                    class="text-2xl outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid"
                >
                    {{ 'ADMIN.DEVICE_PROXIES_HEADER' | translate }}
                </h2>
                <div class="flex items-center space-x-2">
                    <span id="device-proxies-domain" class="sr-only">{{
                        'ADMIN.DEVICE_PROXIES_DOMAIN' | translate
                    }}</span>
                    <admin-domain-select
                        key="device-proxies"
                        field_class="h-12"
                        labelled_by="device-proxies-domain"
                        [options]="domain_options()"
                    />
                    <button
                        icon
                        default
                        ripple
                        class="text-xl"
                        [disabled]="!domain()"
                        (click)="newProxy()"
                        [appTooltip]="'ADMIN.DEVICE_PROXIES_ADD' | translate"
                        [attr.aria-label]="
                            'ADMIN.DEVICE_PROXIES_ADD' | translate
                        "
                    >
                        <icon>add</icon>
                    </button>
                </div>
            </div>
            <div class="mx-4 mb-2 space-y-1 text-sm opacity-70">
                <p>{{ 'ADMIN.DEVICE_PROXIES_INTRO' | translate }}</p>
                @if (!enforced()) {
                    <p>{{ 'ADMIN.DEVICE_PROXIES_LOGIN_DOMAIN' | translate }}</p>
                } @else if (domain() && !can_test()) {
                    <p>
                        {{
                            'ADMIN.DEVICE_PROXIES_OTHER_DOMAIN'
                                | translate: { domain: domain().name }
                        }}
                    </p>
                }
            </div>
            <div class="h-1/2 w-full flex-1 overflow-auto px-4">
                <app-progress-bar
                    mode="indeterminate"
                    class="w-full"
                    [class.invisible]="!loading()"
                />
                @if (load_error()) {
                    <div
                        role="alert"
                        class="flex flex-col items-center space-y-4 p-8 text-center"
                    >
                        <icon class="text-error text-4xl">error</icon>
                        <p>
                            {{
                                'ADMIN.DEVICE_PROXIES_LOAD_ERROR'
                                    | translate: { error: load_error() }
                            }}
                        </p>
                        <button
                            #retry
                            btn
                            ripple
                            [attr.aria-disabled]="loading() || null"
                            [attr.aria-busy]="loading() || null"
                            (click)="reload()"
                        >
                            {{ 'COMMON.RETRY' | translate }}
                        </button>
                    </div>
                } @else {
                    <simple-table
                        class="block text-sm"
                        [data]="proxies"
                        [columns]="[
                            {
                                key: 'name',
                                sticky: 'start',
                                name: 'COMMON.FIELD_NAME' | translate,
                                content: name_template,
                            },
                            {
                                key: 'auth_type',
                                priority: 2,
                                name:
                                    'ADMIN.DEVICE_PROXIES_FIELD_AUTH'
                                    | translate,
                                content: auth_template,
                                size: '9rem',
                            },
                            {
                                key: 'secret_keys',
                                priority: 3,
                                name:
                                    'ADMIN.DEVICE_PROXIES_SECRETS' | translate,
                                content: secrets_template,
                                sortable: false,
                            },
                            {
                                key: 'script',
                                priority: 4,
                                name: 'ADMIN.DEVICE_PROXIES_SCRIPT' | translate,
                                content: script_template,
                                size: '6rem',
                                sortable: false,
                            },
                            {
                                key: 'verify_tls',
                                priority: 5,
                                name:
                                    'ADMIN.DEVICE_PROXIES_FIELD_TLS'
                                    | translate,
                                content: tls_template,
                                size: '6rem',
                            },
                            {
                                key: 'updated_at',
                                priority: 6,
                                name: 'COMMON.UPDATED_AT' | translate,
                                content: time_template,
                                size: '8rem',
                            },
                            {
                                key: 'actions',
                                sticky: 'end',
                                name: 'COMMON.ACTIONS' | translate,
                                hide_name: true,
                                content: actions_template,
                                size: '10rem',
                                sortable: false,
                            },
                        ]"
                        [sortable]="true"
                        [empty_message]="
                            'ADMIN.DEVICE_PROXIES_EMPTY' | translate
                        "
                    />
                }
                <div class="h-12 w-full"></div>
            </div>
        </div>
        <ng-template #name_template let-row="row">
            <div class="flex flex-col px-4 py-2">
                <span>{{ row.name }}</span>
                <code class="text-xs opacity-60">{{ row.slug }}</code>
                @if (row.description) {
                    <span class="text-xs opacity-60">{{
                        row.description
                    }}</span>
                }
            </div>
        </ng-template>
        <ng-template #auth_template let-data="data">
            <div class="px-4 py-3">{{ authName(data) | translate }}</div>
        </ng-template>
        <ng-template #secrets_template let-data="data">
            <div class="flex flex-wrap gap-1 px-4 py-2">
                @for (key of data; track key) {
                    <span tag class="mono">{{ key }}</span>
                } @empty {
                    <span class="text-xs opacity-60">{{
                        'ADMIN.DEVICE_PROXIES_SECRETS_NONE' | translate
                    }}</span>
                }
            </div>
        </ng-template>
        <ng-template #script_template let-data="data">
            <div class="px-4 py-3">
                @if (data) {
                    <icon
                        [appTooltip]="
                            'ADMIN.DEVICE_PROXIES_HAS_SCRIPT' | translate
                        "
                        [attr.aria-label]="
                            'ADMIN.DEVICE_PROXIES_HAS_SCRIPT' | translate
                        "
                        >code</icon
                    >
                } @else {
                    <span class="opacity-60">\u2014</span>
                }
            </div>
        </ng-template>
        <ng-template #tls_template let-data="data">
            <div class="px-4 py-3">
                @if (data) {
                    <icon class="text-success">verified_user</icon>
                    <span class="sr-only">{{
                        'ADMIN.DEVICE_PROXIES_TLS_ON' | translate
                    }}</span>
                } @else {
                    <icon
                        class="text-warning"
                        [appTooltip]="
                            'ADMIN.DEVICE_PROXIES_TLS_OFF' | translate
                        "
                        >warning</icon
                    >
                    <span class="sr-only">{{
                        'ADMIN.DEVICE_PROXIES_TLS_OFF' | translate
                    }}</span>
                }
            </div>
        </ng-template>
        <ng-template #time_template let-data="data">
            <div class="px-4 py-3">
                @if (data) {
                    <app-relative-time [time]="+data * 1000" />
                }
            </div>
        </ng-template>
        <ng-template #actions_template let-row="row">
            <div class="mx-auto flex items-center gap-1 px-2 py-1">
                <button
                    icon
                    default
                    ripple
                    [disabled]="!can_test()"
                    [appTooltip]="
                        (can_test()
                            ? 'ADMIN.DEVICE_PROXIES_TEST'
                            : 'ADMIN.DEVICE_PROXIES_TEST_UNAVAILABLE'
                        ) | translate
                    "
                    [attr.aria-label]="
                        ('ADMIN.DEVICE_PROXIES_TEST' | translate) +
                        ': ' +
                        row.name
                    "
                    (click)="testProxy(row)"
                >
                    <icon>science</icon>
                </button>
                <button
                    icon
                    default
                    ripple
                    [appTooltip]="'ADMIN.DEVICE_PROXIES_COPY_URL' | translate"
                    [attr.aria-label]="
                        ('ADMIN.DEVICE_PROXIES_COPY_URL' | translate) +
                        ': ' +
                        row.name
                    "
                    (click)="copyUrl(row)"
                >
                    <icon>link</icon>
                </button>
                <button
                    icon
                    default
                    ripple
                    [appTooltip]="'COMMON.EDIT' | translate"
                    [attr.aria-label]="
                        ('COMMON.EDIT' | translate) + ': ' + row.name
                    "
                    (click)="editProxy(row)"
                >
                    <icon>edit</icon>
                </button>
                <button
                    icon
                    default
                    error
                    ripple
                    [appTooltip]="'ADMIN.DEVICE_PROXIES_REMOVE' | translate"
                    [attr.aria-label]="
                        ('ADMIN.DEVICE_PROXIES_REMOVE' | translate) +
                        ': ' +
                        row.name
                    "
                    (click)="removeProxy(row)"
                >
                    <icon>delete</icon>
                </button>
            </div>
        </ng-template>
    `,
      imports: [
        AdminDomainSelectComponent,
        IconComponent,
        ProgressBarComponent,
        RelativeTimeComponent,
        SimpleTableComponent,
        TooltipDirective,
        TranslatePipe
      ]
    }]
  }], () => [], { _heading: [{ type: ViewChild, args: ["heading", { isSignal: true }] }], _retry: [{ type: ViewChild, args: ["retry", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminDeviceProxiesComponent, { className: "AdminDeviceProxiesComponent", filePath: "src/app/admin/device-proxies/device-proxies.component.ts", lineNumber: 325 });
})();
export {
  AdminDeviceProxiesComponent
};
//# debugId=46f00351-b7e1-5ce0-933b-38733a3e3cee
//# sourceMappingURL=chunk-AZWIMFWK.js.map
