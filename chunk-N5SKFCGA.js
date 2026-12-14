import {
  RelativeTimeComponent
} from "./chunk-54TCXXWL.js";
import "./chunk-WIPCOUVN.js";
import "./chunk-S2SB26WJ.js";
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
  reportLoadError
} from "./chunk-YMSLEYPF.js";
import {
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
import "./chunk-TLCQIXCX.js";
import "./chunk-EBMIEMLI.js";
import {
  ProgressBarComponent
} from "./chunk-4CE4BPPS.js";
import {
  readError
} from "./chunk-2ULLNPDE.js";
import "./chunk-3LEOF4YV.js";
import {
  notifyError,
  notifySuccess
} from "./chunk-XCGD35EN.js";
import "./chunk-ZQCGAG5H.js";
import {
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
  required,
  submit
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
  Storage,
  storages_exports
} from "./chunk-6SNQLZ3Q.js";
import {
  orThrow,
  orThrowPage
} from "./chunk-AWXRCAV3.js";
import {
  cleanObject,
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
import "./chunk-RICEPD7D.js";
import {
  Component,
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
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction6,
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
import {
  __objRest,
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// src/app/admin/storage/storage.fn.ts
function queryStorage(query_params = {}) {
  return storages_exports.query(query_params).then(orThrowPage);
}
function updateStorage(id, form_data) {
  return storages_exports.update({ id, body: toBody(Storage, form_data) }).then(orThrow);
}
function saveStorage(item) {
  const data = cleanObject(__spreadValues({}, item), ["", void 0, null]);
  return item.id ? updateStorage(item.id, data) : addStorage(data);
}
function addStorage(form_data) {
  return storages_exports.create({ body: toBody(Storage, form_data) }).then(orThrow);
}
function removeStorage(id) {
  return storages_exports.destroy({ id }).then(orThrow);
}

// src/app/admin/storage/storage-provider-modal.component.ts
function StorageProviderModalComponent_For_69_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ext_r1 = ctx.$implicit;
    \u0275\u0275property("value", ext_r1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ext_r1, " ");
  }
}
function StorageProviderModalComponent_For_78_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-option", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const mime_r2 = ctx.$implicit;
    \u0275\u0275property("value", mime_r2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", mime_r2, " ");
  }
}
var StorageProviderModalComponent = class _StorageProviderModalComponent {
  _data = inject(DIALOG_DATA);
  _dialog_ref = inject(DialogRef);
  ALLOWED_FILE_EXTENSIONS = [
    "png",
    "webp",
    "bmp",
    "jpg",
    "jpeg",
    "gif",
    "svg",
    "txt",
    "csv",
    "tsv",
    "pdf",
    "tif",
    "tiff",
    "mp3",
    "ogg",
    "rar",
    "zip",
    "mp4",
    "webm"
  ].sort((a, b) => a.localeCompare(b));
  ALLOWED_MIME_TYPES = [
    "image/png",
    "image/webp",
    "image/bmp",
    "image/jpeg",
    "image/gif",
    "image/svg+xml",
    "text/plain",
    "text/csv",
    "application/pdf",
    "image/tiff",
    "audio/mpeg",
    "audio/ogg",
    "application/vnd.rar",
    "application/zip",
    "video/mp4",
    "video/webm"
  ].sort((a, b) => a.localeCompare(b));
  storage = this._data.item;
  formModel = signal(
    {
      id: this._data.item?.id || "",
      authority_id: this._data.domain || "",
      storage_type: this._data.item?.storage_type || "s3",
      bucket_name: this._data.item?.bucket_name || "",
      region: this._data.item?.region || "",
      access_key: this._data.item?.access_key || "",
      access_secret: "",
      endpoint: this._data.item?.endpoint || "",
      ext_filter: [...this._data.item?.ext_filter || []],
      mime_filter: [...this._data.item?.mime_filter || []],
      is_default: this._data.item?.is_default || false
    },
    ...ngDevMode ? [{ debugName: "formModel" }] : (
      /* istanbul ignore next */
      []
    )
  );
  form = form(this.formModel, (path) => {
    required(path.storage_type);
    required(path.bucket_name);
    required(path.region);
    required(path.access_key);
    required(path.access_secret, {
      when: () => !this._data.item?.id
    });
  });
  validation = signal(
    "",
    ...ngDevMode ? [{ debugName: "validation" }] : (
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
  async save() {
    await submit(this.form, async () => void 0);
    if (this.form().invalid())
      return this.validation.set(reportInvalidForm(this.form));
    this.loading.set("Saving storage provider...");
    const _a = this.formModel(), { access_secret } = _a, model = __objRest(_a, ["access_secret"]);
    const details = model.id && !access_secret ? model : __spreadProps(__spreadValues({}, model), { access_secret });
    try {
      await saveStorage(details);
    } catch (err) {
      return notifyError(`${i18n("ADMIN.STORAGE_SAVE_ERROR")} Error: ${await readError(err)}`);
    } finally {
      this.loading.set("");
    }
    notifySuccess(i18n("ADMIN.STORAGE_SAVE_SUCCESS"));
    this._dialog_ref.close();
  }
  static \u0275fac = function StorageProviderModalComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StorageProviderModalComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StorageProviderModalComponent, selectors: [["storage-provider-modal"]], decls: 82, vars: 73, consts: [[3, "validationChange", "save", "validation", "heading", "loading"], [1, "w-full", 3, "submit"], [1, "flex", "flex-col"], ["for", "storage-type", "id", "storage-type-label"], ["id", "storage-type", "aria-labelledby", "storage-type-label", "placeholder", "None", 3, "formField"], ["value", "s3"], ["value", "azure"], [1, "flex", "space-x-2"], [1, "flex", "flex-1", "flex-col"], ["for", "bucket-name"], ["id", "bucket-name", 3, "formField", "placeholder"], ["error", ""], ["for", "region"], ["id", "region", 3, "formField", "placeholder"], ["for", "access-key"], ["id", "access-key", 3, "formField", "placeholder"], ["for", "access-secret"], ["id", "access-secret", 3, "formField", "placeholder"], ["for", "endpoint"], ["id", "endpoint", 3, "formField", "placeholder"], ["for", "extensions", "id", "extensions-label"], ["id", "extensions", "aria-labelledby", "extensions-label", 3, "formField", "placeholder", "multiple"], [3, "value"], ["for", "mime-types", "id", "mime-types-label"], ["id", "mime-types", "aria-labelledby", "mime-types-label", 3, "formField", "placeholder", "multiple"], [3, "formField"]], template: function StorageProviderModalComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "fullscreen-modal-shell", 0);
      \u0275\u0275pipe(1, "translate");
      \u0275\u0275twoWayListener("validationChange", function StorageProviderModalComponent_Template_fullscreen_modal_shell_validationChange_0_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.validation, $event) || (ctx.validation = $event);
        return $event;
      });
      \u0275\u0275listener("save", function StorageProviderModalComponent_Template_fullscreen_modal_shell_save_0_listener() {
        return ctx.save();
      });
      \u0275\u0275elementStart(2, "form", 1);
      \u0275\u0275listener("submit", function StorageProviderModalComponent_Template_form_submit_2_listener($event) {
        return $event.preventDefault();
      });
      \u0275\u0275elementStart(3, "div", 2)(4, "label", 3);
      \u0275\u0275text(5, "Storage Type");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "app-form-field")(7, "app-select", 4);
      \u0275\u0275controlCreate();
      \u0275\u0275elementStart(8, "app-option", 5);
      \u0275\u0275text(9, "Amazon S3");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "app-option", 6);
      \u0275\u0275text(11, "Microsoft Azure");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(12, "div", 7)(13, "div", 8)(14, "label", 9);
      \u0275\u0275text(15);
      \u0275\u0275pipe(16, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "app-form-field")(18, "input", 10);
      \u0275\u0275pipe(19, "translate");
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "div", 11);
      \u0275\u0275text(21);
      \u0275\u0275pipe(22, "translate");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(23, "div", 8)(24, "label", 12);
      \u0275\u0275text(25);
      \u0275\u0275pipe(26, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "app-form-field")(28, "input", 13);
      \u0275\u0275pipe(29, "translate");
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "div", 11);
      \u0275\u0275text(31);
      \u0275\u0275pipe(32, "translate");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(33, "div", 7)(34, "div", 8)(35, "label", 14);
      \u0275\u0275text(36);
      \u0275\u0275pipe(37, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "app-form-field")(39, "input", 15);
      \u0275\u0275pipe(40, "translate");
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "div", 11);
      \u0275\u0275text(42);
      \u0275\u0275pipe(43, "translate");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(44, "div", 8)(45, "label", 16);
      \u0275\u0275text(46);
      \u0275\u0275pipe(47, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(48, "app-form-field")(49, "input", 17);
      \u0275\u0275pipe(50, "translate");
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(51, "div", 11);
      \u0275\u0275text(52);
      \u0275\u0275pipe(53, "translate");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(54, "div", 2)(55, "label", 18);
      \u0275\u0275text(56);
      \u0275\u0275pipe(57, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(58, "app-form-field")(59, "input", 19);
      \u0275\u0275pipe(60, "translate");
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(61, "div", 2)(62, "label", 20);
      \u0275\u0275text(63);
      \u0275\u0275pipe(64, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(65, "app-form-field")(66, "app-select", 21);
      \u0275\u0275pipe(67, "translate");
      \u0275\u0275controlCreate();
      \u0275\u0275repeaterCreate(68, StorageProviderModalComponent_For_69_Template, 2, 2, "app-option", 22, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(70, "div", 2)(71, "label", 23);
      \u0275\u0275text(72);
      \u0275\u0275pipe(73, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(74, "app-form-field")(75, "app-select", 24);
      \u0275\u0275pipe(76, "translate");
      \u0275\u0275controlCreate();
      \u0275\u0275repeaterCreate(77, StorageProviderModalComponent_For_78_Template, 2, 2, "app-option", 22, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(79, "settings-toggle", 25);
      \u0275\u0275controlCreate();
      \u0275\u0275text(80);
      \u0275\u0275pipe(81, "translate");
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275twoWayProperty("validation", ctx.validation);
      \u0275\u0275property("heading", \u0275\u0275pipeBind1(1, 33, ctx.storage?.id ? "ADMIN.STORAGE_EDIT" : "ADMIN.STORAGE_NEW"))("loading", ctx.loading());
      \u0275\u0275advance(7);
      \u0275\u0275property("formField", ctx.form.storage_type);
      \u0275\u0275control();
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 35, "ADMIN.STORAGE_BUCKET_NAME_LABEL"));
      \u0275\u0275advance(3);
      \u0275\u0275property("formField", ctx.form.bucket_name)("placeholder", \u0275\u0275pipeBind1(19, 37, "ADMIN.STORAGE_BUCKET_NAME_LABEL"));
      \u0275\u0275control();
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(22, 39, "ADMIN.STORAGE_BUCKET_NAME_REQUIRED"), " ");
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(26, 41, "ADMIN.STORAGE_REGION_LABEL"));
      \u0275\u0275advance(3);
      \u0275\u0275property("formField", ctx.form.region)("placeholder", \u0275\u0275pipeBind1(29, 43, "ADMIN.STORAGE_REGION_LABEL"));
      \u0275\u0275control();
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(32, 45, "ADMIN.STORAGE_REGION_REQUIRED"), " ");
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(37, 47, "ADMIN.STORAGE_ACCESS_KEY_LABEL"));
      \u0275\u0275advance(3);
      \u0275\u0275property("formField", ctx.form.access_key)("placeholder", \u0275\u0275pipeBind1(40, 49, "ADMIN.STORAGE_ACCESS_KEY_LABEL"));
      \u0275\u0275control();
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(43, 51, "ADMIN.STORAGE_ACCESS_KEY_REQUIRED"), " ");
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(47, 53, "ADMIN.STORAGE_SECRET_LABEL"));
      \u0275\u0275advance(3);
      \u0275\u0275property("formField", ctx.form.access_secret)("placeholder", \u0275\u0275pipeBind1(50, 55, "ADMIN.STORAGE_SECRET_LABEL"));
      \u0275\u0275control();
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(53, 57, "ADMIN.STORAGE_ACCESS_KEY_REQUIRED"), " ");
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(57, 59, "ADMIN.STORAGE_ENDPOINT_LABEL"));
      \u0275\u0275advance(3);
      \u0275\u0275property("formField", ctx.form.endpoint)("placeholder", \u0275\u0275pipeBind1(60, 61, "ADMIN.STORAGE_ENDPOINT_LABEL"));
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(64, 63, "ADMIN.STORAGE_ALLOWED_EXTENSIONS_LABEL"));
      \u0275\u0275advance(3);
      \u0275\u0275property("formField", ctx.form.ext_filter)("placeholder", \u0275\u0275pipeBind1(67, 65, "ADMIN.STORAGE_ALLOW_ALL_EXTENSIONS"))("multiple", true);
      \u0275\u0275control();
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.ALLOWED_FILE_EXTENSIONS);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(73, 67, "ADMIN.STORAGE_ALLOWED_MIME_LABEL"));
      \u0275\u0275advance(3);
      \u0275\u0275property("formField", ctx.form.mime_filter)("placeholder", \u0275\u0275pipeBind1(76, 69, "ADMIN.STORAGE_ALLOW_ALL_MIME"))("multiple", true);
      \u0275\u0275control();
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.ALLOWED_MIME_TYPES);
      \u0275\u0275advance(2);
      \u0275\u0275property("formField", ctx.form.is_default);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(81, 71, "ADMIN.STORAGE_IS_DEFAULT_LABEL"));
    }
  }, dependencies: [
    OptionComponent,
    SelectComponent,
    FormFieldComponent,
    FullscreenModalShellComponent,
    SettingsToggleComponent,
    FormField,
    TranslatePipe
  ], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StorageProviderModalComponent, [{
    type: Component,
    args: [{ selector: "storage-provider-modal", template: `
        <fullscreen-modal-shell
            [(validation)]="validation"
            [heading]="
                (storage?.id ? 'ADMIN.STORAGE_EDIT' : 'ADMIN.STORAGE_NEW')
                    | translate
            "
            [loading]="loading()"
            (save)="save()"
        >
            <form class="w-full" (submit)="$event.preventDefault()">
                <div class="flex flex-col">
                    <label for="storage-type" id="storage-type-label"
                        >Storage Type</label
                    >
                    <app-form-field>
                        <app-select
                            id="storage-type"
                            aria-labelledby="storage-type-label"
                            [formField]="form.storage_type"
                            placeholder="None"
                        >
                            <app-option value="s3">Amazon S3</app-option>
                            <app-option value="azure"
                                >Microsoft Azure</app-option
                            >
                        </app-select>
                    </app-form-field>
                </div>
                <div class="flex space-x-2">
                    <div class="flex flex-1 flex-col">
                        <label for="bucket-name">{{
                            'ADMIN.STORAGE_BUCKET_NAME_LABEL' | translate
                        }}</label>
                        <app-form-field>
                            <input
                                id="bucket-name"
                                [formField]="form.bucket_name"
                                [placeholder]="
                                    'ADMIN.STORAGE_BUCKET_NAME_LABEL'
                                        | translate
                                "
                            />
                            <div error>
                                {{
                                    'ADMIN.STORAGE_BUCKET_NAME_REQUIRED'
                                        | translate
                                }}
                            </div>
                        </app-form-field>
                    </div>
                    <div class="flex flex-1 flex-col">
                        <label for="region">{{
                            'ADMIN.STORAGE_REGION_LABEL' | translate
                        }}</label>
                        <app-form-field>
                            <input
                                id="region"
                                [formField]="form.region"
                                [placeholder]="
                                    'ADMIN.STORAGE_REGION_LABEL' | translate
                                "
                            />
                            <div error>
                                {{
                                    'ADMIN.STORAGE_REGION_REQUIRED' | translate
                                }}
                            </div>
                        </app-form-field>
                    </div>
                </div>
                <div class="flex space-x-2">
                    <div class="flex flex-1 flex-col">
                        <label for="access-key">{{
                            'ADMIN.STORAGE_ACCESS_KEY_LABEL' | translate
                        }}</label>
                        <app-form-field>
                            <input
                                id="access-key"
                                [formField]="form.access_key"
                                [placeholder]="
                                    'ADMIN.STORAGE_ACCESS_KEY_LABEL' | translate
                                "
                            />
                            <div error>
                                {{
                                    'ADMIN.STORAGE_ACCESS_KEY_REQUIRED'
                                        | translate
                                }}
                            </div>
                        </app-form-field>
                    </div>
                    <div class="flex flex-1 flex-col">
                        <label for="access-secret">{{
                            'ADMIN.STORAGE_SECRET_LABEL' | translate
                        }}</label>
                        <app-form-field>
                            <input
                                id="access-secret"
                                [formField]="form.access_secret"
                                [placeholder]="
                                    'ADMIN.STORAGE_SECRET_LABEL' | translate
                                "
                            />
                            <div error>
                                {{
                                    'ADMIN.STORAGE_ACCESS_KEY_REQUIRED'
                                        | translate
                                }}
                            </div>
                        </app-form-field>
                    </div>
                </div>
                <div class="flex flex-col">
                    <label for="endpoint">{{
                        'ADMIN.STORAGE_ENDPOINT_LABEL' | translate
                    }}</label>
                    <app-form-field>
                        <input
                            id="endpoint"
                            [formField]="form.endpoint"
                            [placeholder]="
                                'ADMIN.STORAGE_ENDPOINT_LABEL' | translate
                            "
                        />
                    </app-form-field>
                </div>
                <div class="flex flex-col">
                    <label for="extensions" id="extensions-label">{{
                        'ADMIN.STORAGE_ALLOWED_EXTENSIONS_LABEL' | translate
                    }}</label>
                    <app-form-field>
                        <app-select
                            id="extensions"
                            aria-labelledby="extensions-label"
                            [formField]="form.ext_filter"
                            [placeholder]="
                                'ADMIN.STORAGE_ALLOW_ALL_EXTENSIONS' | translate
                            "
                            [multiple]="true"
                        >
                            @for (ext of ALLOWED_FILE_EXTENSIONS; track ext) {
                                <app-option [value]="ext">
                                    {{ ext }}
                                </app-option>
                            }
                        </app-select>
                    </app-form-field>
                </div>
                <div class="flex flex-col">
                    <label for="mime-types" id="mime-types-label">{{
                        'ADMIN.STORAGE_ALLOWED_MIME_LABEL' | translate
                    }}</label>
                    <app-form-field>
                        <app-select
                            id="mime-types"
                            aria-labelledby="mime-types-label"
                            [formField]="form.mime_filter"
                            [placeholder]="
                                'ADMIN.STORAGE_ALLOW_ALL_MIME' | translate
                            "
                            [multiple]="true"
                        >
                            @for (mime of ALLOWED_MIME_TYPES; track mime) {
                                <app-option [value]="mime">
                                    {{ mime }}
                                </app-option>
                            }
                        </app-select>
                    </app-form-field>
                </div>
                <settings-toggle [formField]="form.is_default">{{
                    'ADMIN.STORAGE_IS_DEFAULT_LABEL' | translate
                }}</settings-toggle>
            </form>
        </fullscreen-modal-shell>
    `, imports: [
      OptionComponent,
      SelectComponent,
      FormFieldComponent,
      FullscreenModalShellComponent,
      SettingsToggleComponent,
      TranslatePipe,
      FormField
    ] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StorageProviderModalComponent, { className: "StorageProviderModalComponent", filePath: "src/app/admin/storage/storage-provider-modal.component.ts", lineNumber: 206 });
})();

// src/app/admin/storage/storage.component.ts
var _c0 = (a0, a1) => ({ key: "name", sticky: "start", name: a0, content: a1 });
var _c1 = (a0, a1) => ({ key: "storage_type", name: a0, content: a1, size: "6rem" });
var _c2 = (a0, a1) => ({ key: "region", priority: 2, name: a0, content: a1 });
var _c3 = (a0, a1) => ({ key: "updated_at", priority: 3, name: a0, content: a1, size: "10rem" });
var _c4 = (a0, a1) => ({ key: "is_default", priority: 1, name: a0, content: a1, size: "5.5rem" });
var _c5 = (a0, a1) => ({ key: "actions", sticky: "end", name: a0, hide_name: true, content: a1, size: "6.5rem", sortable: false });
var _c6 = (a0, a1, a2, a3, a4, a5) => [a0, a1, a2, a3, a4, a5];
var _c7 = (a0) => ({ item: a0 });
function StorageComponent_ng_template_22_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 17);
    \u0275\u0275text(1, "Any Domain");
    \u0275\u0275elementEnd();
  }
}
function StorageComponent_ng_template_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "div", 16);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, StorageComponent_ng_template_22_Conditional_3_Template, 2, 0, "span", 17);
    \u0275\u0275elementStart(4, "div", 18);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r1 = ctx.row;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", row_r1.domain?.name || row_r1.authority_id, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(!row_r1.domain?.name && !row_r1.authority_id ? 3 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", row_r1.authority_id, " ");
  }
}
function StorageComponent_ng_template_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19)(1, "span", 20);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const data_r2 = ctx.data;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(data_r2);
  }
}
function StorageComponent_ng_template_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r3 = ctx.data;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(data_r3);
  }
}
function StorageComponent_ng_template_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275element(1, "app-relative-time", 23);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r4 = ctx.data;
    \u0275\u0275advance();
    \u0275\u0275property("time", +data_r4 * 1e3);
  }
}
function StorageComponent_ng_template_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 24);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r5 = ctx.data;
    \u0275\u0275attribute("status-pill", data_r5 ? "success" : "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, data_r5 ? "COMMON.TRUE" : "COMMON.FALSE"), " ");
  }
}
function StorageComponent_ng_template_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 25)(1, "button", 26);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275listener("click", function StorageComponent_ng_template_32_Template_button_click_1_listener() {
      const row_r7 = \u0275\u0275restoreView(_r6).row;
      const ctx_r7 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r7.edit(row_r7));
    });
    \u0275\u0275elementStart(4, "icon");
    \u0275\u0275text(5, "edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 27);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275listener("click", function StorageComponent_ng_template_32_Template_button_click_6_listener() {
      const row_r7 = \u0275\u0275restoreView(_r6).row;
      const ctx_r7 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r7.remove(row_r7));
    });
    \u0275\u0275elementStart(9, "icon");
    \u0275\u0275text(10, "delete");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const row_r7 = ctx.row;
    \u0275\u0275advance();
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(2, 4, "ADMIN.STORAGE_EDIT"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(3, 6, "ADMIN.STORAGE_EDIT") + ": " + (row_r7.domain?.name || row_r7.authority_id));
    \u0275\u0275advance(5);
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(7, 8, "ADMIN.STORAGE_REMOVE"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(8, 10, "ADMIN.STORAGE_REMOVE") + ": " + (row_r7.domain?.name || row_r7.authority_id));
  }
}
var StorageComponent = class _StorageComponent {
  _dialog = inject(Dialog);
  _admin_data = inject(AdminDataService);
  loading = signal(
    "",
    ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  store_list = signal(
    [],
    ...ngDevMode ? [{ debugName: "store_list" }] : (
      /* istanbul ignore next */
      []
    )
  );
  domain_list = this._admin_data.domain_list;
  domain = this._admin_data.selectedDomain("storage");
  storage_list = computed(
    () => {
      const stores = this.store_list();
      return stores.map((store) => __spreadProps(__spreadValues({}, store), {
        domain: this.domain_list().find((d) => d.id === store.authority_id)
      }));
    },
    ...ngDevMode ? [{ debugName: "storage_list" }] : (
      /* istanbul ignore next */
      []
    )
  );
  async ngOnInit() {
    this.loading.set("Loading domains...");
    await this._admin_data.loadDomains();
    this.loadStorage();
    this.loading.set("");
  }
  edit(item) {
    const ref = this._dialog.open(StorageProviderModalComponent, {
      data: { item, domain: this.domain()?.id }
    });
    ref.closed.subscribe(() => this.loadStorage());
  }
  async remove(item) {
    const removed = await confirmAndRun(this._dialog, {
      title: i18n("ADMIN.STORAGE_REMOVE_TITLE"),
      content: i18n("ADMIN.STORAGE_REMOVE_MSG", {
        type: escapeHtml(item.storage_type),
        name: escapeHtml(item.bucket_name)
      }),
      icon: { content: "delete_forever" }
    }, {
      loading: i18n("ADMIN.STORAGE_REMOVE_LOADING"),
      action: () => removeStorage(item.id),
      error: (reason) => `Failed to remove storage provider. Error: ${reason}`
    });
    if (removed)
      this.loadStorage();
  }
  async loadStorage() {
    this.loading.set("Loading storage...");
    const { data } = await queryStorage({
      auth_id: this.domain()?.id
    }).catch(reportLoadError({ data: [] }));
    this.store_list.set(data);
    this.loading.set("");
  }
  static \u0275fac = function StorageComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StorageComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StorageComponent, selectors: [["app-storage"]], decls: 34, vars: 57, consts: [["name_template", ""], ["type_template", ""], ["code_template", ""], ["date_from_template", ""], ["bool_template", ""], ["actions_template", ""], [1, "flex", "h-full", "w-full", "flex-col"], [1, "my-4", "flex", "items-center", "justify-between", "space-x-2", "px-4"], [1, "text-2xl"], [1, "flex", "items-center", "space-x-2"], ["key", "storage", "all", "", "field_class", "h-12", 3, "changed"], ["icon", "", "default", "", "ripple", "", 1, "text-xl", 3, "click", "appTooltip"], [1, "h-1/2", "w-full", "flex-1", "overflow-auto", "px-4"], ["mode", "indeterminate", 1, "w-full"], [1, "block", "text-sm", 3, "data", "columns", "sortable", "empty_message"], [1, "flex", "flex-col", "px-4", "py-2"], [1, "font-medium"], [1, "opacity-60"], [1, "font-mono", "text-xs", "opacity-60"], [1, "px-4"], ["tag", ""], [1, "px-4", "py-3", "font-mono", "text-xs"], [1, "px-4", "py-3"], [3, "time"], [1, "ml-4"], [1, "mx-auto", "flex", "items-center", "gap-1", "px-2", "py-1"], ["icon", "", "default", "", "ripple", "", 3, "click", "appTooltip"], ["icon", "", "default", "", "error", "", "ripple", "", 3, "click", "appTooltip"]], template: function StorageComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 6)(1, "div", 7)(2, "h2", 8);
      \u0275\u0275text(3);
      \u0275\u0275pipe(4, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div", 9)(6, "admin-domain-select", 10);
      \u0275\u0275listener("changed", function StorageComponent_Template_admin_domain_select_changed_6_listener() {
        return ctx.loadStorage();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "button", 11);
      \u0275\u0275pipe(8, "translate");
      \u0275\u0275pipe(9, "translate");
      \u0275\u0275listener("click", function StorageComponent_Template_button_click_7_listener() {
        return ctx.edit();
      });
      \u0275\u0275elementStart(10, "icon");
      \u0275\u0275text(11, "add");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(12, "div", 12);
      \u0275\u0275element(13, "app-progress-bar", 13)(14, "simple-table", 14);
      \u0275\u0275pipe(15, "translate");
      \u0275\u0275pipe(16, "translate");
      \u0275\u0275pipe(17, "translate");
      \u0275\u0275pipe(18, "translate");
      \u0275\u0275pipe(19, "translate");
      \u0275\u0275pipe(20, "translate");
      \u0275\u0275pipe(21, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(22, StorageComponent_ng_template_22_Template, 6, 3, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(24, StorageComponent_ng_template_24_Template, 3, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(26, StorageComponent_ng_template_26_Template, 2, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(28, StorageComponent_ng_template_28_Template, 2, 1, "ng-template", null, 3, \u0275\u0275templateRefExtractor)(30, StorageComponent_ng_template_30_Template, 3, 4, "ng-template", null, 4, \u0275\u0275templateRefExtractor)(32, StorageComponent_ng_template_32_Template, 11, 12, "ng-template", null, 5, \u0275\u0275templateRefExtractor);
    }
    if (rf & 2) {
      const name_template_r9 = \u0275\u0275reference(23);
      const type_template_r10 = \u0275\u0275reference(25);
      const code_template_r11 = \u0275\u0275reference(27);
      const date_from_template_r12 = \u0275\u0275reference(29);
      const bool_template_r13 = \u0275\u0275reference(31);
      const actions_template_r14 = \u0275\u0275reference(33);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 9, "ADMIN.STORAGE_HEADER"), " ");
      \u0275\u0275advance(4);
      \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(8, 11, "ADMIN.STORAGE_ADD"));
      \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(9, 13, "ADMIN.STORAGE_ADD"));
      \u0275\u0275advance(6);
      \u0275\u0275classProp("invisible", !ctx.loading());
      \u0275\u0275advance();
      \u0275\u0275property("data", ctx.storage_list())("columns", \u0275\u0275pureFunction6(48, _c6, \u0275\u0275pureFunction2(30, _c0, \u0275\u0275pipeBind1(15, 15, "DOMAINS.SINGULAR"), name_template_r9), \u0275\u0275pureFunction2(33, _c1, \u0275\u0275pipeBind1(16, 17, "ADMIN.STORAGE_FIELD_TYPE"), type_template_r10), \u0275\u0275pureFunction2(36, _c2, \u0275\u0275pipeBind1(17, 19, "ADMIN.STORAGE_FIELD_REGION"), code_template_r11), \u0275\u0275pureFunction2(39, _c3, \u0275\u0275pipeBind1(18, 21, "COMMON.UPDATED_AT"), date_from_template_r12), \u0275\u0275pureFunction2(42, _c4, \u0275\u0275pipeBind1(19, 23, "ADMIN.STORAGE_FIELD_DEFAULT"), bool_template_r13), \u0275\u0275pureFunction2(45, _c5, \u0275\u0275pipeBind1(20, 25, "COMMON.ACTIONS"), actions_template_r14)))("sortable", true)("empty_message", \u0275\u0275pipeBind2(21, 27, "ADMIN.STORAGE_LIST_EMPTY", \u0275\u0275pureFunction1(55, _c7, ctx.domain() ? "selected" : "any")));
    }
  }, dependencies: [
    RelativeTimeComponent,
    ProgressBarComponent,
    TooltipDirective,
    AdminDomainSelectComponent,
    IconComponent,
    SimpleTableComponent,
    TranslatePipe
  ], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StorageComponent, [{
    type: Component,
    args: [{ selector: "app-storage", template: `
        <div class="flex h-full w-full flex-col">
            <div class="my-4 flex items-center justify-between space-x-2 px-4">
                <h2 class="text-2xl">
                    {{ 'ADMIN.STORAGE_HEADER' | translate }}
                </h2>
                <div class="flex items-center space-x-2">
                    <admin-domain-select
                        key="storage"
                        all
                        field_class="h-12"
                        (changed)="loadStorage()"
                    />
                    <button
                        icon
                        default
                        ripple
                        class="text-xl"
                        (click)="edit()"
                        [appTooltip]="'ADMIN.STORAGE_ADD' | translate"
                        [attr.aria-label]="'ADMIN.STORAGE_ADD' | translate"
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
                    [data]="storage_list()"
                    [columns]="[
                        {
                            key: 'name',
                            sticky: 'start',
                            name: 'DOMAINS.SINGULAR' | translate,
                            content: name_template,
                        },
                        {
                            key: 'storage_type',
                            name: 'ADMIN.STORAGE_FIELD_TYPE' | translate,
                            content: type_template,
                            size: '6rem',
                        },
                        {
                            key: 'region',
                            priority: 2,
                            name: 'ADMIN.STORAGE_FIELD_REGION' | translate,
                            content: code_template,
                        },
                        {
                            key: 'updated_at',
                            priority: 3,
                            name: 'COMMON.UPDATED_AT' | translate,
                            content: date_from_template,
                            size: '10rem',
                        },
                        {
                            key: 'is_default',
                            priority: 1,
                            name: 'ADMIN.STORAGE_FIELD_DEFAULT' | translate,
                            content: bool_template,
                            size: '5.5rem',
                        },
                        {
                            key: 'actions',
                            sticky: 'end',
                            name: 'COMMON.ACTIONS' | translate,
                            hide_name: true,
                            content: actions_template,
                            size: '6.5rem',
                            sortable: false,
                        },
                    ]"
                    [sortable]="true"
                    [empty_message]="
                        'ADMIN.STORAGE_LIST_EMPTY'
                            | translate
                                : {
                                      item: domain() ? 'selected' : 'any',
                                  }
                    "
                />
            </div>
        </div>
        <ng-template #name_template let-row="row">
            <div class="flex flex-col px-4 py-2">
                <div class="font-medium">
                    {{ row.domain?.name || row.authority_id }}
                </div>
                @if (!row.domain?.name && !row.authority_id) {
                    <span class="opacity-60">Any Domain</span>
                }
                <div class="font-mono text-xs opacity-60">
                    {{ row.authority_id }}
                </div>
            </div>
        </ng-template>
        <ng-template #type_template let-data="data">
            <div class="px-4">
                <span tag>{{ data }}</span>
            </div>
        </ng-template>
        <ng-template #code_template let-data="data">
            <div class="px-4 py-3 font-mono text-xs">{{ data }}</div>
        </ng-template>
        <ng-template #date_from_template let-data="data">
            <div class="px-4 py-3">
                <app-relative-time [time]="+data * 1000" />
            </div>
        </ng-template>
        <ng-template #bool_template let-data="data">
            <span class="ml-4" [attr.status-pill]="data ? 'success' : ''">
                {{ (data ? 'COMMON.TRUE' : 'COMMON.FALSE') | translate }}
            </span>
        </ng-template>
        <ng-template #actions_template let-row="row">
            <div class="mx-auto flex items-center gap-1 px-2 py-1">
                <button
                    icon
                    default
                    ripple
                    [appTooltip]="'ADMIN.STORAGE_EDIT' | translate"
                    [attr.aria-label]="
                        ('ADMIN.STORAGE_EDIT' | translate) +
                        ': ' +
                        (row.domain?.name || row.authority_id)
                    "
                    (click)="edit(row)"
                >
                    <icon>edit</icon>
                </button>
                <button
                    icon
                    default
                    error
                    ripple
                    [appTooltip]="'ADMIN.STORAGE_REMOVE' | translate"
                    [attr.aria-label]="
                        ('ADMIN.STORAGE_REMOVE' | translate) +
                        ': ' +
                        (row.domain?.name || row.authority_id)
                    "
                    (click)="remove(row)"
                >
                    <icon>delete</icon>
                </button>
            </div>
        </ng-template>
    `, imports: [
      RelativeTimeComponent,
      ProgressBarComponent,
      TooltipDirective,
      AdminDomainSelectComponent,
      IconComponent,
      TranslatePipe,
      SimpleTableComponent
    ] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StorageComponent, { className: "StorageComponent", filePath: "src/app/admin/storage/storage.component.ts", lineNumber: 185 });
})();
export {
  StorageComponent
};
//# debugId=12fc5bcc-ad91-52a5-8086-ce2359cb82aa
//# sourceMappingURL=chunk-N5SKFCGA.js.map
