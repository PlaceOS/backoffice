import {
  load
} from "./chunk-73ZIQ5ZT.js";
import {
  isValidUrl
} from "./chunk-WKU6NAJG.js";
import {
  email,
  required,
  validate
} from "./chunk-AY4XICOG.js";

// src/app/systems/systems.utilities.ts
function validateYAML(control) {
  const value = control.value || "";
  let message = "";
  try {
    load(value);
  } catch (e) {
    message = e.message;
  }
  return message ? { yaml: message } : null;
}
function hasInvalidCameraFeed(feeds) {
  return (feeds || []).some(
    ({ name, url }) => (name || url) && (!url || !isValidUrl(url))
  );
}
function cleanCameraFeeds(feeds) {
  return (feeds || []).map(({ name, url }) => ({
    name: name?.trim() || "",
    url: url?.trim() || ""
  })).filter(({ url }) => url);
}
function generateSystemFormModel(system) {
  system ||= {};
  return {
    name: system.name || "",
    display_name: system.display_name || "",
    email: system.email || "",
    code: system.code || "",
    support_url: system.support_url || "",
    timetable_url: system.timetable_url || "",
    camera_url: system.camera_url || "",
    camera_feeds: cleanCameraFeeds(system.camera_feeds || []),
    room_booking_url: system.room_booking_url || "",
    installed_ui_devices: system.installed_ui_devices || 0,
    features: system.features || [],
    security_groups: system.security_groups || [],
    capacity: system.capacity || 0,
    bookable: system.bookable || false,
    signage: system.signage || false,
    public: system.public || false,
    description: system.description || "",
    images: system.images || [],
    map_id: system.map_id || "",
    timezone: system.timezone || "",
    // `null` (not `undefined`) so signal forms materialise the field;
    // otherwise `form.zone` is undefined and its picker never renders.
    zone: null,
    zones: system.zones || []
  };
}
var applySystemFormSchema = (path) => {
  required(path.name);
  email(path.email);
  required(path.zones);
  required(path.zone, {
    when({ valueOf }) {
      return !valueOf(path.zones)?.length;
    }
  });
  for (const url_path of [
    path.support_url,
    path.timetable_url,
    path.camera_url,
    path.room_booking_url
  ]) {
    validate(
      url_path,
      ({ value }) => isValidUrl(value()) ? void 0 : { kind: "url", message: "Invalid URL" }
    );
  }
  validate(
    path.camera_feeds,
    ({ value }) => hasInvalidCameraFeed(value()) ? { kind: "url", message: "Invalid URL" } : void 0
  );
};

export {
  validateYAML,
  cleanCameraFeeds,
  generateSystemFormModel,
  applySystemFormSchema
};
//# debugId=6881771e-e55a-55c6-b585-0a8baacc93fe
//# sourceMappingURL=chunk-VBDAC2OG.js.map
