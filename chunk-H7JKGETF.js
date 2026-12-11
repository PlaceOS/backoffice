import {
  HotkeysService
} from "./chunk-LNZW7QPO.js";
import {
  readError
} from "./chunk-2ULLNPDE.js";
import {
  notifyError,
  notifySuccess
} from "./chunk-XCGD35EN.js";
import {
  submit
} from "./chunk-L2Q22MKN.js";
import {
  i18n
} from "./chunk-6EUHOSCC.js";
import {
  cleanObject
} from "./chunk-RLM3T7XG.js";
import {
  DestroyRef,
  afterNextRender,
  inject
} from "./chunk-SS35FG4L.js";
import {
  __spreadValues
} from "./chunk-RQBZITXC.js";

// src/app/common/forms.ts
function fieldLabel(key) {
  const words = key.replace(/_/g, " ").trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}
function getInvalidSignalFields(form) {
  const value = form().value();
  return Object.keys(value).filter((key) => {
    const field = form[key];
    return typeof field === "function" && field().invalid();
  }).map(fieldLabel);
}
function mergeFormItem(item, form_value, empty = [void 0]) {
  const merged = __spreadValues(__spreadValues({}, item), form_value);
  return item.id ? cleanObject(merged, empty) : merged;
}
async function submitFormDialog(form, dialog, prefix, save, after) {
  await submit(form, async () => {
    dialog.loading.set(i18n(`${prefix}SAVING`));
    try {
      const item = await save();
      if (item === void 0) return dialog.loading.set(null);
      dialog.event.emit({ reason: "done", metadata: { item } });
      notifySuccess(i18n(`${prefix}SAVE_SUCCESS`));
      await after?.(item);
      dialog.close();
    } catch (err) {
      dialog.loading.set(null);
      notifyError(
        i18n(`${prefix}SAVE_ERROR`, { error: await readError(err) })
      );
    }
  });
  if (form().invalid()) reportInvalidForm(form);
}
function reportInvalidForm(form, extra = []) {
  notifyError(
    i18n("COMMON.INVALID_FIELDS", {
      field_list: [...getInvalidSignalFields(form), ...extra].join(", ")
    })
  );
  focusFirstInvalid(form);
}
function focusFirstInvalid(form) {
  const start = document.activeElement;
  for (const error of form().errorSummary()) {
    error.fieldTree().focusBoundControl();
    if (document.activeElement !== start) return;
  }
}
function onSaveHotkey(fn) {
  const hotkeys = inject(HotkeysService);
  const destroy_ref = inject(DestroyRef);
  afterNextRender(() => {
    const sub = hotkeys.listen(["Alt", "Shift", "KeyS"], fn);
    destroy_ref.onDestroy(() => sub?.unsubscribe());
  });
}

export {
  mergeFormItem,
  submitFormDialog,
  reportInvalidForm,
  onSaveHotkey
};
//# debugId=fb8de52d-91d7-59d5-9890-d4286c15d11a
//# sourceMappingURL=chunk-H7JKGETF.js.map
