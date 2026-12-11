// src/app/common/search-index.ts
var RELOAD_DELAY_MS = 500;
var MAX_LOADS = 8;
function listShows(list, change) {
  if (!change) return true;
  const item = list.find(({ id }) => id === change.id);
  if (change.removed) return !item;
  return !!item && (change.updated_at == null || item.updated_at === change.updated_at);
}
async function loadUntilShown(load, shows) {
  let value = await load();
  for (let count = 1; count < MAX_LOADS && !shows(value); count++) {
    await new Promise((resolve) => setTimeout(resolve, RELOAD_DELAY_MS));
    value = await load();
  }
  return value;
}

export {
  listShows,
  loadUntilShown
};
//# debugId=a629f03c-3660-5835-9add-b2f8644bf250
//# sourceMappingURL=chunk-6NKZILYR.js.map
