import {
  notifyError,
  notifySuccess
} from "./chunk-PFBYCF3F.js";
import {
  i18n
} from "./chunk-ZSDF5GJ3.js";

// src/app/common/clipboard.ts
async function copyText(text, message) {
  try {
    await navigator.clipboard.writeText(text);
    notifySuccess(message);
    return true;
  } catch {
    notifyError(i18n("COMMON.COPY_ERROR"));
    return false;
  }
}

export {
  copyText
};
//# debugId=4d06d454-cc91-5747-b043-6de810974a82
//# sourceMappingURL=chunk-SYS5IYB6.js.map
