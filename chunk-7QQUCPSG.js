import {
  isAborted,
  readError
} from "./chunk-2ULLNPDE.js";
import {
  notifyError
} from "./chunk-XCGD35EN.js";
import {
  i18n
} from "./chunk-6EUHOSCC.js";

// src/app/common/load-error.ts
function reportLoadError(empty) {
  return async (error) => {
    if (isAborted(error)) return empty;
    notifyError(
      i18n("COMMON.LOAD_ERROR", { error: await readError(error) })
    );
    return empty;
  };
}

export {
  reportLoadError
};
//# debugId=20948533-39ce-5222-9def-6305dde748cb
//# sourceMappingURL=chunk-7QQUCPSG.js.map
