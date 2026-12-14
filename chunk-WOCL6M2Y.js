import {
  brokers_exports,
  domains_exports,
  edges_exports,
  modules_exports,
  repositories_exports,
  systems_exports,
  triggers_exports,
  users_exports,
  zones_exports
} from "./chunk-6SNQLZ3Q.js";
import {
  orThrow
} from "./chunk-AWXRCAV3.js";
import {
  Pipe,
  setClassMetadata,
  ɵɵdefinePipe
} from "./chunk-SS35FG4L.js";
import {
  __spreadValues
} from "./chunk-RQBZITXC.js";

// src/app/ui/pipes/resource-name.pipe.ts
var MAX_REQUESTS = 6;
var NAMES = /* @__PURE__ */ new Map();
var NO_NAME = Promise.resolve("");
var active = 0;
var waiting = [];
async function limit(request) {
  if (active >= MAX_REQUESTS)
    await new Promise((r) => waiting.push(r));
  else
    active++;
  try {
    return await request();
  } finally {
    const next = waiting.pop();
    if (next)
      next();
    else
      active--;
  }
}
function fetchName(id, type, organisation_id) {
  const scope = { organisation_id };
  switch (type) {
    case "authority":
      return domains_exports.show(__spreadValues({ id }, scope)).then(orThrow).then((item) => item.name || "");
    case "zone":
      return zones_exports.show(__spreadValues({ id }, scope)).then(orThrow).then((item) => item.display_name || item.name || "");
    case "sys":
      return systems_exports.show(__spreadValues({ sys_id: id }, scope)).then(orThrow).then((item) => item.name || "");
    case "mod":
      return modules_exports.show(__spreadValues({ id }, scope)).then(orThrow).then((item) => item.custom_name || item.name || "");
    case "trigger":
      return triggers_exports.show(__spreadValues({ id }, scope)).then(orThrow).then((item) => item.name || "");
    case "edge":
      return edges_exports.show(__spreadValues({ id }, scope)).then(orThrow).then((item) => item.name || "");
    case "repository":
      return repositories_exports.show(__spreadValues({ id }, scope)).then(orThrow).then((item) => item.name || "");
    case "user":
      return users_exports.show(__spreadValues({ id }, scope)).then(orThrow).then((item) => item.name || "");
    case "broker":
      return brokers_exports.show(__spreadValues({ id }, scope)).then(orThrow).then((item) => item.name || "");
    default:
      return Promise.resolve("");
  }
}
var ResourceNamePipe = class _ResourceNamePipe {
  transform(id, type, organisation_id) {
    if (!id || !type)
      return NO_NAME;
    const key = `${type}|${id}|${organisation_id}`;
    let name = NAMES.get(key);
    if (!name) {
      name = limit(() => fetchName(id, type, organisation_id)).catch(() => "").finally(() => NAMES.delete(key));
      NAMES.set(key, name);
    }
    return name;
  }
  static \u0275fac = function ResourceNamePipe_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ResourceNamePipe)();
  };
  static \u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "resourceName", type: _ResourceNamePipe, pure: true });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ResourceNamePipe, [{
    type: Pipe,
    args: [{
      name: "resourceName"
    }]
  }], null, null);
})();

export {
  ResourceNamePipe
};
//# debugId=6d16ed93-cf6c-5262-a00e-1c90dec21db4
//# sourceMappingURL=chunk-WOCL6M2Y.js.map
