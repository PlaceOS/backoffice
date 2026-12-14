import {
  dump,
  load
} from "./chunk-73ZIQ5ZT.js";
import {
  ActiveItemService
} from "./chunk-B6M6BTG4.js";
import {
  ItemSearchFieldComponent
} from "./chunk-DX6APGC2.js";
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
} from "./chunk-C6DGWTEJ.js";
import {
  validateURI
} from "./chunk-WKU6NAJG.js";
import {
  SpinnerComponent
} from "./chunk-TLCQIXCX.js";
import {
  readError
} from "./chunk-2ULLNPDE.js";
import {
  notifyError
} from "./chunk-XCGD35EN.js";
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
  max,
  min,
  required,
  validate
} from "./chunk-L2Q22MKN.js";
import {
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-ZLNYX3MW.js";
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
import {
  repositories_exports,
  settings_exports
} from "./chunk-6SNQLZ3Q.js";
import {
  EncryptionLevel,
  PlaceDriverRole,
  PlaceRepositoryType,
  orThrow,
  orThrowPage
} from "./chunk-AWXRCAV3.js";
import {
  DatePipe
} from "./chunk-RICEPD7D.js";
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
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-SS35FG4L.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// src/app/drivers/drivers.utilities.ts
function generateDriverFormModel(driver) {
  return {
    id: driver?.id || "",
    repository_id: driver?.repository_id || "",
    file_name: driver?.file_name || "",
    commit: driver?.commit || "",
    name: driver?.name || "",
    role: driver?.role ?? PlaceDriverRole.Logic,
    module_name: driver?.module_name || "",
    default_uri: driver?.default_uri || "",
    default_port: driver?.default_port || 1,
    alert_level: driver?.alert_level || "medium",
    // The API has no class name. The form fills it from the driver file
    class_name: "",
    description: driver?.description || "",
    ignore_connected: driver?.ignore_connected || false,
    settings: ""
  };
}
function parseDriverDetails(text) {
  try {
    const value = JSON.parse(text);
    return value && typeof value === "object" && !Array.isArray(value) ? value : null;
  } catch {
    return null;
  }
}
var applyDriverFormSchema = (path) => {
  required(path.name);
  required(path.module_name);
  validate(
    path.default_uri,
    ({ value }) => validateURI({ value: value() }) ? { kind: "pattern", message: "Invalid URI" } : void 0
  );
  min(path.default_port, 1);
  max(path.default_port, 65535);
};

// src/app/drivers/driver-form.component.ts
var _c0 = (a0) => ({ name: a0 });
var _forTrack0 = ($index, $item) => $item.id;
function DriverFormComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 1);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const retry_r1 = ctx;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "DRIVERS.SETTINGS_RETRY", \u0275\u0275pureFunction1(4, _c0, retry_r1.driver.name || retry_r1.driver.id)), " ");
  }
}
function DriverFormComponent_Conditional_2_Conditional_0_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 6);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "item-search-field", 7);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function DriverFormComponent_Conditional_2_Conditional_0_Conditional_5_Template_item_search_field_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r2.driver, $event) || (ctx_r2.driver = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function DriverFormComponent_Conditional_2_Conditional_0_Conditional_5_Template_item_search_field_ngModelChange_3_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.clearCommit());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 5, "DRIVERS.BASE"));
    \u0275\u0275advance(2);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(4, 7, "DRIVERS.SEARCH"))("options", ctx_r2.driver_list())("loading", ctx_r2.loading_type().includes("drivers"));
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.driver);
    \u0275\u0275control();
  }
}
function DriverFormComponent_Conditional_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 4);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "item-search-field", 5);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function DriverFormComponent_Conditional_2_Conditional_0_Template_item_search_field_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.repo, $event) || (ctx_r2.repo = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function DriverFormComponent_Conditional_2_Conditional_0_Template_item_search_field_ngModelChange_3_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      ctx_r2.driver.set(null);
      return \u0275\u0275resetView(ctx_r2.clearCommit());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, DriverFormComponent_Conditional_2_Conditional_0_Conditional_5_Template, 5, 9);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 6, "REPOS.SINGULAR"));
    \u0275\u0275advance(2);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(4, 8, "REPOS.SEARCH"))("options", ctx_r2.repo_list())("loading", ctx_r2.loading_type().includes("repository"));
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.repo);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.repo() ? 5 : -1);
  }
}
function DriverFormComponent_Conditional_2_Conditional_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(2, 2, "DRIVERS.DETAILS_ERROR_1"), " ", \u0275\u0275pipeBind1(3, 4, "DRIVERS.DETAILS_ERROR_2"), " ");
  }
}
function DriverFormComponent_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 8);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "item-search-field", 9);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275listener("ngModelChange", function DriverFormComponent_Conditional_2_Conditional_1_Template_item_search_field_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.applyDriverCommit($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, DriverFormComponent_Conditional_2_Conditional_1_Conditional_5_Template, 4, 6, "div", 10);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("error", ctx_r2.commit_error());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 8, "DRIVERS.COMMIT"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(4, 10, "DRIVERS.COMMIT_SEARCH"))("options", ctx_r2.commit_list())("loading", ctx_r2.loading_type().includes("commits"))("ngModel", ctx_r2.commit());
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.commit_error() ? 5 : -1);
  }
}
function DriverFormComponent_Conditional_2_Conditional_2_Conditional_13_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 30);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const type_r6 = ctx.$implicit;
    \u0275\u0275property("value", type_r6.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, type_r6.name), " ");
  }
}
function DriverFormComponent_Conditional_2_Conditional_2_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "label", 31);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-form-field")(5, "app-select", 32);
    \u0275\u0275controlCreate();
    \u0275\u0275repeaterCreate(6, DriverFormComponent_Conditional_2_Conditional_2_Conditional_13_For_7_Template, 3, 4, "app-option", 30, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "DRIVERS.ROLE"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("formField", ctx_r2.form.role);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.role_types);
  }
}
function DriverFormComponent_Conditional_2_Conditional_2_For_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 30);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const level_r7 = ctx.$implicit;
    \u0275\u0275property("value", level_r7.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, level_r7.name), " ");
  }
}
function DriverFormComponent_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "label", 11);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementStart(4, "span", 12);
    \u0275\u0275text(5, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "app-form-field")(7, "input", 13);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 14);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 15);
    \u0275\u0275conditionalCreate(13, DriverFormComponent_Conditional_2_Conditional_2_Conditional_13_Template, 8, 4, "div", 16);
    \u0275\u0275elementStart(14, "div", 16)(15, "label", 17);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "translate");
    \u0275\u0275elementStart(18, "span", 12);
    \u0275\u0275text(19, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "app-form-field")(21, "input", 18);
    \u0275\u0275pipe(22, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div", 14);
    \u0275\u0275text(24);
    \u0275\u0275pipe(25, "translate");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(26, "label", 19);
    \u0275\u0275text(27);
    \u0275\u0275pipe(28, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "app-form-field")(30, "textarea", 20);
    \u0275\u0275pipe(31, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "label", 21);
    \u0275\u0275text(33);
    \u0275\u0275pipe(34, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "app-form-field")(36, "input", 22);
    \u0275\u0275pipe(37, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "div", 14);
    \u0275\u0275text(39);
    \u0275\u0275pipe(40, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "div", 23)(42, "div", 16)(43, "label", 24);
    \u0275\u0275text(44);
    \u0275\u0275pipe(45, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "app-form-field")(47, "input", 25);
    \u0275\u0275pipe(48, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "div", 14);
    \u0275\u0275text(50);
    \u0275\u0275pipe(51, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(52, "div", 16);
    \u0275\u0275element(53, "div", 26);
    \u0275\u0275elementStart(54, "settings-toggle", 27);
    \u0275\u0275pipe(55, "translate");
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(56, "label", 28);
    \u0275\u0275text(57);
    \u0275\u0275pipe(58, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "app-form-field")(60, "app-select", 29);
    \u0275\u0275controlCreate();
    \u0275\u0275repeaterCreate(61, DriverFormComponent_Conditional_2_Conditional_2_For_62_Template, 3, 4, "app-option", 30, _forTrack0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("error", ctx_r2.fieldInvalid("name"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 32, "COMMON.FIELD_NAME"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(8, 34, "COMMON.FIELD_NAME"))("formField", ctx_r2.form.name);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 36, "DRIVERS.NAME_REQUIRED"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(!ctx_r2.is_editing() ? 13 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("error", ctx_r2.fieldInvalid("module_name"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(17, 38, "DRIVERS.MODULE_NAME"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(22, 40, "DRIVERS.MODULE_NAME"))("formField", ctx_r2.form.module_name);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(25, 42, "DRIVERS.MODULE_NAME_REQUIRED"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(28, 44, "COMMON.FIELD_DESCRIPTION"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(31, 46, "COMMON.FIELD_DESCRIPTION"))("formField", ctx_r2.form.description);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275classProp("error", ctx_r2.fieldInvalid("default_uri"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(34, 48, "DRIVERS.DEFAULT_URI"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(37, 50, "DRIVERS.DEFAULT_URI"))("formField", ctx_r2.form.default_uri);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(40, 52, "MODULES.URI_REQUIRED"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275classProp("error", ctx_r2.fieldInvalid("default_port"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(45, 54, "DRIVERS.DEFAULT_PORT"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(48, 56, "DRIVERS.DEFAULT_PORT"))("formField", ctx_r2.form.default_port);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(51, 58, "MODULES.PORT_REQUIRED"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("label", \u0275\u0275pipeBind1(55, 60, "MODULES.IGNORE_CONNECTED"))("formField", ctx_r2.form.ignore_connected);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(58, 62, "COMMON.ALERT_LEVEL"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("formField", ctx_r2.form.alert_level);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.alert_levels);
  }
}
function DriverFormComponent_Conditional_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275element(1, "app-spinner", 33);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("diameter", 32);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 2, ctx_r2.loading()));
  }
}
function DriverFormComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, DriverFormComponent_Conditional_2_Conditional_0_Template, 6, 10);
    \u0275\u0275conditionalCreate(1, DriverFormComponent_Conditional_2_Conditional_1_Template, 6, 12);
    \u0275\u0275conditionalCreate(2, DriverFormComponent_Conditional_2_Conditional_2_Template, 63, 64, "div", 2);
    \u0275\u0275conditionalCreate(3, DriverFormComponent_Conditional_2_Conditional_3_Template, 5, 4, "div", 3);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275conditional(!ctx_r2.is_editing() ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.driver() ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.commit() && !ctx_r2.loading() && ctx_r2.form.id ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.loading() ? 3 : -1);
  }
}
var DriverFormComponent = class _DriverFormComponent {
  _dialog_ref = inject(DialogRef);
  _items = inject(ActiveItemService);
  _data = inject(DIALOG_DATA);
  _name = "DRIVERS";
  _date_pipe = new DatePipe("en");
  event = new EventEmitter();
  formModel = signal(
    generateDriverFormModel(this._data.item),
    ...ngDevMode ? [{ debugName: "formModel" }] : (
      /* istanbul ignore next */
      []
    )
  );
  form = form(this.formModel, applyDriverFormSchema);
  validation = signal(
    "",
    ...ngDevMode ? [{ debugName: "validation" }] : (
      /* istanbul ignore next */
      []
    )
  );
  saving = signal(
    null,
    ...ngDevMode ? [{ debugName: "saving" }] : (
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
  is_editing = computed(
    () => !!this.formModel().id,
    ...ngDevMode ? [{ debugName: "is_editing" }] : (
      /* istanbul ignore next */
      []
    )
  );
  loading = signal(
    "",
    ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  loading_type = signal(
    [],
    ...ngDevMode ? [{ debugName: "loading_type" }] : (
      /* istanbul ignore next */
      []
    )
  );
  commit_error = signal(
    false,
    ...ngDevMode ? [{ debugName: "commit_error" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _details_request = signal(
    0,
    ...ngDevMode ? [{ debugName: "_details_request" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * The new driver that saved when its initial settings did not, with the
   * settings that failed. Then the dialog shows only a notice, and a save
   * writes these settings only.
   */
  settings_retry = signal(
    null,
    ...ngDevMode ? [{ debugName: "settings_retry" }] : (
      /* istanbul ignore next */
      []
    )
  );
  role_types = [
    { id: PlaceDriverRole.SSH, name: "DRIVERS.SSH" },
    { id: PlaceDriverRole.Device, name: "DRIVERS.DEVICE" },
    { id: PlaceDriverRole.Service, name: "DRIVERS.SERVICE" },
    { id: PlaceDriverRole.Websocket, name: "DRIVERS.WEBSOCKET" },
    { id: PlaceDriverRole.Logic, name: "DRIVERS.LOGIC" }
  ];
  alert_levels = [
    { id: "low", name: "COMMON.ALERT_LOW" },
    { id: "medium", name: "COMMON.ALERT_MEDIUM" },
    { id: "high", name: "COMMON.ALERT_HIGH" },
    { id: "critical", name: "COMMON.ALERT_CRITICAL" }
  ];
  repo = signal(
    null,
    ...ngDevMode ? [{ debugName: "repo" }] : (
      /* istanbul ignore next */
      []
    )
  );
  driver = signal(
    null,
    ...ngDevMode ? [{ debugName: "driver" }] : (
      /* istanbul ignore next */
      []
    )
  );
  commit = signal(
    null,
    ...ngDevMode ? [{ debugName: "commit" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * The commit whose details fill the form. When the details of another
   * commit fail to load, the commit field goes back to it. If it is null,
   * the form stays hidden.
   */
  _applied_commit = null;
  _repo_list = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_repo_list" } : (
    /* istanbul ignore next */
    {}
  )), { loader: async ({ abortSignal }) => {
    this._setLoadingType("repository", true);
    try {
      const { data } = await repositories_exports.query({ limit: 1e3 }, { signal: abortSignal }).then(orThrowPage);
      return data.filter((repo) => repo.repo_type === PlaceRepositoryType.Driver);
    } finally {
      this._setLoadingType("repository", false);
    }
  } }));
  repo_list = computed(
    () => this._repo_list.value() || [],
    ...ngDevMode ? [{ debugName: "repo_list" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _driver_list = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_driver_list" } : (
    /* istanbul ignore next */
    {}
  )), {
    params: () => this.repo()?.id,
    loader: async ({ params: repo_id, abortSignal }) => {
      if (!repo_id)
        return [];
      this._setLoadingType("drivers", true);
      try {
        const list = await repositories_exports.drivers({ id: repo_id }, { signal: abortSignal }).then(orThrow).catch(() => []);
        return list.map((_) => ({
          id: _,
          name: _.replace(/\//g, " > ")
        }));
      } finally {
        if (!abortSignal.aborted)
          this._setLoadingType("drivers", false);
      }
    }
  }));
  driver_list = computed(
    () => this._driver_list.value() || [],
    ...ngDevMode ? [{ debugName: "driver_list" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _commit_list = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_commit_list" } : (
    /* istanbul ignore next */
    {}
  )), {
    params: () => ({
      repo_id: this.repo()?.id,
      driver_id: this.driver()?.id
    }),
    loader: async ({ params, abortSignal }) => {
      if (!params.repo_id || !params.driver_id)
        return [];
      return this._loadCommitList(params.repo_id, params.driver_id, abortSignal);
    }
  }));
  commit_list = computed(
    () => this._commit_list.value() || [],
    ...ngDevMode ? [{ debugName: "commit_list" }] : (
      /* istanbul ignore next */
      []
    )
  );
  ngOnInit() {
    const item = this._data.item;
    const edit = !!item.id;
    this.heading.set(i18n(`${this._name}.${edit ? "EDIT" : "NEW"}`));
    this._loadDetailsFromForm();
  }
  constructor() {
    onSaveHotkey(() => this.submit());
    effect(() => {
      const module_name = this.formModel().module_name;
      const clean_name = module_name?.replace(/ /g, "_") || "";
      if (module_name !== clean_name) {
        this.formModel.update((value) => __spreadProps(__spreadValues({}, value), {
          module_name: clean_name
        }));
      }
    });
  }
  fieldInvalid(field) {
    const form_field = this.form[field];
    return typeof form_field === "function" ? form_field().invalid() && form_field().touched() : false;
  }
  /** Clears the commit when the repository or driver changes */
  clearCommit() {
    this._details_request.update((id) => id + 1);
    this._applied_commit = null;
    this.commit.set(null);
    this.loading.set("");
  }
  /**
   * Loads the details of a commit. The form model takes the repository,
   * driver and commit only when the details load, so they match the details
   * in the form.
   */
  async applyDriverCommit(commit) {
    const request_id = this._details_request() + 1;
    this._details_request.set(request_id);
    this.commit.set(commit);
    this.commit_error.set(false);
    const repo = this.repo();
    const driver = this.driver();
    if (!repo?.id || !driver?.id)
      return;
    this.loading.set("DRIVERS.DETAILS_LOADING");
    const details = await repositories_exports.details({
      id: repo.id,
      driver: `${driver.id}`,
      commit: `${commit.id}`
    }).then(orThrow).then(parseDriverDetails).catch(() => null);
    if (request_id !== this._details_request())
      return;
    if (!details) {
      this.commit.set(this._applied_commit);
      this.loading.set("");
      this.commit_error.set(true);
      notifyError(`Failed to get driver details for commit "${commit.id}"`);
      return;
    }
    this._applied_commit = commit;
    this.formModel.update((value) => __spreadProps(__spreadValues({}, value), {
      commit: commit.id,
      repository_id: repo.id,
      file_name: driver.id
    }));
    if (this.formModel().id) {
      this.loading.set("");
      return;
    }
    this._applyDriverDetails(details);
  }
  async submit() {
    if (this.loading() || this.saving())
      return;
    if (this.settings_retry())
      return this._retrySettings();
    await submitFormDialog(this.form, {
      loading: this.saving,
      validation: this.validation,
      event: this.event,
      close: () => {
        if (!this.settings_retry())
          this._dialog_ref.close();
      }
    }, `${this._name}.`, () => {
      const item = this._data.item;
      const form_value = __spreadValues({}, this.formModel());
      if (item.id) {
        delete form_value.role;
        delete form_value.class_name;
      }
      const form_item = mergeFormItem(item, form_value);
      return ACTIONS.drivers.save(form_item);
    }, async (item) => {
      const settings = this.formModel().settings;
      if (this.formModel().id || !settings)
        return;
      const saved = item;
      if (!await this.newSettings(saved, settings)) {
        this.settings_retry.set({
          driver: saved,
          settings_string: settings
        });
      }
    });
  }
  /** Writes the initial settings of the saved driver again, then closes */
  async _retrySettings() {
    const { driver, settings_string } = this.settings_retry();
    this.saving.set(i18n("DRIVERS.SAVING"));
    if (!await this.newSettings(driver, settings_string))
      return;
    this.settings_retry.set(null);
    this.saving.set(null);
    this._dialog_ref.close();
  }
  _applyDriverDetails(details) {
    if (details == null) {
      this.loading.set("");
      return;
    }
    const driver = this.driver();
    const details_any = details;
    let settings = details_any.default_settings || "";
    try {
      JSON.parse(details_any.default_settings);
      const doc = load(details_any.default_settings);
      settings = dump(doc);
    } catch (error) {
      console.error("Error parsing settings:", error, driver.default_settings);
    }
    const port_number = details_any.tcp_port || details_any.udp_port || null;
    this.formModel.update((value) => __spreadProps(__spreadValues({}, value), {
      name: details_any.descriptive_name || "",
      module_name: details_any.generic_name || "",
      class_name: driver.id || "",
      settings,
      default_port: port_number,
      default_uri: details_any.uri_base || "",
      role: port_number ? port_number === 22 ? PlaceDriverRole.SSH : PlaceDriverRole.Device : details_any.uri_base ? details_any.uri_base.startsWith("ws") ? PlaceDriverRole.Websocket : PlaceDriverRole.Service : PlaceDriverRole.Logic,
      description: details_any.description || ""
    }));
    this.loading.set("");
  }
  /**
   * Load the repository, driver and commit for an existing driver.
   * For a new driver, pre-select the repository and driver if given.
   */
  async _loadDetailsFromForm() {
    const { id, commit, file_name, repository_id } = this.formModel();
    if (!repository_id)
      return;
    this.loading.set("DRIVERS.DETAILS_LOADING");
    try {
      const repo = await repositories_exports.show({ id: repository_id }).then(orThrow);
      this.repo.set(repo);
      if (!file_name)
        return;
      this.driver.set({
        id: file_name,
        name: file_name.replace(/\//g, " > ")
      });
      if (!id)
        return;
      const commit_list = await this._loadCommitList(repository_id, file_name);
      const active_commit = commit_list.find((c) => c.id === commit) || {
        id: commit,
        name: commit,
        extra: null
      };
      this.commit.set(active_commit);
      this._applied_commit = active_commit;
    } finally {
      this.loading.set("");
    }
  }
  /** Writes the initial settings of a new driver. Gives false if it fails */
  async newSettings(item, settings_string) {
    return settings_exports.create({
      body: {
        parent_id: item.id,
        settings_string,
        encryption_level: EncryptionLevel.Support
      }
    }).then(orThrow).then((saved) => {
      this._items.updateSettings(EncryptionLevel.Support, saved);
      return true;
    }, async (err) => {
      this.saving.set(null);
      notifyError(i18n("DRIVERS.SETTINGS_SAVE_ERROR", {
        name: item.name || item.id,
        error: await readError(err)
      }));
      return false;
    });
  }
  async _loadCommitList(repo_id, driver_id, signal2) {
    this._setLoadingType("commits", true);
    try {
      const list = await repositories_exports.commits({ id: repo_id, driver: driver_id, limit: 1e3 }, { signal: signal2 }).then(orThrow).catch(() => []);
      return list.map((item) => ({
        id: item.commit,
        name: `${item.subject}`,
        extra: this._date_pipe.transform(item.date)
      }));
    } finally {
      if (!signal2?.aborted)
        this._setLoadingType("commits", false);
    }
  }
  _setLoadingType(type, loading) {
    this.loading_type.update((types) => {
      const list = types.filter((_) => _ !== type);
      return loading ? [...list, type] : list;
    });
  }
  static \u0275fac = function DriverFormComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DriverFormComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DriverFormComponent, selectors: [["driver-form"]], outputs: { event: "event" }, decls: 3, vars: 4, consts: [[3, "validationChange", "save", "validation", "heading", "loading"], ["role", "alert", 1, "bg-base-200", "rounded-sm", "p-4"], [1, "flex", "flex-col"], [1, "bg-base-200", "flex", "w-full", "flex-col", "items-center", "justify-center", "space-y-4", "rounded-xl", "px-8", "py-16"], ["for", "repos", "id", "repos-label"], ["inputId", "repos", "role", "group", "aria-labelledby", "repos-label", 3, "ngModelChange", "placeholder", "options", "loading", "ngModel"], ["for", "driver", "id", "driver-label"], ["inputId", "driver", "role", "group", "aria-labelledby", "driver-label", 3, "ngModelChange", "placeholder", "options", "loading", "ngModel"], ["for", "commit", "id", "commit-label"], ["id", "commit", "role", "group", "aria-labelledby", "commit-label", 3, "ngModelChange", "placeholder", "options", "loading", "ngModel"], [1, "text-error", "text-xs"], ["for", "driver-name"], ["required", "", "aria-hidden", "true"], ["id", "driver-name", 3, "placeholder", "formField"], ["error", ""], [1, "flex", "space-x-4"], [1, "flex", "flex-1", "flex-col"], ["for", "module-name"], ["id", "module-name", "spellcheck", "false", "autocapitalize", "none", 3, "placeholder", "formField"], ["for", "description"], ["id", "description", 3, "placeholder", "formField"], ["for", "default-uri"], ["id", "default-uri", "spellcheck", "false", "autocapitalize", "none", 3, "placeholder", "formField"], [1, "flex", "items-center", "space-x-4"], ["for", "default-port"], ["type", "number", "id", "default-port", 3, "placeholder", "formField"], [1, "h-1", "w-full"], [1, "w-full", 3, "label", "formField"], ["for", "alert-level", "id", "alert-level-label"], ["id", "alert-level", "aria-labelledby", "alert-level-label", 3, "formField"], [3, "value"], ["for", "role", "id", "role-label"], ["id", "role", "aria-labelledby", "role-label", 3, "formField"], [3, "diameter"]], template: function DriverFormComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "fullscreen-modal-shell", 0);
      \u0275\u0275twoWayListener("validationChange", function DriverFormComponent_Template_fullscreen_modal_shell_validationChange_0_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.validation, $event) || (ctx.validation = $event);
        return $event;
      });
      \u0275\u0275listener("save", function DriverFormComponent_Template_fullscreen_modal_shell_save_0_listener() {
        return ctx.submit();
      });
      \u0275\u0275conditionalCreate(1, DriverFormComponent_Conditional_1_Template, 3, 6, "p", 1)(2, DriverFormComponent_Conditional_2_Template, 4, 4);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_3_0;
      \u0275\u0275twoWayProperty("validation", ctx.validation);
      \u0275\u0275property("heading", ctx.heading())("loading", ctx.saving());
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_3_0 = ctx.settings_retry()) ? 1 : 2, tmp_3_0);
    }
  }, dependencies: [
    SpinnerComponent,
    OptionComponent,
    SelectComponent,
    FormFieldComponent,
    SettingsToggleComponent,
    FormField,
    ItemSearchFieldComponent,
    FormsModule,
    NgControlStatus,
    NgModel,
    FullscreenModalShellComponent,
    TranslatePipe
  ], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DriverFormComponent, [{
    type: Component,
    args: [{ selector: "driver-form", template: `
        <fullscreen-modal-shell
            [(validation)]="validation"
            [heading]="heading()"
            [loading]="saving()"
            (save)="submit()"
        >
            @if (settings_retry(); as retry) {
                <!-- The driver is saved. Only its settings can be saved now. -->
                <p role="alert" class="bg-base-200 rounded-sm p-4">
                    {{
                        'DRIVERS.SETTINGS_RETRY'
                            | translate
                                : { name: retry.driver.name || retry.driver.id }
                    }}
                </p>
            } @else {
                @if (!is_editing()) {
                    <label for="repos" id="repos-label">{{
                        'REPOS.SINGULAR' | translate
                    }}</label>
                    <item-search-field
                        inputId="repos"
                        role="group"
                        aria-labelledby="repos-label"
                        [placeholder]="'REPOS.SEARCH' | translate"
                        [options]="repo_list()"
                        [loading]="loading_type().includes('repository')"
                        [(ngModel)]="repo"
                        (ngModelChange)="driver.set(null); clearCommit()"
                    />
                    @if (repo()) {
                        <label for="driver" id="driver-label">{{
                            'DRIVERS.BASE' | translate
                        }}</label>
                        <item-search-field
                            inputId="driver"
                            role="group"
                            aria-labelledby="driver-label"
                            [placeholder]="'DRIVERS.SEARCH' | translate"
                            [options]="driver_list()"
                            [loading]="loading_type().includes('drivers')"
                            [(ngModel)]="driver"
                            (ngModelChange)="clearCommit()"
                        />
                    }
                }
                @if (driver()) {
                    <label
                        for="commit"
                        id="commit-label"
                        [class.error]="commit_error()"
                    >
                        {{ 'DRIVERS.COMMIT' | translate }}
                    </label>
                    <item-search-field
                        id="commit"
                        role="group"
                        aria-labelledby="commit-label"
                        [placeholder]="'DRIVERS.COMMIT_SEARCH' | translate"
                        [options]="commit_list()"
                        [loading]="loading_type().includes('commits')"
                        [ngModel]="commit()"
                        (ngModelChange)="applyDriverCommit($event)"
                    />
                    @if (commit_error()) {
                        <div class="text-error text-xs">
                            {{ 'DRIVERS.DETAILS_ERROR_1' | translate }}
                            {{ 'DRIVERS.DETAILS_ERROR_2' | translate }}
                        </div>
                    }
                }
                @if (commit() && !loading() && form.id) {
                    <div class="flex flex-col">
                        <label
                            for="driver-name"
                            [class.error]="fieldInvalid('name')"
                        >
                            {{ 'COMMON.FIELD_NAME' | translate }}
                            <span required aria-hidden="true">*</span>
                        </label>
                        <app-form-field>
                            <input
                                [placeholder]="'COMMON.FIELD_NAME' | translate"
                                id="driver-name"
                                [formField]="form.name"
                            />
                            <div error>
                                {{ 'DRIVERS.NAME_REQUIRED' | translate }}
                            </div>
                        </app-form-field>
                        <div class="flex space-x-4">
                            @if (!is_editing()) {
                                <div class="flex flex-1 flex-col">
                                    <label for="role" id="role-label">
                                        {{ 'DRIVERS.ROLE' | translate }}
                                    </label>
                                    <app-form-field>
                                        <app-select
                                            id="role"
                                            aria-labelledby="role-label"
                                            [formField]="form.role"
                                        >
                                            @for (
                                                type of role_types;
                                                track type
                                            ) {
                                                <app-option [value]="type.id">
                                                    {{ type.name | translate }}
                                                </app-option>
                                            }
                                        </app-select>
                                    </app-form-field>
                                </div>
                            }
                            <div class="flex flex-1 flex-col">
                                <label
                                    for="module-name"
                                    [class.error]="fieldInvalid('module_name')"
                                >
                                    {{ 'DRIVERS.MODULE_NAME' | translate }}
                                    <span required aria-hidden="true">*</span>
                                </label>
                                <app-form-field>
                                    <input
                                        [placeholder]="
                                            'DRIVERS.MODULE_NAME' | translate
                                        "
                                        id="module-name"
                                        spellcheck="false"
                                        autocapitalize="none"
                                        [formField]="form.module_name"
                                    />
                                    <div error>
                                        {{
                                            'DRIVERS.MODULE_NAME_REQUIRED'
                                                | translate
                                        }}
                                    </div>
                                </app-form-field>
                            </div>
                        </div>
                        <label for="description">
                            {{ 'COMMON.FIELD_DESCRIPTION' | translate }}
                        </label>
                        <app-form-field>
                            <textarea
                                [placeholder]="
                                    'COMMON.FIELD_DESCRIPTION' | translate
                                "
                                id="description"
                                [formField]="form.description"
                            ></textarea>
                        </app-form-field>
                        <label
                            for="default-uri"
                            [class.error]="fieldInvalid('default_uri')"
                        >
                            {{ 'DRIVERS.DEFAULT_URI' | translate }}
                        </label>
                        <app-form-field>
                            <input
                                [placeholder]="
                                    'DRIVERS.DEFAULT_URI' | translate
                                "
                                id="default-uri"
                                spellcheck="false"
                                autocapitalize="none"
                                [formField]="form.default_uri"
                            />
                            <div error>
                                {{ 'MODULES.URI_REQUIRED' | translate }}
                            </div>
                        </app-form-field>
                        <div class="flex items-center space-x-4">
                            <div class="flex flex-1 flex-col">
                                <label
                                    for="default-port"
                                    [class.error]="fieldInvalid('default_port')"
                                >
                                    {{ 'DRIVERS.DEFAULT_PORT' | translate }}
                                </label>
                                <app-form-field>
                                    <input
                                        type="number"
                                        [placeholder]="
                                            'DRIVERS.DEFAULT_PORT' | translate
                                        "
                                        id="default-port"
                                        [formField]="form.default_port"
                                    />
                                    <div error>
                                        {{
                                            'MODULES.PORT_REQUIRED' | translate
                                        }}
                                    </div>
                                </app-form-field>
                            </div>
                            <div class="flex flex-1 flex-col">
                                <div class="h-1 w-full"></div>
                                <settings-toggle
                                    class="w-full"
                                    [label]="
                                        'MODULES.IGNORE_CONNECTED' | translate
                                    "
                                    [formField]="form.ignore_connected"
                                />
                            </div>
                        </div>
                        <label for="alert-level" id="alert-level-label">
                            {{ 'COMMON.ALERT_LEVEL' | translate }}
                        </label>
                        <app-form-field>
                            <app-select
                                id="alert-level"
                                aria-labelledby="alert-level-label"
                                [formField]="form.alert_level"
                            >
                                @for (level of alert_levels; track level.id) {
                                    <app-option [value]="level.id">
                                        {{ level.name | translate }}
                                    </app-option>
                                }
                            </app-select>
                        </app-form-field>
                    </div>
                }
                <!-- Form fields go here -->
                @if (loading()) {
                    <div
                        class="bg-base-200 flex w-full flex-col items-center justify-center space-y-4 rounded-xl px-8 py-16"
                    >
                        <app-spinner [diameter]="32" />
                        <p>{{ loading() | translate }}</p>
                    </div>
                }
            }
        </fullscreen-modal-shell>
    `, imports: [
      SpinnerComponent,
      OptionComponent,
      SelectComponent,
      FormFieldComponent,
      TranslatePipe,
      SettingsToggleComponent,
      FormField,
      ItemSearchFieldComponent,
      FormsModule,
      FullscreenModalShellComponent
    ] }]
  }], () => [], { event: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DriverFormComponent, { className: "DriverFormComponent", filePath: "src/app/drivers/driver-form.component.ts", lineNumber: 317 });
})();

export {
  DriverFormComponent
};
//# debugId=de21d776-e524-5dd2-8b91-e943052912c8
//# sourceMappingURL=chunk-7FD7J6KG.js.map
