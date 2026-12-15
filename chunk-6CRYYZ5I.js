import {
  UserPipe
} from "./chunk-XG2UHBKE.js";
import {
  TabsComponent
} from "./chunk-XGPANFPL.js";
import {
  DateFromPipe
} from "./chunk-WIPCOUVN.js";
import {
  SettingsFieldComponent
} from "./chunk-OQTL7VNL.js";
import {
  validateYAML
} from "./chunk-CHA4OOP2.js";
import {
  dump,
  load
} from "./chunk-73ZIQ5ZT.js";
import {
  ActiveItemService
} from "./chunk-JGLRBVEL.js";
import {
  ItemDrafts
} from "./chunk-I7FF7CU7.js";
import {
  HotkeysService
} from "./chunk-LNZW7QPO.js";
import {
  SpinnerComponent
} from "./chunk-TLCQIXCX.js";
import {
  BackofficeUsersService
} from "./chunk-MNUUZ7A5.js";
import {
  readError
} from "./chunk-2ULLNPDE.js";
import {
  notifyError,
  notifySuccess
} from "./chunk-XCGD35EN.js";
import {
  AsyncHandler
} from "./chunk-ZQCGAG5H.js";
import {
  newItem,
  settingsLevels,
  toBody
} from "./chunk-GHADS22E.js";
import {
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  ɵNgNoValidate
} from "./chunk-ZLNYX3MW.js";
import {
  TranslatePipe
} from "./chunk-LOVYFBPX.js";
import {
  i18n
} from "./chunk-NH77SELP.js";
import {
  Settings,
  settings_exports
} from "./chunk-6SNQLZ3Q.js";
import {
  EncryptionLevel,
  orThrow
} from "./chunk-AWXRCAV3.js";
import {
  IconComponent
} from "./chunk-C53DEHYR.js";
import {
  TooltipDirective
} from "./chunk-TELGIODZ.js";
import {
  AsyncPipe,
  DatePipe
} from "./chunk-RICEPD7D.js";
import {
  Component,
  Input,
  Output,
  computed,
  effect,
  inject,
  input,
  linkedSignal,
  model,
  setClassMetadata,
  signal,
  untracked,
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
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-SS35FG4L.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// src/app/ui/forms/settings-form.component.ts
var _c0 = () => [];
var _c1 = () => ({ standalone: true });
function SettingsFormComponent_Conditional_4_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "icon");
    \u0275\u0275text(1, "delete_sweep");
    \u0275\u0275elementEnd();
  }
}
function SettingsFormComponent_Conditional_4_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-spinner", 6);
  }
}
function SettingsFormComponent_Conditional_4_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "icon");
    \u0275\u0275text(1, "save");
    \u0275\u0275elementEnd();
  }
}
function SettingsFormComponent_Conditional_4_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-spinner", 6);
  }
}
function SettingsFormComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "button", 5);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("click", function SettingsFormComponent_Conditional_4_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clearChanges());
    });
    \u0275\u0275conditionalCreate(3, SettingsFormComponent_Conditional_4_Conditional_3_Template, 2, 0, "icon")(4, SettingsFormComponent_Conditional_4_Conditional_4_Template, 1, 0, "app-spinner", 6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 7);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275listener("click", function SettingsFormComponent_Conditional_4_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.save(+ctx_r1.shown_option().id));
    });
    \u0275\u0275conditionalCreate(7, SettingsFormComponent_Conditional_4_Conditional_7_Template, 2, 0, "icon")(8, SettingsFormComponent_Conditional_4_Conditional_8_Template, 1, 0, "app-spinner", 6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.edited_count() <= 0)("appTooltip", \u0275\u0275pipeBind1(2, 6, "COMMON.CLEAR"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r1.saving()[ctx_r1.shown_option().id] ? 3 : 4);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r1.active_edited() || ctx_r1.has_errors() && !ctx_r1.saving()[ctx_r1.shown_option().id])("appTooltip", \u0275\u0275pipeBind1(6, 8, "COMMON.SAVE"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r1.saving()[ctx_r1.shown_option().id] ? 7 : 8);
  }
}
function SettingsFormComponent_Conditional_5_For_6_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const option_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.settingError(+option_r5.id)?.yaml, " ");
  }
}
function SettingsFormComponent_Conditional_5_For_6_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "div", 13);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "user");
    \u0275\u0275pipe(4, "async");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "code", 14);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275pipe(9, "dateFrom");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const \u0275$index_38_r6 = \u0275\u0275nextContext(2).$index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 6, \u0275\u0275pipeBind1(3, 4, ctx_r1.settings()[\u0275$index_38_r6 - 1]?.modified_by_id))?.name, " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind2(6, 8, ctx_r1.settings()[\u0275$index_38_r6 - 1]?.updated_at * 1e3 || 0, "medium"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(8, 11, "COMMON.LAST_EDIT"), ": ", \u0275\u0275pipeBind1(9, 13, ctx_r1.settings()[\u0275$index_38_r6 - 1]?.updated_at * 1e3), " ");
  }
}
function SettingsFormComponent_Conditional_5_For_6_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "settings-form-field", 10);
    \u0275\u0275controlCreate();
    \u0275\u0275listener("ngModelChange", function SettingsFormComponent_Conditional_5_For_6_Conditional_0_Template_settings_form_field_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r4);
      const option_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateSetting(+option_r5.id, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(2, SettingsFormComponent_Conditional_5_For_6_Conditional_0_Conditional_2_Template, 2, 1, "div", 11);
    \u0275\u0275conditionalCreate(3, SettingsFormComponent_Conditional_5_For_6_Conditional_0_Conditional_3_Template, 10, 15, "div", 12);
  }
  if (rf & 2) {
    const ctx_r6 = \u0275\u0275nextContext();
    const option_r5 = ctx_r6.$implicit;
    const \u0275$index_38_r6 = ctx_r6.$index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("error-border", ctx_r1.settingError(+option_r5.id));
    \u0275\u0275advance();
    \u0275\u0275property("decorations", +option_r5.id === 4 ? ctx_r1.merge_decorations() : \u0275\u0275pureFunction0(8, _c0))("ngModel", ctx_r1.settingValue(+option_r5.id))("ngModelOptions", \u0275\u0275pureFunction0(9, _c1))("readonly", !option_r5.active || ctx_r1.saving()[option_r5.id]);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.settingError(+option_r5.id) ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(option_r5.name !== "Merged" && ctx_r1.settings()[\u0275$index_38_r6 - 1]?.modified_by_id ? 3 : -1);
  }
}
function SettingsFormComponent_Conditional_5_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, SettingsFormComponent_Conditional_5_For_6_Conditional_0_Template, 4, 10);
  }
  if (rf & 2) {
    const option_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r1.encryption_level() === option_r5.id && ctx_r1.hasSetting(+option_r5.id) ? 0 : -1);
  }
}
function SettingsFormComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form")(1, "app-tabs", 8, 1);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275listener("selectedIndexChange", function SettingsFormComponent_Conditional_5_Template_app_tabs_selectedIndexChange_1_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.encryption_level.set(+ctx_r1.levels()[$event].id));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 9);
    \u0275\u0275repeaterCreate(5, SettingsFormComponent_Conditional_5_For_6_Template, 1, 1, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const tabs_r8 = \u0275\u0275reference(2);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("labels", ctx_r1.level_labels())("label", \u0275\u0275pipeBind1(3, 5, "COMMON.SETTINGS"))("selectedIndex", ctx_r1.level_index());
    \u0275\u0275advance(3);
    \u0275\u0275property("id", tabs_r8.panelId(ctx_r1.level_index()));
    \u0275\u0275attribute("aria-labelledby", tabs_r8.tabId(ctx_r1.level_index()));
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.levels());
  }
}
function SettingsFormComponent_ng_template_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-spinner", 6);
  }
}
function settingsBody(item, settings_string) {
  return toBody(Settings, __spreadProps(__spreadValues({}, item), { settings_string }));
}
var SettingsFormComponent = class _SettingsFormComponent extends AsyncHandler {
  _hotkey = inject(HotkeysService);
  _users = inject(BackofficeUsersService);
  _items = inject(ActiveItemService);
  changed = signal(
    0,
    ...ngDevMode ? [{ debugName: "changed" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** ID of the parent object */
  id = input(
    void 0,
    ...ngDevMode ? [{ debugName: "id" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** List of settings for the  */
  settings = model(
    void 0,
    ...ngDevMode ? [{ debugName: "settings" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Whether to display merged settings */
  merge = input(
    void 0,
    ...ngDevMode ? [{ debugName: "merge" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** List of settings to merge into the main settings */
  merge_settings = input(
    void 0,
    ...ngDevMode ? [{ debugName: "merge_settings" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _drafts = inject(ItemDrafts);
  get form() {
    return this._drafts.current.form;
  }
  get dirty() {
    return this._drafts.current.dirty;
  }
  get saving() {
    return this._drafts.current.saving;
  }
  _form_id;
  /** Currently displayed encryption level. `NeverDisplay + 1` shows the merged settings */
  encryption_level = signal(
    void 0,
    ...ngDevMode ? [{ debugName: "encryption_level" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Settings available to display on the UI */
  used_settings = signal(
    [],
    ...ngDevMode ? [{ debugName: "used_settings" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Index of the active settings tab */
  level_index = computed(
    () => {
      const current_level = this.encryption_level();
      const index = this.levels().findIndex((item) => item.id === current_level);
      return index >= 0 ? index : 0;
    },
    ...ngDevMode ? [{ debugName: "level_index" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** List of decorations to apply to the merge settings */
  merge_decorations = signal(
    [],
    ...ngDevMode ? [{ debugName: "merge_decorations" }] : (
      /* istanbul ignore next */
      []
    )
  );
  user = this._users.currentSignal();
  /** Whether user is admin */
  is_admin = computed(
    () => this.user().sys_admin,
    ...ngDevMode ? [{ debugName: "is_admin" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Whether user is support */
  is_support = computed(
    () => this.user().sys_admin || this.user().support,
    ...ngDevMode ? [{ debugName: "is_support" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Currently shown settings */
  shown_option = computed(
    () => {
      return this.levels().find((i) => i.id === this.encryption_level());
    },
    ...ngDevMode ? [{ debugName: "shown_option" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Whether the currently active settings have been edited */
  active_edited = computed(
    () => {
      this.changed();
      return this.used_settings() && this.used_settings()[this.encryption_level()] && this.settingDirty(this.encryption_level());
    },
    ...ngDevMode ? [{ debugName: "active_edited" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Number of settings blocks edited */
  edited_count = computed(
    () => {
      this.changed();
      let count = 0;
      for (const field in this.dirty()) {
        if (this.dirty()[field]) {
          count++;
        }
      }
      return count;
    },
    ...ngDevMode ? [{ debugName: "edited_count" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * YAML error for each form key, e.g. `settings0`.
   * Only levels whose text changed are parsed again.
   */
  _setting_errors = linkedSignal(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_setting_errors" } : (
    /* istanbul ignore next */
    {}
  )), {
    source: () => this.form(),
    computation: (form, previous) => {
      const errors = {};
      for (const key in form) {
        errors[key] = previous && previous.source[key] === form[key] ? previous.value[key] : validateYAML({ value: form[key] });
      }
      return errors;
    }
  }));
  /** Whether a settings group has errors */
  has_errors = computed(
    () => Object.values(this._setting_errors()).some(Boolean),
    ...ngDevMode ? [{ debugName: "has_errors" }] : (
      /* istanbul ignore next */
      []
    )
  );
  levels = computed(
    () => {
      const levels = [
        {
          id: EncryptionLevel.None,
          name: i18n("COMMON.SETTINGS_PLAINTEXT"),
          active: true
        },
        {
          id: EncryptionLevel.Support,
          name: i18n("COMMON.SETTINGS_SUPPORT"),
          active: this.is_support()
        },
        {
          id: EncryptionLevel.Admin,
          name: i18n("COMMON.SETTINGS_ADMIN"),
          active: this.is_admin()
        },
        {
          id: EncryptionLevel.NeverDisplay,
          name: i18n("COMMON.SETTINGS_ENCRYPTED"),
          active: this.is_admin()
        }
      ];
      if (this.merge()) {
        levels.unshift({
          id: EncryptionLevel.NeverDisplay + 1,
          name: i18n("COMMON.SETTINGS_MERGED")
        });
      }
      return levels;
    },
    ...ngDevMode ? [{ debugName: "levels" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Tab label of each level. A `*` marks a level with unsaved changes */
  level_labels = computed(
    () => this.levels().map(({ id, name }) => id !== EncryptionLevel.NeverDisplay + 1 && this.settingDirty(+id) ? `${name} *` : name),
    ...ngDevMode ? [{ debugName: "level_labels" }] : (
      /* istanbul ignore next */
      []
    )
  );
  constructor() {
    super();
    effect(() => {
      this.encryption_level.set(this.merge() ? EncryptionLevel.NeverDisplay + 1 : EncryptionLevel.None);
    });
    effect(() => {
      if (this.merge_settings() !== void 0) {
        this.timeout("update_merge", () => this._reloadForm(), 50);
      }
    });
    effect(() => {
      if (this.settings()) {
        untracked(() => this._reloadForm());
      }
    });
  }
  type(level) {
    switch (level) {
      case EncryptionLevel.None:
        return i18n("COMMON.SETTINGS_PLAINTEXT");
      case EncryptionLevel.Support:
        return i18n("COMMON.SETTINGS_SUPPORT");
      case EncryptionLevel.Admin:
        return i18n("COMMON.SETTINGS_ADMIN");
    }
    return i18n("COMMON.SETTINGS_ENCRYPTED");
  }
  hasSetting(level) {
    return `settings${level}` in this.form();
  }
  settingValue(level) {
    return this.form()[`settings${level}`] || "";
  }
  settingDirty(level) {
    return !!this.dirty()[`settings${level}`];
  }
  settingError(level) {
    return this._setting_errors()[`settings${level}`] ?? null;
  }
  updateSetting(level, value) {
    const key = `settings${level}`;
    this.form.update((form) => __spreadProps(__spreadValues({}, form), { [key]: value }));
    this.dirty.update((dirty) => __spreadProps(__spreadValues({}, dirty), { [key]: true }));
    this.changed.set(Date.now());
  }
  ngOnInit() {
    this.subscription("save_all", this._hotkey.listen(["Alt", "Shift", "KeyA"], () => this.saveAll()));
    this.subscription("clear_all", this._hotkey.listen(["Alt", "Shift", "KeyC"], () => this.clearChanges()));
  }
  /** Save changes to the given setting level */
  save(level) {
    const item = this.used_settings()[level];
    if (!item || this.saving()[level])
      return;
    if (this._hasMaskedValues(level)) {
      return notifyError(i18n("COMMON.SETTINGS_MASKED_ERROR"));
    }
    if (!this._canSave(level))
      return;
    const draft = this._drafts.current;
    this._setSaving(level, true);
    const details = settingsBody(item, this.settingValue(level));
    (item.id ? settings_exports.update({ id: item.id, body: details }).then(orThrow) : settings_exports.create({ body: details }).then(orThrow)).then((new_settings) => {
      if (draft !== this._drafts.current)
        return;
      this._setSaving(level, false);
      if (this.settingValue(level) === details.settings_string)
        this._clearDirty([level]);
      this._setSettings(level, new_settings);
      notifySuccess(i18n("COMMON.SETTINGS_SAVE_SUCCESS", {
        type: this.type(level)
      }));
    }, async (err) => {
      if (draft !== this._drafts.current)
        return;
      this._setSaving(level, false);
      notifyError(i18n("COMMON.SETTINGS_SAVE_ERROR", {
        error: await readError(err)
      }));
    });
  }
  /** Save all changed settings levels that the user can edit */
  saveAll() {
    if (this.has_errors())
      return notifyError("Some of the settings are invalid");
    const promises = [];
    const saved_levels = [];
    const draft = this._drafts.current;
    const submitted = this.form();
    for (let i = 0; i < EncryptionLevel.NeverDisplay + 1; i++) {
      if (this.settingDirty(i) && this._hasMaskedValues(i)) {
        notifyError(i18n("COMMON.SETTINGS_MASKED_ERROR"));
      }
      const item = this.used_settings()[i];
      if (!item || this.saving()[i] || !this._canSave(i))
        continue;
      this._setSaving(i, true);
      saved_levels.push(i);
      const details = settingsBody(item, this.settingValue(i));
      promises.push(item.id ? settings_exports.update({ id: item.id, body: details }).then(orThrow) : settings_exports.create({ body: details }).then(orThrow));
    }
    if (promises.length) {
      Promise.allSettled(promises).then(async (results) => {
        if (draft !== this._drafts.current)
          return;
        const saved = saved_levels.filter((level, index) => results[index].status === "fulfilled" && this.settingValue(level) === submitted[`settings${level}`]);
        this._clearDirty(saved);
        results.forEach((result, index) => {
          this._setSaving(saved_levels[index], false);
          if (result.status === "fulfilled")
            this._setSettings(saved_levels[index], result.value);
        });
        const failed = results.find((result) => result.status === "rejected");
        if (!failed) {
          notifySuccess(i18n("COMMON.SETTINGS_SAVE_SUCCESS_ALL"));
          return;
        }
        notifyError(i18n("COMMON.SETTINGS_SAVE_ERROR", {
          error: await readError(failed.reason)
        }));
      });
    }
  }
  /** Whether the level has changes the user is allowed to save */
  _canSave(level) {
    const option = this.levels().find((i) => i.id === level);
    return !!option?.active && this.settingDirty(level) && !this._hasMaskedValues(level);
  }
  /** Whether encrypted settings still hold masked placeholder values */
  _hasMaskedValues(level) {
    return level === EncryptionLevel.NeverDisplay && this.settingValue(level).includes(`<${i18n("COMMON.SETTINGS_MASKED")}>`);
  }
  _setSaving(level, state) {
    this.saving.update((values) => values.map((value, index) => index === level ? state : value));
  }
  _setSettings(level, new_settings) {
    this.settings.update((s) => {
      const next = [...s || []];
      next[level] = new_settings;
      return next;
    });
    this._items.updateSettings(level, new_settings);
  }
  /** Discard all unsaved changes */
  clearChanges() {
    this.dirty.set({});
    this._reloadForm();
  }
  /**
   * Reload the form from the saved settings. Unsaved edits are kept, unless
   * the settings now belong to a different item.
   */
  _reloadForm() {
    if (this._form_id !== void 0 && this._form_id !== this.id())
      this.dirty.set({});
    this._form_id = this.id();
    this.used_settings.set(this._processSettings(this.settings() || []));
    const used = this.used_settings();
    const form = this.form();
    const dirty = this.dirty();
    const next = {};
    for (let i = 0; i <= EncryptionLevel.NeverDisplay + 1; i++) {
      const key = `settings${i}`;
      next[key] = dirty[key] ? form[key] : used[i]?.settings_string;
    }
    this.form.set(next);
    this.changed.set(Date.now());
  }
  _clearDirty(levels) {
    this.dirty.update((dirty) => {
      const next = __spreadValues({}, dirty);
      for (const level of levels)
        delete next[`settings${level}`];
      return next;
    });
  }
  _processSettings(settings) {
    if (!settings.length)
      return [];
    const processed_settings = settingsLevels(settings).map((setting) => this._processSetting(setting));
    processed_settings.push(this.merge() ? this._generateMergedSettings(processed_settings) : settings[3]);
    return processed_settings;
  }
  /** Mask a level that the user cannot see. `setting` comes from `settingsLevels`, so it has `keys` */
  _processSetting(setting) {
    if (setting.encryption_level === EncryptionLevel.Admin && !this.is_admin() || setting.encryption_level === EncryptionLevel.Support && !this.is_support() || setting.encryption_level === EncryptionLevel.NeverDisplay) {
      const obj = {};
      for (const key of setting.keys) {
        obj[key] = `<${i18n("COMMON.SETTINGS_MASKED")}>`;
      }
      const settings_string = setting.keys.length ? dump(obj) : "";
      return newItem(Settings, __spreadProps(__spreadValues({}, setting), {
        parent_id: this.id(),
        settings_string
      }));
    }
    return newItem(Settings, __spreadProps(__spreadValues({}, setting), { parent_id: this.id() }));
  }
  /** Genereate merged settings from all available settings */
  _generateMergedSettings(settings = []) {
    const merge_settings = this.merge_settings()?.filter((item) => item.parent_id !== this.id()) || [];
    const local_settings = (settings || []).map((item) => {
      let obj = {};
      try {
        obj = load(item.settings_string) || {};
      } catch {
        for (const key of item.keys) {
          obj[key] = `<${i18n("COMMON.SETTINGS_MASKED")}>`;
        }
      }
      return obj;
    });
    const remote_settings = merge_settings.map((item) => {
      let obj = {};
      try {
        obj = load(item.settings_string) || {};
      } catch {
        for (const key of item.keys ?? []) {
          obj[key] = `<${i18n("COMMON.SETTINGS_MASKED")}>`;
        }
      }
      return obj;
    });
    const merged_settings = remote_settings.concat(local_settings).reduce((m, i) => __spreadValues(__spreadValues({}, m), i), {});
    const settings_string = Object.keys(merged_settings).length ? dump(merged_settings) : "";
    this.merge_decorations.set(this._decorationForSettings(settings_string, merge_settings.concat(settings), remote_settings.concat(local_settings)));
    return newItem(Settings, {
      id: "merged",
      settings_string,
      parent_id: this.id(),
      keys: Object.keys(merged_settings)
    });
  }
  _decorationForSettings(display, settings, setting_maps) {
    const decorations = {};
    for (let i = 0; i < settings.length; i++) {
      const type = Math.max(-1, i - (settings.length - 4));
      this._decorationsForObject(decorations, setting_maps[i], display, settings[i], type);
    }
    return Object.keys(decorations).map((i) => decorations[i]);
  }
  _decorationsForObject(decorations, obj, display, settings, type, prefix = "", level = 0) {
    for (const key in obj) {
      if (key in obj) {
        const field = `${prefix}${key}`;
        decorations[field] = {
          options: {
            linesDecorationsClassName: `${MAPPING_CLASS[type + 1]}-margin`,
            inlineClassName: MAPPING_CLASS[type + 1],
            hoverMessage: {
              value: this._generateHoverMessage(type, settings),
              isTrusted: true
            }
          },
          range: calcRangeOfStringInText(`${whiteSpace(level * 2)}${key}:`, display, level * 2)
        };
        const value = obj[key];
        if (typeof value === "object" && value !== null) {
          this._decorationsForObject(decorations, value, display, settings, type, `${field}.`, level + 1);
        }
      }
    }
  }
  _generateHoverMessage(type, settings) {
    if (type === -1) {
      return i18n("COMMON.SETTINGS_INHERITED", {
        parent: settings.parent_id,
        path: itemUrl(settings.parent_id),
        type: this.type(settings.encryption_level)
      });
    } else {
      return i18n("COMMON.SETTINGS_LOCAL", {
        type: this.type(settings.encryption_level)
      });
    }
  }
  static \u0275fac = function SettingsFormComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SettingsFormComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SettingsFormComponent, selectors: [["a-settings-form"]], inputs: { id: [1, "id"], settings: [1, "settings"], merge: [1, "merge"], merge_settings: [1, "merge_settings"] }, outputs: { settings: "settingsChange" }, features: [\u0275\u0275InheritDefinitionFeature], decls: 8, vars: 5, consts: [["spinner", ""], ["tabs", ""], [1, "bg-base-200", "mb-2", "flex", "h-14", "w-full", "items-center", "justify-between", "rounded-sm", "p-2", "text-lg", "font-medium"], [1, "px-2"], [1, "flex", "items-center", "space-x-2", "text-base"], ["icon", "", "default", "", "error", "", "ripple", "", 3, "click", "disabled", "appTooltip"], ["diameter", "32"], ["icon", "", "default", "", "ripple", "", 3, "click", "disabled", "appTooltip"], [1, "border-base-300", "border-x", "border-t", 3, "selectedIndexChange", "labels", "label", "selectedIndex"], ["role", "tabpanel", 3, "id"], [3, "ngModelChange", "decorations", "ngModel", "ngModelOptions", "readonly"], [1, "error-display"], [1, "border-base-300", "mb-4", "flex", "items-center", "justify-between", "space-x-2", "border-x", "border-b", "border-gray-300", "p-1"], [1, "pl-2", "text-xs"], [1, "text-xs", 3, "appTooltip"]], template: function SettingsFormComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "header", 2)(1, "h3", 3);
      \u0275\u0275text(2);
      \u0275\u0275pipe(3, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(4, SettingsFormComponent_Conditional_4_Template, 9, 10, "div", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(5, SettingsFormComponent_Conditional_5_Template, 7, 7, "form");
      \u0275\u0275template(6, SettingsFormComponent_ng_template_6_Template, 1, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "COMMON.SETTINGS"));
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.active_edited() ? 4 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.used_settings() && ctx.used_settings().length ? 5 : -1);
    }
  }, dependencies: [
    SpinnerComponent,
    TooltipDirective,
    SettingsFieldComponent,
    TabsComponent,
    FormsModule,
    \u0275NgNoValidate,
    NgControlStatus,
    NgControlStatusGroup,
    NgModel,
    NgForm,
    IconComponent,
    TranslatePipe,
    DateFromPipe,
    UserPipe,
    AsyncPipe,
    DatePipe
  ], styles: ["\n.settings[_ngcontent-%COMP%] {\n  position: relative;\n  width: calc(100vw - 29em);\n  height: calc(100dvh - 32em);\n}\n@media screen and (max-width: 640px) {\n  .settings[_ngcontent-%COMP%] {\n    width: calc(100vw - 3em);\n  }\n}\n.error-border[_ngcontent-%COMP%] {\n  border: 2px solid var(--%NS%error);\n}\n.error-display[_ngcontent-%COMP%] {\n  color: #fff;\n  background-color: var(--%NS%error);\n  white-space: pre-wrap;\n  margin: 0 0.5em 0.5em;\n  padding: 0.5em;\n  border-radius: 0 0 4px 4px;\n  font-family: var(--%NS%mono-font);\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1);\n}\n.off-screen[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 110vw;\n}\n/*# sourceMappingURL=settings-form.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SettingsFormComponent, [{
    type: Component,
    args: [{ selector: "a-settings-form", template: `
        <header
            class="bg-base-200 mb-2 flex h-14 w-full items-center justify-between rounded-sm p-2 text-lg font-medium"
        >
            <h3 class="px-2">{{ 'COMMON.SETTINGS' | translate }}</h3>
            @if (active_edited()) {
                <div class="flex items-center space-x-2 text-base">
                    <button
                        icon
                        default
                        error
                        ripple
                        [disabled]="edited_count() <= 0"
                        [appTooltip]="'COMMON.CLEAR' | translate"
                        (click)="clearChanges()"
                    >
                        @if (!saving()[shown_option().id]) {
                            <icon>delete_sweep</icon>
                        } @else {
                            <app-spinner diameter="32" />
                        }
                    </button>
                    <button
                        icon
                        default
                        ripple
                        [disabled]="
                            !active_edited() ||
                            (has_errors() && !saving()[shown_option().id])
                        "
                        [appTooltip]="'COMMON.SAVE' | translate"
                        (click)="save(+shown_option().id)"
                    >
                        @if (!saving()[shown_option().id]) {
                            <icon>save</icon>
                        } @else {
                            <app-spinner diameter="32" />
                        }
                    </button>
                </div>
            }
        </header>
        @if (used_settings() && used_settings().length) {
            <form>
                <app-tabs
                    #tabs
                    class="border-base-300 border-x border-t"
                    [labels]="level_labels()"
                    [label]="'COMMON.SETTINGS' | translate"
                    [selectedIndex]="level_index()"
                    (selectedIndexChange)="
                        encryption_level.set(+levels()[$event].id)
                    "
                />
                <div
                    role="tabpanel"
                    [id]="tabs.panelId(level_index())"
                    [attr.aria-labelledby]="tabs.tabId(level_index())"
                >
                    @for (option of levels(); track $index; let i = $index) {
                        @if (
                            encryption_level() === option.id &&
                            hasSetting(+option.id)
                        ) {
                            <div
                                [class.error-border]="settingError(+option.id)"
                            >
                                <settings-form-field
                                    [decorations]="
                                        +option.id === 4
                                            ? merge_decorations()
                                            : []
                                    "
                                    [ngModel]="settingValue(+option.id)"
                                    (ngModelChange)="
                                        updateSetting(+option.id, $event)
                                    "
                                    [ngModelOptions]="{ standalone: true }"
                                    [readonly]="
                                        !option.active ||
                                        this.saving()[option.id]
                                    "
                                />
                            </div>
                            @if (settingError(+option.id)) {
                                <div class="error-display">
                                    {{ settingError(+option.id)?.yaml }}
                                </div>
                            }
                            @if (
                                option.name !== 'Merged' &&
                                settings()[i - 1]?.modified_by_id
                            ) {
                                <div
                                    class="border-base-300 mb-4 flex items-center justify-between space-x-2 border-x border-b border-gray-300 p-1"
                                >
                                    <div class="pl-2 text-xs">
                                        {{
                                            (
                                                settings()[i - 1]
                                                    ?.modified_by_id
                                                | user
                                                | async
                                            )?.name
                                        }}
                                    </div>
                                    <code
                                        class="text-xs"
                                        [appTooltip]="
                                            settings()[i - 1]?.updated_at *
                                                1000 || 0 | date: 'medium'
                                        "
                                    >
                                        {{ 'COMMON.LAST_EDIT' | translate }}:
                                        {{
                                            settings()[i - 1]?.updated_at * 1000
                                                | dateFrom
                                        }}
                                    </code>
                                </div>
                            }
                        }
                    }
                </div>
            </form>
        }
        <ng-template #spinner>
            <app-spinner diameter="32" />
        </ng-template>
    `, imports: [
      SpinnerComponent,
      TooltipDirective,
      TranslatePipe,
      DateFromPipe,
      SettingsFieldComponent,
      TabsComponent,
      FormsModule,
      IconComponent,
      UserPipe,
      AsyncPipe,
      DatePipe
    ], styles: ["/* angular:styles/component:css;d33643196615b00b;/home/runner/work/backoffice/backoffice/src/app/ui/forms/settings-form.component.ts */\n.settings {\n  position: relative;\n  width: calc(100vw - 29em);\n  height: calc(100dvh - 32em);\n}\n@media screen and (max-width: 640px) {\n  .settings {\n    width: calc(100vw - 3em);\n  }\n}\n.error-border {\n  border: 2px solid var(--error);\n}\n.error-display {\n  color: #fff;\n  background-color: var(--error);\n  white-space: pre-wrap;\n  margin: 0 0.5em 0.5em;\n  padding: 0.5em;\n  border-radius: 0 0 4px 4px;\n  font-family: var(--mono-font);\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1);\n}\n.off-screen {\n  position: absolute;\n  left: 110vw;\n}\n/*# sourceMappingURL=settings-form.component.css.map */\n"] }]
  }], () => [], { id: [{ type: Input, args: [{ isSignal: true, alias: "id", required: false }] }], settings: [{ type: Input, args: [{ isSignal: true, alias: "settings", required: false }] }, { type: Output, args: ["settingsChange"] }], merge: [{ type: Input, args: [{ isSignal: true, alias: "merge", required: false }] }], merge_settings: [{ type: Input, args: [{ isSignal: true, alias: "merge_settings", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SettingsFormComponent, { className: "SettingsFormComponent", filePath: "src/app/ui/forms/settings-form.component.ts", lineNumber: 233 });
})();
var MAPPING_CLASS = [
  "external-setting",
  "encryption-none",
  "encryption-support",
  "encryption-admin",
  "encryption-hide"
];
function whiteSpace(char_len) {
  return new Array(char_len).fill(" ").join("");
}
function itemUrl(id) {
  const path = `${location.origin}${location.pathname}`.replace(/\/$/g, "");
  if (id.indexOf("sys-") === 0) {
    return `${path}/#/systems/${id}/about`;
  } else if (id.indexOf("mod-") === 0) {
    return `${path}/#/modules/${id}/about`;
  } else if (id.indexOf("zone-") === 0) {
    return `${path}/#/zones/${id}/about`;
  } else if (id.indexOf("driver-") === 0) {
    return `${path}/#/drivers/${id}/about`;
  }
  return "";
}
function calcRangeOfStringInText(find, in_text, index = 0) {
  const lines = in_text.split("\n");
  let line = "";
  let line_number = 0;
  for (line of lines) {
    line_number++;
    if (line.indexOf(find) === 0) {
      break;
    }
  }
  return {
    startColumn: index + 1,
    startLineNumber: line_number,
    endColumn: find.length,
    endLineNumber: line_number
  };
}

export {
  SettingsFormComponent
};
//# debugId=aebcf982-9634-5e14-9b01-27dcb10d32ec
//# sourceMappingURL=chunk-6CRYYZ5I.js.map
