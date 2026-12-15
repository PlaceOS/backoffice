import {
  openedTabs
} from "./chunk-4DPWEEXT.js";
import {
  PlaceDebugService
} from "./chunk-HECKRJ5Z.js";
import {
  calculateModuleIndex
} from "./chunk-A5KVTJIK.js";
import {
  ActiveItemService
} from "./chunk-JGLRBVEL.js";
import {
  ItemDrafts
} from "./chunk-I7FF7CU7.js";
import {
  reportLoadError
} from "./chunk-YMSLEYPF.js";
import {
  shortModuleError
} from "./chunk-RTHU4XEB.js";
import {
  isSubsystemUser,
  querySupportSystems
} from "./chunk-3FV4IYV2.js";
import {
  describeError,
  readError
} from "./chunk-2ULLNPDE.js";
import {
  notifyError,
  notifySuccess
} from "./chunk-XCGD35EN.js";
import {
  AsyncHandler
} from "./chunk-ZQCGAG5H.js";
import {
  loadMetadataBlocks,
  newItem,
  toBody
} from "./chunk-GHADS22E.js";
import {
  waitForDialog
} from "./chunk-OTF7M54K.js";
import {
  Dialog
} from "./chunk-SPYPJVZM.js";
import {
  ControlSystem,
  Module,
  SystemTriggersUpdateParams,
  modules_exports,
  system_triggers_exports,
  systems_exports,
  triggers_exports,
  zones_exports
} from "./chunk-6SNQLZ3Q.js";
import {
  orThrow,
  orThrowPage
} from "./chunk-AWXRCAV3.js";
import {
  escapeHtml,
  unique
} from "./chunk-RLM3T7XG.js";
import {
  Service,
  computed,
  inject,
  resource,
  setClassMetadata,
  signal,
  ɵɵdefineService
} from "./chunk-SS35FG4L.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// src/app/systems/system-state.service.ts
async function selectItemModal() {
  const m = await import("./chunk-UKNNNRWM.js");
  return m.SelectItemModalComponent;
}
var SystemStateService = class _SystemStateService extends AsyncHandler {
  _state = inject(ActiveItemService);
  _drafts = inject(ItemDrafts);
  _debug = inject(PlaceDebugService);
  _dialog = inject(Dialog);
  /** Signal of the active item */
  item = computed(
    () => this._state.activeOf("systems"),
    ...ngDevMode ? [{ debugName: "item" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Settings of each encryption level of the active system */
  settings = computed(
    () => this.item()?.settings,
    ...ngDevMode ? [{ debugName: "settings" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _loading = signal(
    {},
    ...ngDevMode ? [{ debugName: "_loading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _modules = signal(
    [],
    ...ngDevMode ? [{ debugName: "_modules" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _last_module_system = "";
  // Each list reloads only after an action that changes it
  _settings_change = signal(
    0,
    ...ngDevMode ? [{ debugName: "_settings_change" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _modules_change = signal(
    0,
    ...ngDevMode ? [{ debugName: "_modules_change" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _triggers_change = signal(
    0,
    ...ngDevMode ? [{ debugName: "_triggers_change" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _system_id = computed(
    () => {
      return this.item()?.id || void 0;
    },
    ...ngDevMode ? [{ debugName: "_system_id" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Tab lists load once their tab is opened. The item gives the module and
  // zone counts, and a single row query gives the trigger count.
  _opened_tabs = openedTabs(this._system_id);
  _load_modules = computed(
    () => this._opened_tabs().has("modules"),
    ...ngDevMode ? [{ debugName: "_load_modules" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _load_zones = computed(
    () => this._opened_tabs().has("zones"),
    ...ngDevMode ? [{ debugName: "_load_zones" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _load_triggers = computed(
    () => this._opened_tabs().has("triggers"),
    ...ngDevMode ? [{ debugName: "_load_triggers" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _associated_settings = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_associated_settings" } : (
    /* istanbul ignore next */
    {}
  )), {
    params: () => ({
      item: this.item(),
      changed: this._settings_change()
    }),
    loader: async ({ params, abortSignal }) => {
      const { item } = params;
      if (!item)
        return [];
      const own_settings = this.settings() || [];
      return isSubsystemUser() ? own_settings.filter((setting) => !!setting?.id) : systems_exports.settings({ sys_id: item.id }, { signal: abortSignal }).then(orThrow).catch(() => []);
    }
  }));
  /** Signal for associated settings of the active item */
  associated_settings = computed(
    () => this._associated_settings.value() || [],
    ...ngDevMode ? [{ debugName: "associated_settings" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _counts = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_counts" } : (
    /* istanbul ignore next */
    {}
  )), {
    params: () => this.item(),
    loader: async ({ params: item }) => {
      if (!item)
        return {};
      this.setLoading("settings", true);
      try {
        const metadata_count = await loadMetadataBlocks(item.id).then((blocks) => blocks.length).catch(() => 0);
        return {
          devices: item.modules.length,
          zones: item.zones.length,
          metadata: metadata_count
        };
      } finally {
        this.setLoading("settings", false);
      }
    }
  }));
  /** Signal of the counts of the active item */
  counts = computed(
    () => __spreadProps(__spreadValues({}, this._counts.value() || { devices: 0, zones: 0, metadata: 0 }), {
      // Counted from the trigger list so it is only requested once
      triggers: this._triggers.value()?.total || 0
    }),
    ...ngDevMode ? [{ debugName: "counts" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _module_resource = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_module_resource" } : (
    /* istanbul ignore next */
    {}
  )), {
    params: () => ({
      item: this.item(),
      changed: this._modules_change(),
      load: this._load_modules()
    }),
    loader: async ({ params, abortSignal }) => {
      const { item, load } = params;
      if (!item || !load) {
        this._last_module_system = "";
        this._modules.set([]);
        return [];
      }
      if (item.id !== this._last_module_system)
        this._modules.set([]);
      this._last_module_system = item.id;
      this.setLoading("modules", true);
      try {
        const response = await modules_exports.query({
          control_system_id: item.id,
          limit: 200
        }, { signal: abortSignal }).then(orThrowPage).catch(reportLoadError({ data: [] }));
        if (abortSignal.aborted || this.item()?.id !== item.id) {
          return [];
        }
        const known_state = new Map(this._modules().map((mod) => [mod.id, mod.connected]));
        const modules = [...response.data];
        modules.forEach((_) => _.connected = known_state.get(_.id));
        modules.sort((a, b) => {
          const index_a = item.modules.indexOf(a.id) > -1 ? item.modules.indexOf(a.id) : 9999;
          const index_b = item.modules.indexOf(b.id) > -1 ? item.modules.indexOf(b.id) : 9999;
          return index_a - index_b;
        });
        this._modules.set(modules);
        return modules;
      } finally {
        if (!abortSignal.aborted)
          this.setLoading("modules", false);
      }
    }
  }));
  /** Signal for modules associated with system */
  modules = computed(
    () => {
      this._module_resource.value();
      return this._modules();
    },
    ...ngDevMode ? [{ debugName: "modules" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Signal for debug state of the active modules */
  debug_state = computed(
    () => {
      this._debug.changed();
      return this.modules().reduce((mapping, device) => {
        mapping[device.id] = this._debug.isListening(device);
        return mapping;
      }, {});
    },
    ...ngDevMode ? [{ debugName: "debug_state" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Signal for module bindings */
  module_bindings = computed(
    () => this.modules().map((mod) => `${mod.custom_name || mod.name || "Blank"}_${calculateModuleIndex(this.modules(), mod)}`),
    ...ngDevMode ? [{ debugName: "module_bindings" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _zones = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_zones" } : (
    /* istanbul ignore next */
    {}
  )), {
    params: () => ({ item: this.item(), load: this._load_zones() }),
    loader: async ({ params, abortSignal }) => {
      const { item, load } = params;
      if (!item || !load)
        return [];
      this.setLoading("zones", true);
      try {
        const response = isSubsystemUser() ? {
          // A zone the user cannot see must not hide the rest
          data: (await Promise.all(item.zones.map((id) => zones_exports.show({ id }, { signal: abortSignal }).then(orThrow).catch(() => null)))).filter((zone) => !!zone)
        } : await systems_exports.sysZones({ sys_id: item.id }, { signal: abortSignal }).then(orThrowPage).catch(reportLoadError({ data: [] }));
        const zones = [...response.data];
        zones.sort((a, b) => item.zones.indexOf(a.id) - item.zones.indexOf(b.id));
        return zones;
      } finally {
        if (!abortSignal.aborted)
          this.setLoading("zones", false);
      }
    }
  }));
  /** Signal for zones associated with system */
  zones = computed(
    () => this._zones.value() || [],
    ...ngDevMode ? [{ debugName: "zones" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _triggers = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "_triggers" } : (
    /* istanbul ignore next */
    {}
  )), {
    params: () => ({
      item: this.item(),
      changed: this._triggers_change(),
      full: this._load_triggers()
    }),
    loader: async ({ params, abortSignal }) => {
      const { item, full } = params;
      const empty = { data: [], total: 0 };
      if (!item)
        return empty;
      this.setLoading("triggers", true);
      try {
        const response = await system_triggers_exports.query(__spreadValues({ sys_id: item.id }, full ? {} : { limit: 1 }), { signal: abortSignal }).then(orThrowPage).catch(full ? reportLoadError(empty) : () => empty);
        return full ? response : __spreadProps(__spreadValues({}, empty), { total: response.total });
      } finally {
        if (!abortSignal.aborted)
          this.setLoading("triggers", false);
      }
    }
  }));
  /** Signal for triggers associated with system */
  triggers = computed(
    () => this._triggers.value()?.data || [],
    ...ngDevMode ? [{ debugName: "triggers" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Signal of loading states */
  loading = this._loading.asReadonly();
  getModules = () => this._modules();
  /** Active system. An empty object when no system is active */
  get active_item() {
    return this._state.activeOf("systems") || {};
  }
  /** Save changes to the module or zone lists of the active system. Rejects on an error */
  _saveSystem(changes) {
    const item = this.active_item;
    return systems_exports.update({
      sys_id: item.id,
      version: item.version,
      body: toBody(ControlSystem, __spreadValues(__spreadValues({}, item), changes))
    }).then(orThrow);
  }
  /**
   * Open confirmation modal for starting the active system
   */
  async startSystem() {
    const details = await this.confirm({
      title: "Start system?",
      content: `Start <strong>${escapeHtml(this.active_item.name)}</strong>?<br>All stopped modules within the system will boot up.`,
      icon: { type: "icon", class: "backoffice-controller-play" },
      confirm_text: "Start system"
    });
    if (details.reason !== "done")
      return;
    details.loading("Starting system...");
    const error = await systems_exports.start({ sys_id: this.active_item.id }).then(orThrow).then(() => null).catch((err) => {
      notifyError(`Failed to start system: ${describeError(err)}`);
      return err;
    });
    if (!error) {
      notifySuccess(`Successfully started system`);
      this.timeout("change", () => this.modulesChanged());
    }
    details.close();
  }
  /**
   * Open confirmation modal for stopping the active system
   */
  async stopSystem() {
    const details = await this.confirm({
      title: "Stop system?",
      content: `Stop <strong>${escapeHtml(this.active_item.name)}</strong>?<br>All modules will be immediately stopped regardless of any other systems they may be in.`,
      icon: { type: "icon", class: "backoffice-controller-stop" },
      confirm_text: "Stop system",
      destructive: true
    });
    if (details.reason !== "done")
      return;
    details.loading("Stopping system...");
    const error = await systems_exports.stop({ sys_id: this.active_item.id }).then(orThrow).then(() => null).catch((err) => {
      notifyError(`Failed to stop system: ${describeError(err)}`);
      return err;
    });
    if (!error) {
      notifySuccess(`Successfully stopped system`);
      this.timeout("change", () => this.modulesChanged());
    }
    details.close();
  }
  toggleModuleDebug(device) {
    if (!device)
      return;
    if (this._debug.isListening(device)) {
      this._debug.unbind(device);
    } else {
      this._debug.bind(device, `${device.custom_name || device.name || "Blank"}_${calculateModuleIndex(this._modules(), device)}`, this.active_item.id);
    }
  }
  async newModule() {
    const mod = await this._state.edit(newItem(Module, {
      control_system_id: this.active_item.id,
      control_system: {
        name: this.active_item.name,
        zone_data: []
      }
    }), {}, "modules").catch((_err) => null);
    if (!mod)
      return;
    this.joinModule(mod.id);
  }
  async editModule(device) {
    await this._state.edit(device, {}, "modules").catch((_err) => null);
    this.modulesChanged();
    this._settings_change.update((count) => count + 1);
  }
  async addModuleToSystem(device) {
    if (device.control_system_id)
      return notifyError("Logic modules cannot be added to another system");
    const item = this.item();
    const ref = this._dialog.open(await selectItemModal(), {
      data: {
        service_name: "module to system",
        query_fn: (_, signal2) => querySupportSystems({ q: _ }, { signal: signal2 }).then((resp) => resp.data.filter((_2) => _2.id !== item.id))
      }
    });
    const details = await waitForDialog(ref, "action");
    if (details?.reason !== "action")
      return ref.close();
    const system = ref.componentInstance.item;
    if (!system)
      return ref.close();
    await systems_exports.addModule({ sys_id: system.id, module_id: device.id }).then(orThrow).catch((_e) => {
      ref.close();
      notifyError(`Error adding module to system "${system.display_name || system.name}". Error: ${describeError(_e)}`);
      throw _e;
    });
    this.modulesChanged();
    ref.close();
    notifySuccess(`Successfully added module to system "${system.display_name || system.name}".`);
  }
  async selectTrigger() {
    const ref = this._dialog.open(await selectItemModal(), {
      data: {
        service_name: "Triggers",
        query_fn: (_, signal2) => triggers_exports.query({ q: _ }, { signal: signal2 }).then(orThrowPage).then((resp) => [...resp.data])
      }
    });
    const details = await waitForDialog(ref, "action");
    if (details?.reason !== "action")
      return ref.close();
    try {
      return await this.addTrigger(ref.componentInstance.item);
    } catch (err) {
      notifyError(`Error adding trigger to system. Error: ${describeError(err)}`);
    } finally {
      ref.close();
    }
  }
  async addTrigger(trigger) {
    const t = await system_triggers_exports.create({
      sys_id: this.active_item.id,
      body: {
        control_system_id: this.active_item.id,
        enabled: true,
        important: false,
        trigger_id: trigger.id
      }
    }).then(orThrow);
    this.timeout("change", () => this.triggersChanged());
    return t;
  }
  async editTrigger(trigger) {
    if (this.item() && trigger) {
      const { SystemTriggerFormComponent } = await import("./chunk-NWUELGQX.js");
      const ref = this._dialog.open(SystemTriggerFormComponent, {
        data: {
          item: trigger,
          name: "Trigger",
          external_save: true
        }
      });
      const instance = ref.componentInstance;
      const details = await waitForDialog(ref, "action");
      if (details?.reason !== "action")
        return;
      instance.loading.set("Saving trigger settings...");
      const trig = await system_triggers_exports.update({
        sys_id: this.active_item.id,
        trig_id: trigger.id,
        body: toBody(SystemTriggersUpdateParams, details.metadata)
      }).then(orThrow).catch((err) => {
        notifyError(`Error updating trigger settings. Error: ${describeError(err)}`);
        return null;
      });
      instance.loading.set("");
      ref.close();
      if (!trig)
        return trigger;
      notifySuccess(`Successfully updated trigger settings.`);
      this.timeout("change", () => this.triggersChanged());
      return trig;
    }
  }
  async removeTrigger(trigger) {
    const details = await this.confirm({
      title: `Remove trigger`,
      content: `<p>Are you sure you want remove trigger "${escapeHtml(trigger.name)}"?</p><p>Configuration will be updated <strong>immediately</strong>.</p>`,
      icon: { type: "icon", content: "delete" }
    });
    if (details.reason !== "done")
      return;
    details.loading("Removing trigger...");
    try {
      await system_triggers_exports.destroy({ sys_id: this.active_item.id, trig_id: trigger.id }).then(orThrow);
    } catch (err) {
      return notifyError(`Error removing trigger ${trigger.id} from system. Error: ${await readError(err)}`);
    } finally {
      details.close();
    }
    notifySuccess(`Successfully removed trigger from system.`);
    this.triggersChanged();
  }
  /**
   * Save a new module order for the active system, after a confirm.
   * `order` must hold the same module ids as the system.
   * Returns false when the user cancels or the save fails
   */
  async reorderModules(order) {
    const saved = this.active_item.modules;
    if (order.length !== saved.length || !saved.every((id) => order.includes(id))) {
      notifyError("The module list changed. Reload and try again.");
      return false;
    }
    const details = await this.confirm({
      title: "Change order?",
      content: `Are you sure you want to change the module priority?<br>Settings will be updated immediately for the system.`,
      icon: { type: "icon", content: "layers" }
    });
    if (details.reason !== "done")
      return false;
    details.loading("Updating module order...");
    const resp = await this._saveSystem({ modules: order }).catch((err) => {
      notifyError(`Failed to reorder system modules: ${describeError(err)}`);
      return null;
    });
    details.close();
    if (resp) {
      notifySuccess(`Successfully reordered system modules.`);
      this._state.replaceItem(resp);
    }
    return !!resp;
  }
  async sortModulesByType(alphabetical = false) {
    const modules = this._modules();
    if (modules.length < 2)
      return;
    const details = await this.confirm({
      title: "Sort modules by class?",
      content: `Are you sure you want to sort modules by class?<br>Modules with the same class name will be grouped together.`,
      icon: { type: "icon", content: "sort" }
    });
    if (details.reason !== "done")
      return;
    details.loading("Sorting modules by class...");
    let sorted_modules = [];
    if (alphabetical) {
      sorted_modules = [...modules].sort((a, b) => {
        const class_a = (a.custom_name || a.name || a.driver?.module_name || "").toLowerCase();
        const class_b = (b.custom_name || b.name || b.driver?.module_name || "").toLowerCase();
        return class_a.localeCompare(class_b);
      });
    } else {
      const processed = /* @__PURE__ */ new Set();
      for (const mod_a of modules) {
        if (processed.has(mod_a))
          continue;
        const mod_class = mod_a.custom_name || mod_a.name || mod_a.driver?.module_name || "";
        sorted_modules.push(mod_a);
        processed.add(mod_a);
        for (const mod_b of modules) {
          if (processed.has(mod_b))
            continue;
          const mod_b_class = mod_b.custom_name || mod_b.name || mod_b.driver?.module_name || "";
          if (mod_class === mod_b_class) {
            sorted_modules.push(mod_b);
            processed.add(mod_b);
          }
        }
      }
    }
    const system_ids = this.active_item.modules;
    const in_system = new Set(system_ids);
    const loaded_ids = sorted_modules.map((m) => m.id).filter((id) => in_system.has(id));
    const loaded = new Set(loaded_ids);
    const sorted_ids = [
      ...loaded_ids,
      ...system_ids.filter((id) => !loaded.has(id))
    ];
    const resp = await this._saveSystem({ modules: sorted_ids }).catch((err) => {
      notifyError(`Failed to sort system modules: ${describeError(err)}`);
      return null;
    });
    details.close();
    if (resp) {
      notifySuccess(`Successfully sorted system modules by class.`);
      if (resp)
        this._state.replaceItem(resp);
    }
  }
  /** Save a new zone order. Resolves `true` only when the server saved it */
  /**
   * Save a new zone order for the active system, after a confirm.
   * `order` must hold the same zone ids as the system.
   * Returns false when the user cancels or the save fails
   */
  async reorderZones(order) {
    const draft = this._drafts.current;
    const { id, zones: saved } = this.active_item;
    if (order.length !== saved.length || !saved.every((id2) => order.includes(id2))) {
      notifyError("The zone list changed. Reload and try again.");
      return false;
    }
    const details = await this.confirm({
      title: "Change order?",
      content: `Are you sure you want to change the zone priority?<br>Settings will be updated immediately for the system.`,
      icon: { type: "icon", content: "layers" }
    });
    if (details.reason !== "done")
      return false;
    if (draft !== this._drafts.current || id !== this.active_item.id) {
      details.close();
      return false;
    }
    details.loading("Updating zone order...");
    const resp = await this._saveSystem({ zones: order }).catch((err) => {
      notifyError(`Failed to reorder system zones: ${describeError(err)}`);
      return null;
    });
    if (draft !== this._drafts.current || id !== this.active_item.id) {
      details.close();
      return false;
    }
    if (resp) {
      notifySuccess(`Successfully reordered system zones.`);
      this._state.replaceItem(resp);
    }
    details.close();
    return !!resp;
  }
  /**
   * Associate module with the active system
   * @param id ID of the module to associate with the active system
   */
  async joinModule(id) {
    const added = await systems_exports.addModule({ sys_id: this.active_item.id, module_id: id }).then(orThrow).catch((err) => {
      notifyError(`Error adding module ${id} to system. Error: ${describeError(err)}`);
      return null;
    });
    if (!added)
      return;
    this.timeout("join", async () => {
      const system = await systems_exports.show({ sys_id: this.active_item.id }).then(orThrow);
      if (system)
        this._state.replaceItem(system);
      else
        this.changed();
      notifySuccess(`Successfully added module to system.`);
    });
  }
  /**
   * Remove associated module from the active system
   * @param id ID of the module to disassociate with the active system
   */
  async removeModule(device) {
    const details = await this.confirm({
      title: "Remove module?",
      content: `Remove ${device.custom_name || device.name || device.id} from this system?<br>If this is not used elsewhere the associated data will be removed immediately.`,
      icon: { type: "icon", content: "delete" }
    });
    if (details.reason !== "done")
      return;
    details.loading("Removing module...");
    const system = await systems_exports.removeModule({ sys_id: this.active_item.id, module_id: device.id }).then(orThrow).catch((err) => {
      notifyError(`Error removing module ${device.id} from system. Error: ${describeError(err)}`);
    });
    details.close();
    if (!system)
      return;
    this._state.replaceItem(system);
    notifySuccess(`Successfully removed module from system.`);
  }
  /**
   * Add list of zones to the system
   * @param zones List of zones to add
   * @returns Whether the zones were added
   */
  async addZones(zone_list) {
    const draft = this._drafts.current;
    const id = this.active_item.id;
    const zones = unique([
      ...this.active_item.zones,
      ...zone_list.map((_) => _.id)
    ]);
    const system = await this._saveSystem({ zones }).catch((err) => {
      notifyError(`Error adding ${zone_list.length} zone(s) to system. Error: ${describeError(err)}`);
    });
    if (!system || draft !== this._drafts.current || id !== this.active_item.id)
      return false;
    this._state.replaceItem(system);
    notifySuccess(`Successfully added zone to system.`);
    return true;
  }
  /**
   * Remove associated module from the active system
   * @param id ID of the module to disassociate with the active system
   */
  async removeZone(zone) {
    const details = await this.confirm({
      title: "Remove zone?",
      content: `<p>Are you sure you want remove zone "${escapeHtml(zone.name)}" from the system?</p>Configuration will be updated immediately.`,
      icon: { type: "icon", content: "delete" }
    });
    if (details.reason !== "done")
      return;
    const zones = this.active_item.zones.filter((z) => z !== zone.id);
    const system = await this._saveSystem({ zones }).catch((err) => {
      notifyError(`Error removing zone ${zone.id} from system. Error: ${describeError(err)}`);
    });
    details.close();
    if (!system)
      return;
    this._state.replaceItem(system);
    notifySuccess(`Successfully removed zone from system.`);
  }
  /**
   * Toggle the power state
   * @param device Module to toggle the power state
   */
  async toggleModulePower(device) {
    const method = device.running ? modules_exports.stop : modules_exports.start;
    try {
      await method({ id: device.id }).then(orThrow);
    } catch (err) {
      const message = shortModuleError(err);
      if (message)
        return notifyError(message);
      return notifyError(`Failed to ${device.running ? "stop" : "start"} module '${device.id}'.
View Error?`, "View", () => this.viewDetails(err));
    }
    notifySuccess(`Module successfully ${device.running ? "stopped" : "started"}`);
    device.running = !device.running;
    this.modulesChanged();
  }
  /** View Results of the execute */
  async viewDetails(content) {
    const { ViewResponseModalComponent } = await import("./chunk-7D2V6LS5.js");
    this._dialog.open(ViewResponseModalComponent, { data: { content } });
  }
  async confirm(data) {
    const { openConfirmModal } = await import("./chunk-JEHWABC2.js");
    return openConfirmModal(data, this._dialog);
  }
  setLoading(key, value) {
    this._loading.update((state) => __spreadProps(__spreadValues({}, state), { [key]: value }));
  }
  /** Reload the settings, module and trigger lists of the active system */
  changed() {
    this._settings_change.update((count) => count + 1);
    this.modulesChanged();
    this.triggersChanged();
  }
  modulesChanged() {
    this._modules_change.update((count) => count + 1);
  }
  triggersChanged() {
    this._triggers_change.update((count) => count + 1);
  }
  static \u0275fac = function SystemStateService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SystemStateService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineService({ token: _SystemStateService, factory: _SystemStateService.\u0275fac });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SystemStateService, [{
    type: Service
  }], null, null);
})();

export {
  SystemStateService
};
//# debugId=9ed1327e-d9f2-5abc-915a-65dc3160489c
//# sourceMappingURL=chunk-4DKESG2A.js.map
