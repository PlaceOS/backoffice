import {
  isAborted,
  readError
} from "./chunk-TCQX5TOL.js";
import {
  notifyError
} from "./chunk-PFBYCF3F.js";
import {
  i18n
} from "./chunk-BLBVFKTN.js";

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
//# sourceMappingURL=chunk-7WIPG6L4.js.map
