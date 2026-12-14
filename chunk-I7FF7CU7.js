import {
  reportLoadError
} from "./chunk-YMSLEYPF.js";
import {
  Dialog
} from "./chunk-SPYPJVZM.js";
import {
  i18n
} from "./chunk-NH77SELP.js";
import {
  Service,
  inject,
  setClassMetadata,
  signal,
  ɵɵdefineService
} from "./chunk-SS35FG4L.js";

// src/app/common/item-drafts.ts
var ItemDraft = class {
  form = signal(
    {},
    ...ngDevMode ? [{ debugName: "form" }] : (
      /* istanbul ignore next */
      []
    )
  );
  dirty = signal(
    {},
    ...ngDevMode ? [{ debugName: "dirty" }] : (
      /* istanbul ignore next */
      []
    )
  );
  saving = signal(
    [false, false, false, false],
    ...ngDevMode ? [{ debugName: "saving" }] : (
      /* istanbul ignore next */
      []
    )
  );
  pending_zones = signal(
    [],
    ...ngDevMode ? [{ debugName: "pending_zones" }] : (
      /* istanbul ignore next */
      []
    )
  );
  zone_order = signal(
    [],
    ...ngDevMode ? [{ debugName: "zone_order" }] : (
      /* istanbul ignore next */
      []
    )
  );
  moved = {};
  confirmation;
  hasChanges() {
    return !!(Object.values(this.dirty()).some(Boolean) || this.pending_zones().length || this.zone_order().length);
  }
};
var ItemDrafts = class _ItemDrafts {
  _dialog = inject(Dialog);
  _key = "";
  _current = signal(
    new ItemDraft(),
    ...ngDevMode ? [{ debugName: "_current" }] : (
      /* istanbul ignore next */
      []
    )
  );
  get current() {
    return this._current();
  }
  /** Replace the draft only after navigation succeeds. A late save keeps its old draft. */
  select(section, id) {
    const key = JSON.stringify([section, id]);
    if (this._key === key)
      return;
    this._key = key;
    this._current.set(new ItemDraft());
  }
  async confirmDiscard() {
    if (!this.current.hasChanges())
      return true;
    const draft = this.current;
    return draft.confirmation ??= this._confirmDiscard().catch(reportLoadError(false)).finally(() => delete draft.confirmation);
  }
  async _confirmDiscard() {
    const { openConfirmModal } = await import("./chunk-JEHWABC2.js");
    const result = await openConfirmModal({
      title: i18n("COMMON.DISCARD_CHANGES"),
      content: i18n("COMMON.DISCARD_CHANGES_MSG"),
      icon: { type: "icon", content: "edit_off" },
      confirm_text: i18n("COMMON.DISCARD")
    }, this._dialog);
    if (result.reason !== "done")
      return false;
    result.close();
    return true;
  }
  static \u0275fac = function ItemDrafts_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ItemDrafts)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineService({ token: _ItemDrafts, factory: _ItemDrafts.\u0275fac });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ItemDrafts, [{
    type: Service
  }], null, null);
})();
var confirmItemChange = () => inject(ItemDrafts).confirmDiscard();

export {
  ItemDrafts,
  confirmItemChange
};
//# debugId=be7e0d65-ee5d-5ac4-ba08-a44bd407e7a4
//# sourceMappingURL=chunk-I7FF7CU7.js.map
