import {
  current_user
} from "./chunk-SRTXX4K5.js";
import {
  setOrganisation
} from "./chunk-XNCZCMET.js";
import {
  organisations_exports
} from "./chunk-SGELKTWT.js";
import {
  CallFailed,
  orThrowPage
} from "./chunk-WBNSBJJ6.js";
import {
  computed,
  signal
} from "./chunk-T5QDWZ72.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// src/app/common/types.ts
var EXTENSION_SECTIONS = [
  "admin",
  "systems",
  "modules",
  "zones",
  "drivers",
  "repositories",
  "triggers",
  "users",
  "domains"
];
function staticPage(data) {
  return { data, total: data.length, next_offset: null, next: null };
}
async function collectPages(response, pages_max = 1e3) {
  let page = await response;
  const data = [...page.data];
  for (let pages = 1; page.next && page.data.length; pages++) {
    if (pages >= pages_max) {
      throw new Error(
        `The list did not complete within ${pages_max} pages`
      );
    }
    const next = page.next();
    if (!next) throw new Error("The list did not move to the next page");
    page = await next;
    data.push(...page.data);
  }
  return data;
}
function mapPage(page, fn) {
  const next = page.next;
  return __spreadProps(__spreadValues({}, page), {
    data: page.data.map(fn),
    next: next ? () => next()?.then((_) => mapPage(_, fn)) ?? null : null
  });
}

// src/app/common/organisation-access.ts
var ORGANISATIONS_MAX = 5e3;
var DISCOVERY_TIMEOUT_MS = 15e3;
var storage_key = "";
var _reach = signal(
  null,
  ...ngDevMode ? [{ debugName: "_reach" }] : (
    /* istanbul ignore next */
    []
  )
);
var _organisations = signal(
  [],
  ...ngDevMode ? [{ debugName: "_organisations" }] : (
    /* istanbul ignore next */
    []
  )
);
var _selected_id = signal(
  "",
  ...ngDevMode ? [{ debugName: "_selected_id" }] : (
    /* istanbul ignore next */
    []
  )
);
var reach = _reach.asReadonly();
var organisations = _organisations.asReadonly();
var selected_organisation_id = _selected_id.asReadonly();
var tenancyAvailable = computed(
  () => !!_reach(),
  ...ngDevMode ? [{ debugName: "tenancyAvailable" }] : (
    /* istanbul ignore next */
    []
  )
);
var tenancyEnforced = computed(
  () => !!_reach()?.enforcing,
  ...ngDevMode ? [{ debugName: "tenancyEnforced" }] : (
    /* istanbul ignore next */
    []
  )
);
var isClusterReach = computed(
  () => _reach()?.reach === "cluster",
  ...ngDevMode ? [{ debugName: "isClusterReach" }] : (
    /* istanbul ignore next */
    []
  )
);
var home_organisation = computed(
  () => _reach()?.organisation || null,
  ...ngDevMode ? [{ debugName: "home_organisation" }] : (
    /* istanbul ignore next */
    []
  )
);
var home_partner = computed(
  () => _reach()?.partner || null,
  ...ngDevMode ? [{ debugName: "home_partner" }] : (
    /* istanbul ignore next */
    []
  )
);
var selectionRequired = computed(
  () => !!_reach()?.selection_required && !_selected_id(),
  ...ngDevMode ? [{ debugName: "selectionRequired" }] : (
    /* istanbul ignore next */
    []
  )
);
var hasOrganisationPicker = computed(
  () => tenancyAvailable() && _organisations().length > 1,
  ...ngDevMode ? [{ debugName: "hasOrganisationPicker" }] : (
    /* istanbul ignore next */
    []
  )
);
var canSelectAll = computed(
  () => tenancyAvailable() && !tenancyEnforced(),
  ...ngDevMode ? [{ debugName: "canSelectAll" }] : (
    /* istanbul ignore next */
    []
  )
);
var selected_organisation = computed(
  () => {
    const id = _selected_id() || (canSelectAll() ? "" : home_id());
    return _organisations().find((item) => item.id === id) || null;
  },
  ...ngDevMode ? [{ debugName: "selected_organisation" }] : (
    /* istanbul ignore next */
    []
  )
);
var home_id = computed(
  () => _reach()?.organisation?.id || "",
  ...ngDevMode ? [{ debugName: "home_id" }] : (
    /* istanbul ignore next */
    []
  )
);
function organisationName(id) {
  if (!id)
    return "";
  return _organisations().find((item) => item.id === id)?.name || "";
}
function savedOrganisationId() {
  try {
    return localStorage.getItem(storage_key) || "";
  } catch {
    return "";
  }
}
function saveOrganisation(id) {
  if (id && !_organisations().some((item) => item.id === id))
    return false;
  if (!id && !canSelectAll() && !home_id())
    return false;
  try {
    localStorage.setItem(storage_key, id);
  } catch {
    return false;
  }
  return true;
}
var app_location = {
  hash: () => location.hash,
  reload: (hash) => {
    location.hash = hash;
    location.reload();
  }
};
function switchTarget(hash) {
  const path = hash.replace(/^#?\/?/, "").split(/[?#]/)[0];
  const [section] = path.split("/");
  if (!section)
    return "#/";
  if (section === "admin")
    return `#/${path}`;
  return `#/${section}/-`;
}
function switchOrganisation(id) {
  if (id === _selected_id() || !saveOrganisation(id))
    return false;
  app_location.reload(switchTarget(app_location.hash()));
  return true;
}
function resetOrganisationAccess() {
  _reach.set(null);
  _organisations.set([]);
  _selected_id.set("");
  setOrganisation("");
}
async function loadOrganisationAccess(user) {
  storage_key = `BACKOFFICE.organisation.${user.authority_id}.${user.id}`;
  const signal2 = AbortSignal.timeout(DISCOVERY_TIMEOUT_MS);
  const result = await organisations_exports.current({ organisation_id: null }, { signal: signal2 });
  if (result.ok === false) {
    const { error } = result;
    if (error.kind === "http" && error.status === 404) {
      return resetOrganisationAccess();
    }
    throw new CallFailed(error);
  }
  const details = result.value.data;
  const list = details.organisations ?? await collectPages(organisations_exports.query({ limit: 500, organisation_id: null }, { signal: signal2 }).then(orThrowPage), ORGANISATIONS_MAX / 500);
  const sorted = list.filter((item) => !!item.id).sort((a, b) => a.name.localeCompare(b.name));
  const saved = savedOrganisationId();
  const selected = sorted.some(({ id }) => id === saved) ? saved : "";
  _organisations.set(sorted);
  _selected_id.set(selected);
  setOrganisation(selected);
  _reach.set(details);
}
function domainUpdateScope() {
  const id = _selected_id();
  return tenancyEnforced() && id ? { organisation_id: id } : {};
}
var canReconcile = computed(
  () => isClusterReach() && !!current_user()?.sys_admin,
  ...ngDevMode ? [{ debugName: "canReconcile" }] : (
    /* istanbul ignore next */
    []
  )
);
var CLUSTER_ONLY_SECTIONS = ["clusters", "brokers"];
function isClusterOnlySectionHidden(section) {
  return CLUSTER_ONLY_SECTIONS.includes(section) && tenancyEnforced() && !isClusterReach();
}

export {
  EXTENSION_SECTIONS,
  staticPage,
  collectPages,
  mapPage,
  reach,
  organisations,
  tenancyAvailable,
  tenancyEnforced,
  home_organisation,
  home_partner,
  selectionRequired,
  hasOrganisationPicker,
  canSelectAll,
  selected_organisation,
  organisationName,
  switchOrganisation,
  loadOrganisationAccess,
  domainUpdateScope,
  canReconcile,
  isClusterOnlySectionHidden
};
//# debugId=604d3b59-4deb-5d4a-9342-dbdbc536a204
//# sourceMappingURL=chunk-APPOM3BM.js.map
