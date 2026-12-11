import {
  signal
} from "./chunk-SS35FG4L.js";

// src/app/common/notifications.ts
var MAX_TOASTS = 3;
var TOAST_DURATION_MS = 5e3;
var next_id = 0;
var _toasts = signal(
  [],
  ...ngDevMode ? [{ debugName: "_toasts" }] : (
    /* istanbul ignore next */
    []
  )
);
var _timers = /* @__PURE__ */ new Map();
var toasts = _toasts.asReadonly();
function dismissToast(id) {
  clearTimeout(_timers.get(id));
  _timers.delete(id);
  _toasts.update((list) => list.filter((toast) => toast.id !== id));
}
function pauseToast(id) {
  clearTimeout(_timers.get(id));
  _timers.delete(id);
}
function resumeToast(id) {
  const toast = _toasts().find((item) => item.id === id);
  if (!toast || toast.type === "error" || _timers.has(id))
    return;
  _timers.set(id, setTimeout(() => dismissToast(id), TOAST_DURATION_MS));
}
function notify(type, message, action = "OK", on_action) {
  const id = next_id++;
  const toast = {
    id,
    type,
    message,
    action: action || "",
    on_action: on_action || (() => dismissToast(id))
  };
  const list = [..._toasts(), toast];
  for (const old of list.slice(0, -MAX_TOASTS))
    pauseToast(old.id);
  _toasts.set(list.slice(-MAX_TOASTS));
  resumeToast(id);
}
function notifySuccess(msg, action, on_action) {
  console.debug(msg);
  notify("success", msg, action, on_action);
}
function notifyError(msg, action, on_action) {
  console.error(msg);
  notify("error", msg, action, on_action);
}
function notifyWarn(msg, action, on_action) {
  console.warn(msg);
  notify("warn", msg, action, on_action);
}
function notifyInfo(msg, action, on_action) {
  console.info(msg);
  notify("info", msg, action, on_action);
}

export {
  toasts,
  dismissToast,
  pauseToast,
  resumeToast,
  notify,
  notifySuccess,
  notifyError,
  notifyWarn,
  notifyInfo
};
//# debugId=956ebb54-0796-54d8-b343-21c4bb0b9688
//# sourceMappingURL=chunk-XCGD35EN.js.map
