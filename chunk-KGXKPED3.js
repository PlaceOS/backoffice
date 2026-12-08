// src/app/common/dates.ts
function formatDateTime(time) {
  const options = {
    dateStyle: "medium",
    timeStyle: "short"
  };
  const date = new Date(time);
  try {
    const lang = document.documentElement.lang || void 0;
    return new Intl.DateTimeFormat(lang, options).format(date);
  } catch {
    return new Intl.DateTimeFormat(void 0, options).format(date);
  }
}

export {
  formatDateTime
};
//# debugId=c9169ec3-0cdb-51fe-9759-876e9d0c2517
//# sourceMappingURL=chunk-KGXKPED3.js.map
