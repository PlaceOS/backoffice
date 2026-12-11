import {
  ResourceNamePipe
} from "./chunk-UKN5I7VV.js";
import {
  organisationName
} from "./chunk-7IWEKDQ7.js";
import {
  httpError,
  readError
} from "./chunk-2ULLNPDE.js";
import {
  RouterLink,
  RouterModule
} from "./chunk-3LEOF4YV.js";
import {
  TranslatePipe
} from "./chunk-GKLOLKFG.js";
import {
  UtilsReconciliationPreview,
  reconciliation_exports
} from "./chunk-6SNQLZ3Q.js";
import {
  orThrow,
  orThrowPage,
  parseResponse
} from "./chunk-AWXRCAV3.js";
import {
  IconComponent
} from "./chunk-C53DEHYR.js";
import {
  AsyncPipe
} from "./chunk-RICEPD7D.js";
import {
  Component,
  Input,
  Service,
  computed,
  input,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵdefineService,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵpipeBind3,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction3,
  ɵɵpureFunction4,
  ɵɵreadContextLet,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵstoreLet,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-SS35FG4L.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// src/app/admin/reconciliation/reconciliation-utilities.ts
function resourceRoute(type, id) {
  if (!type || !id) return null;
  const section = {
    authority: "domains",
    zone: "zones",
    sys: "systems",
    mod: "modules",
    trigger: "triggers"
  };
  if (section[type]) return ["/", section[type], id];
  if (type === "edge") return ["/admin", "edge", id];
  if (type === "broker") return ["/admin", "brokers"];
  return null;
}
function resourceTypeKey(type) {
  return `RECONCILIATION.TYPE_${(type || "unknown").toUpperCase()}`;
}
function ownerName(id) {
  if (!id) return "";
  return organisationName(id) || id;
}

// src/app/admin/reconciliation/reconciliation-changes.component.ts
var _c0 = (a0) => ({ count: a0 });
var _c1 = (a0) => ["/domains", a0];
var _c2 = (a0, a1, a2, a3) => ({ users: a0, keys: a1, admins: a2, support: a3 });
var _c3 = (a0, a1, a2) => ({ user: a0, source: a1, target: a2 });
var _c4 = (a0, a1) => ({ count: a0, scope: a1 });
var _c5 = (a0) => ({ names: a0 });
var _forTrack0 = ($index, $item) => $item.type;
var _forTrack1 = ($index, $item) => $item.resource_id;
var _forTrack2 = ($index, $item) => $item.authority_id;
var _forTrack3 = ($index, $item) => $item.grant_id;
var _forTrack4 = ($index, $item) => $item.scope_id;
function ReconciliationChangesComponent_Conditional_0_Conditional_0_For_8_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" (", item_r1.resource_type, " ", item_r1.resource_id, ") ");
  }
}
function ReconciliationChangesComponent_Conditional_0_Conditional_0_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 12)(1, "code", 13);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275conditionalCreate(4, ReconciliationChangesComponent_Conditional_0_Conditional_0_For_8_Conditional_4_Template, 2, 2, "span", 14);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r1.code);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r1.message, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r1.resource_id ? 4 : -1);
  }
}
function ReconciliationChangesComponent_Conditional_0_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 1)(1, "h4", 10)(2, "icon");
    \u0275\u0275text(3, "block");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "ul", 11);
    \u0275\u0275repeaterCreate(7, ReconciliationChangesComponent_Conditional_0_Conditional_0_For_8_Template, 5, 3, "li", 12, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const data_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(5, 1, "RECONCILIATION.BLOCKERS", \u0275\u0275pureFunction1(4, _c0, data_r2.blockers.length)), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(data_r2.blockers);
  }
}
function ReconciliationChangesComponent_Conditional_0_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 2)(1, "icon");
    \u0275\u0275text(2, "warning");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const warning_r3 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", warning_r3, " ");
  }
}
function ReconciliationChangesComponent_Conditional_0_For_8_Conditional_7_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const name_r4 = \u0275\u0275readContextLet(1);
    \u0275\u0275property("routerLink", ctx);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(name_r4);
  }
}
function ReconciliationChangesComponent_Conditional_0_For_8_Conditional_7_For_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const name_r4 = \u0275\u0275readContextLet(1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(name_r4);
  }
}
function ReconciliationChangesComponent_Conditional_0_For_8_Conditional_7_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 19);
    \u0275\u0275declareLet(1);
    \u0275\u0275pipe(2, "resourceName");
    \u0275\u0275pipe(3, "async");
    \u0275\u0275conditionalCreate(4, ReconciliationChangesComponent_Conditional_0_For_8_Conditional_7_For_2_Conditional_4_Template, 2, 2, "a", 20)(5, ReconciliationChangesComponent_Conditional_0_For_8_Conditional_7_For_2_Conditional_5_Template, 2, 1, "span");
    \u0275\u0275elementStart(6, "span", 14)(7, "span", 21);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 22);
    \u0275\u0275text(13, "\u2192");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span")(15, "span", 21);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_25_0;
    const item_r5 = ctx.$implicit;
    const ctx_r5 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275storeLet(\u0275\u0275pipeBind1(3, 9, \u0275\u0275pipeBind3(2, 5, item_r5.resource_id, item_r5.resource_type, ctx_r5.owner_of(item_r5))) || item_r5.resource_id);
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_25_0 = ctx_r5.route(item_r5.resource_type, item_r5.resource_id)) ? 4 : 5, tmp_25_0);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(9, 12, "RECONCILIATION.SOURCE"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r5.owner(item_r5.source_organisation_id) || \u0275\u0275pipeBind1(11, 14, "RECONCILIATION.NO_OWNER"), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(17, 16, "RECONCILIATION.TARGET"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r5.owner(item_r5.target_organisation_id));
  }
}
function ReconciliationChangesComponent_Conditional_0_For_8_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 18);
    \u0275\u0275repeaterCreate(1, ReconciliationChangesComponent_Conditional_0_For_8_Conditional_7_For_2_Template, 19, 18, "li", 19, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const group_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(group_r7.items);
  }
}
function ReconciliationChangesComponent_Conditional_0_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "details", 15, 0);
    \u0275\u0275listener("toggle", function ReconciliationChangesComponent_Conditional_0_For_8_Template_details_toggle_0_listener() {
      return true;
    });
    \u0275\u0275elementStart(2, "summary", 16)(3, "icon", 17);
    \u0275\u0275text(4, "chevron_right");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, ReconciliationChangesComponent_Conditional_0_For_8_Conditional_7_Template, 3, 0, "ul", 18);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const group_r7 = ctx.$implicit;
    const details_r8 = \u0275\u0275reference(1);
    const ctx_r5 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(6, 3, ctx_r5.type_key(group_r7.type)), ": ", group_r7.items.length, " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(details_r8.open ? 7 : -1);
  }
}
function ReconciliationChangesComponent_Conditional_0_ForEmpty_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 6);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "RECONCILIATION.NO_CHANGES"), " ");
  }
}
function ReconciliationChangesComponent_Conditional_0_Conditional_10_For_6_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "RECONCILIATION.SAMPLE_PARTIAL"), " ");
  }
}
function ReconciliationChangesComponent_Conditional_0_Conditional_10_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 24)(1, "div", 25)(2, "a", 20);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "resourceName");
    \u0275\u0275pipe(5, "async");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, " : ");
    \u0275\u0275elementStart(7, "span", 21);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275elementStart(12, "span", 26);
    \u0275\u0275text(13, "\u2192");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 21);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 27);
    \u0275\u0275text(19);
    \u0275\u0275pipe(20, "translate");
    \u0275\u0275conditionalCreate(21, ReconciliationChangesComponent_Conditional_0_Conditional_10_For_6_Conditional_21_Template, 2, 3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r9 = ctx.$implicit;
    const ctx_r5 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(23, _c1, item_r9.authority_id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 12, \u0275\u0275pipeBind3(4, 8, item_r9.authority_id, "authority", ctx_r5.owner_of(item_r9))) || item_r9.authority_id);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(9, 14, "RECONCILIATION.SOURCE"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r5.owner(item_r9.source_organisation_id) || \u0275\u0275pipeBind1(11, 16, "RECONCILIATION.NO_OWNER"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(16, 18, "RECONCILIATION.TARGET"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r5.owner(item_r9.target_organisation_id), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(20, 20, "RECONCILIATION.ACCESS_SUMMARY", \u0275\u0275pureFunction4(25, _c2, item_r9.users_affected, item_r9.api_keys_affected, item_r9.active_administrators, item_r9.active_support)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!item_r9.sample_complete ? 21 : -1);
  }
}
function ReconciliationChangesComponent_Conditional_0_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 7)(1, "h4", 4);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ul", 23);
    \u0275\u0275repeaterCreate(5, ReconciliationChangesComponent_Conditional_0_Conditional_10_For_6_Template, 22, 30, "li", 24, _forTrack2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const data_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "RECONCILIATION.ACCESS_CHANGES"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(data_r2.access_changes);
  }
}
function ReconciliationChangesComponent_Conditional_0_Conditional_11_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r10 = ctx.$implicit;
    const ctx_r5 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "RECONCILIATION.GRANT_MOVES", \u0275\u0275pureFunction3(4, _c3, item_r10.user_id, ctx_r5.owner(item_r10.source_scope_id), ctx_r5.owner(item_r10.target_scope_id))), " ");
  }
}
function ReconciliationChangesComponent_Conditional_0_Conditional_11_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r11 = ctx.$implicit;
    const ctx_r5 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "RECONCILIATION.GRANT_EFFECT", \u0275\u0275pureFunction2(4, _c4, item_r11.grants_affected, ctx_r5.owner(item_r11.scope_id))), " ");
  }
}
function ReconciliationChangesComponent_Conditional_0_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 8)(1, "h4", 4);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ul", 11);
    \u0275\u0275repeaterCreate(5, ReconciliationChangesComponent_Conditional_0_Conditional_11_For_6_Template, 3, 8, "li", null, _forTrack3);
    \u0275\u0275repeaterCreate(7, ReconciliationChangesComponent_Conditional_0_Conditional_11_For_8_Template, 3, 7, "li", null, _forTrack4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const data_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "RECONCILIATION.GRANT_CHANGES"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(data_r2.grant_changes);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(data_r2.target_grant_effects);
  }
}
function ReconciliationChangesComponent_Conditional_0_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 9);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r5 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "RECONCILIATION.RETAINED", \u0275\u0275pureFunction1(4, _c5, ctx_r5.retained_names())), " ");
  }
}
function ReconciliationChangesComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, ReconciliationChangesComponent_Conditional_0_Conditional_0_Template, 9, 6, "section", 1);
    \u0275\u0275repeaterCreate(1, ReconciliationChangesComponent_Conditional_0_For_2_Template, 4, 1, "p", 2, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementStart(3, "section", 3)(4, "h4", 4);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(7, ReconciliationChangesComponent_Conditional_0_For_8_Template, 8, 5, "details", 5, _forTrack0, false, ReconciliationChangesComponent_Conditional_0_ForEmpty_9_Template, 3, 3, "p", 6);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(10, ReconciliationChangesComponent_Conditional_0_Conditional_10_Template, 7, 3, "section", 7);
    \u0275\u0275conditionalCreate(11, ReconciliationChangesComponent_Conditional_0_Conditional_11_Template, 9, 3, "section", 8);
    \u0275\u0275conditionalCreate(12, ReconciliationChangesComponent_Conditional_0_Conditional_12_Template, 3, 6, "p", 9);
  }
  if (rf & 2) {
    const data_r2 = ctx;
    const ctx_r5 = \u0275\u0275nextContext();
    \u0275\u0275conditional(data_r2.blockers.length ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(data_r2.warnings);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(6, 6, "RECONCILIATION.CHANGES", \u0275\u0275pureFunction1(9, _c0, data_r2.changes.length)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r5.change_groups());
    \u0275\u0275advance(3);
    \u0275\u0275conditional(data_r2.access_changes.length ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(data_r2.grant_changes.length || data_r2.target_grant_effects.length ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(data_r2.retained_organisations.length ? 12 : -1);
  }
}
var ReconciliationChangesComponent = class _ReconciliationChangesComponent {
  /** A preview, or the result of an apply */
  data = input(
    null,
    ...ngDevMode ? [{ debugName: "data" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Whether `data` is an apply result, so resources are in their target organisation */
  applied = input(
    false,
    ...ngDevMode ? [{ debugName: "applied" }] : (
      /* istanbul ignore next */
      []
    )
  );
  change_groups = computed(
    () => {
      const groups = /* @__PURE__ */ new Map();
      for (const item of this.data()?.changes || []) {
        groups.set(item.resource_type, [
          ...groups.get(item.resource_type) || [],
          item
        ]);
      }
      return [...groups.entries()].map(([type, items]) => ({ type, items }));
    },
    ...ngDevMode ? [{ debugName: "change_groups" }] : (
      /* istanbul ignore next */
      []
    )
  );
  retained_names = computed(
    () => (this.data()?.retained_organisations || []).map(ownerName).join(", "),
    ...ngDevMode ? [{ debugName: "retained_names" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Organisation that holds a changed resource now, for its name lookup */
  owner_of(item) {
    return this.applied() ? item.target_organisation_id : item.source_organisation_id;
  }
  owner = ownerName;
  route = resourceRoute;
  type_key = resourceTypeKey;
  static \u0275fac = function ReconciliationChangesComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ReconciliationChangesComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ReconciliationChangesComponent, selectors: [["app-reconciliation-changes"]], inputs: { data: [1, "data"], applied: [1, "applied"] }, decls: 1, vars: 1, consts: [["details", ""], ["data-testid", "blockers", 1, "mb-4"], [1, "bg-warning/20", "mb-4", "flex", "items-center", "gap-2", "rounded-sm", "px-3", "py-2", "text-sm"], ["data-testid", "changes", 1, "mb-4"], [1, "mb-2", "font-medium"], [1, "border-base-200", "group", "mb-2", "rounded-sm", "border"], [1, "text-sm", "opacity-60"], ["data-testid", "access-changes", 1, "mb-4"], ["data-testid", "grant-changes", 1, "mb-4"], [1, "mb-4", "text-sm", "opacity-80"], [1, "text-error", "mb-2", "flex", "items-center", "gap-2", "font-medium"], [1, "space-y-1", "text-sm"], [1, "bg-error/10", "rounded-sm", "px-3", "py-2"], [1, "mr-2"], [1, "opacity-60"], [1, "border-base-200", "group", "mb-2", "rounded-sm", "border", 3, "toggle"], [1, "flex", "cursor-pointer", "list-none", "items-center", "gap-1", "px-3", "py-2", "text-sm", "[&::-webkit-details-marker]:hidden"], [1, "text-xl", "group-open:rotate-90", "motion-safe:transition-transform"], [1, "divide-base-200", "divide-y", "text-sm"], [1, "flex", "flex-wrap", "items-center", "gap-2", "px-3", "py-1"], [1, "underline", 3, "routerLink"], [1, "sr-only"], ["aria-hidden", "true", 1, "opacity-60"], [1, "space-y-2", "text-sm"], [1, "border-base-200", "rounded-sm", "border", "px-3", "py-2"], [1, "font-medium"], ["aria-hidden", "true"], [1, "opacity-80"]], template: function ReconciliationChangesComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, ReconciliationChangesComponent_Conditional_0_Template, 13, 11);
    }
    if (rf & 2) {
      let tmp_0_0;
      \u0275\u0275conditional((tmp_0_0 = ctx.data()) ? 0 : -1, tmp_0_0);
    }
  }, dependencies: [
    IconComponent,
    RouterModule,
    RouterLink,
    AsyncPipe,
    ResourceNamePipe,
    TranslatePipe
  ], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReconciliationChangesComponent, [{
    type: Component,
    args: [{
      selector: "app-reconciliation-changes",
      imports: [
        AsyncPipe,
        IconComponent,
        ResourceNamePipe,
        RouterModule,
        TranslatePipe
      ],
      template: `
        @if (data(); as data) {
            @if (data.blockers.length) {
                <section data-testid="blockers" class="mb-4">
                    <h4
                        class="text-error mb-2 flex items-center gap-2 font-medium"
                    >
                        <icon>block</icon>
                        {{
                            'RECONCILIATION.BLOCKERS'
                                | translate: { count: data.blockers.length }
                        }}
                    </h4>
                    <ul class="space-y-1 text-sm">
                        @for (item of data.blockers; track $index) {
                            <li class="bg-error/10 rounded-sm px-3 py-2">
                                <code class="mr-2">{{ item.code }}</code>
                                {{ item.message }}
                                @if (item.resource_id) {
                                    <span class="opacity-60">
                                        ({{ item.resource_type }}
                                        {{ item.resource_id }})
                                    </span>
                                }
                            </li>
                        }
                    </ul>
                </section>
            }
            @for (warning of data.warnings; track $index) {
                <p
                    class="bg-warning/20 mb-4 flex items-center gap-2 rounded-sm px-3 py-2 text-sm"
                >
                    <icon>warning</icon>{{ warning }}
                </p>
            }
            <section data-testid="changes" class="mb-4">
                <h4 class="mb-2 font-medium">
                    {{
                        'RECONCILIATION.CHANGES'
                            | translate: { count: data.changes.length }
                    }}
                </h4>
                @for (group of change_groups(); track group.type) {
                    <!-- The toggle event renders the view again, so the rows and
                        their name lookups are only made while the group is open -->
                    <details
                        #details
                        class="border-base-200 group mb-2 rounded-sm border"
                        (toggle)="(true)"
                    >
                        <summary
                            class="flex cursor-pointer list-none items-center gap-1 px-3 py-2 text-sm [&::-webkit-details-marker]:hidden"
                        >
                            <icon
                                class="text-xl group-open:rotate-90 motion-safe:transition-transform"
                                >chevron_right</icon
                            >
                            {{ type_key(group.type) | translate }}:
                            {{ group.items.length }}
                        </summary>
                        @if (details.open) {
                            <ul class="divide-base-200 divide-y text-sm">
                                @for (
                                    item of group.items;
                                    track item.resource_id
                                ) {
                                    <li
                                        class="flex flex-wrap items-center gap-2 px-3 py-1"
                                    >
                                        @let name =
                                            (item.resource_id
                                                | resourceName
                                                    : item.resource_type
                                                    : owner_of(item)
                                                | async) || item.resource_id;
                                        @if (
                                            route(
                                                item.resource_type,
                                                item.resource_id
                                            );
                                            as link
                                        ) {
                                            <a
                                                class="underline"
                                                [routerLink]="link"
                                                >{{ name }}</a
                                            >
                                        } @else {
                                            <span>{{ name }}</span>
                                        }
                                        <span class="opacity-60">
                                            <span class="sr-only"
                                                >{{
                                                    'RECONCILIATION.SOURCE'
                                                        | translate
                                                }}:</span
                                            >
                                            {{
                                                owner(
                                                    item.source_organisation_id
                                                ) ||
                                                    ('RECONCILIATION.NO_OWNER'
                                                        | translate)
                                            }}
                                        </span>
                                        <span
                                            class="opacity-60"
                                            aria-hidden="true"
                                            >\u2192</span
                                        >
                                        <span
                                            ><span class="sr-only"
                                                >{{
                                                    'RECONCILIATION.TARGET'
                                                        | translate
                                                }}:</span
                                            >
                                            {{
                                                owner(
                                                    item.target_organisation_id
                                                )
                                            }}</span
                                        >
                                    </li>
                                }
                            </ul>
                        }
                    </details>
                } @empty {
                    <p class="text-sm opacity-60">
                        {{ 'RECONCILIATION.NO_CHANGES' | translate }}
                    </p>
                }
            </section>
            @if (data.access_changes.length) {
                <section data-testid="access-changes" class="mb-4">
                    <h4 class="mb-2 font-medium">
                        {{ 'RECONCILIATION.ACCESS_CHANGES' | translate }}
                    </h4>
                    <ul class="space-y-2 text-sm">
                        @for (
                            item of data.access_changes;
                            track item.authority_id
                        ) {
                            <li
                                class="border-base-200 rounded-sm border px-3 py-2"
                            >
                                <div class="font-medium">
                                    <a
                                        class="underline"
                                        [routerLink]="[
                                            '/domains',
                                            item.authority_id,
                                        ]"
                                        >{{
                                            (item.authority_id
                                                | resourceName
                                                    : 'authority'
                                                    : owner_of(item)
                                                | async) || item.authority_id
                                        }}</a
                                    >
                                    :
                                    <span class="sr-only"
                                        >{{
                                            'RECONCILIATION.SOURCE' | translate
                                        }}:</span
                                    >
                                    {{
                                        owner(item.source_organisation_id) ||
                                            ('RECONCILIATION.NO_OWNER'
                                                | translate)
                                    }}
                                    <span aria-hidden="true">\u2192</span>
                                    <span class="sr-only"
                                        >{{
                                            'RECONCILIATION.TARGET' | translate
                                        }}:</span
                                    >
                                    {{ owner(item.target_organisation_id) }}
                                </div>
                                <div class="opacity-80">
                                    {{
                                        'RECONCILIATION.ACCESS_SUMMARY'
                                            | translate
                                                : {
                                                      users: item.users_affected,
                                                      keys: item.api_keys_affected,
                                                      admins: item.active_administrators,
                                                      support:
                                                          item.active_support,
                                                  }
                                    }}
                                    @if (!item.sample_complete) {
                                        {{
                                            'RECONCILIATION.SAMPLE_PARTIAL'
                                                | translate
                                        }}
                                    }
                                </div>
                            </li>
                        }
                    </ul>
                </section>
            }
            @if (
                data.grant_changes.length || data.target_grant_effects.length
            ) {
                <section data-testid="grant-changes" class="mb-4">
                    <h4 class="mb-2 font-medium">
                        {{ 'RECONCILIATION.GRANT_CHANGES' | translate }}
                    </h4>
                    <ul class="space-y-1 text-sm">
                        @for (item of data.grant_changes; track item.grant_id) {
                            <li>
                                {{
                                    'RECONCILIATION.GRANT_MOVES'
                                        | translate
                                            : {
                                                  user: item.user_id,
                                                  source: owner(
                                                      item.source_scope_id
                                                  ),
                                                  target: owner(
                                                      item.target_scope_id
                                                  ),
                                              }
                                }}
                            </li>
                        }
                        @for (
                            item of data.target_grant_effects;
                            track item.scope_id
                        ) {
                            <li>
                                {{
                                    'RECONCILIATION.GRANT_EFFECT'
                                        | translate
                                            : {
                                                  count: item.grants_affected,
                                                  scope: owner(item.scope_id),
                                              }
                                }}
                            </li>
                        }
                    </ul>
                </section>
            }
            @if (data.retained_organisations.length) {
                <p class="mb-4 text-sm opacity-80">
                    {{
                        'RECONCILIATION.RETAINED'
                            | translate: { names: retained_names() }
                    }}
                </p>
            }
        }
    `
    }]
  }], null, { data: [{ type: Input, args: [{ isSignal: true, alias: "data", required: false }] }], applied: [{ type: Input, args: [{ isSignal: true, alias: "applied", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ReconciliationChangesComponent, { className: "ReconciliationChangesComponent", filePath: "src/app/admin/reconciliation/reconciliation-changes.component.ts", lineNumber: 287 });
})();

// src/app/admin/reconciliation/reconciliation-state.service.ts
var FINDINGS_PAGE_SIZE = 100;
var MAX_OPERATIONS = 50;
var MAX_OPERATION_IDS = 500;
var MAX_RECENT_RECEIPTS = 20;
var RECEIPTS_KEY = "BACKOFFICE.reconciliation.receipts";
var ESTATE_TYPES = [
  "zone",
  "sys",
  "mod",
  "trigger",
  "edge",
  "broker"
];
function operationRules(kind) {
  const types = kind === "move_domain" ? ["authority"] : kind === "move_zone_tree" ? ["zone"] : kind === "merge_organisations" ? [] : ESTATE_TYPES;
  return {
    types,
    needs_ids: kind !== "merge_organisations",
    needs_source: kind !== "claim"
  };
}
function operationProblem(operation) {
  const rules = operationRules(operation.kind);
  const ids = operation.resource_ids || [];
  if (!operation.target_organisation_id)
    return "RECONCILIATION.PROBLEM_TARGET";
  if (rules.needs_source && !operation.source_organisation_id)
    return "RECONCILIATION.PROBLEM_SOURCE";
  if (!rules.needs_source && operation.source_organisation_id)
    return "RECONCILIATION.PROBLEM_CLAIM_SOURCE";
  if (operation.source_organisation_id === operation.target_organisation_id)
    return "RECONCILIATION.PROBLEM_SAME_OWNER";
  if (rules.needs_ids) {
    if (!operation.resource_type || !rules.types.some((type) => type === operation.resource_type))
      return "RECONCILIATION.PROBLEM_TYPE";
    if (!ids.length || ids.length > MAX_OPERATION_IDS)
      return "RECONCILIATION.PROBLEM_IDS";
  }
  return "";
}
function canPlanFinding(finding) {
  return finding.resource_type !== "authority" || !!finding.organisation_id;
}
function operationForFindings(findings, target_organisation_id) {
  const [first] = findings;
  const source = first?.organisation_id || void 0;
  const type = first?.resource_type;
  const kind = type === "authority" ? "move_domain" : !source ? "claim" : type === "zone" ? "move_zone_tree" : "reassign";
  return __spreadValues({
    kind,
    resource_type: type,
    resource_ids: [...new Set(findings.map((item) => item.resource_id))],
    target_organisation_id
  }, source ? { source_organisation_id: source } : {});
}
function groupFindings(findings) {
  const groups = /* @__PURE__ */ new Map();
  for (const item of findings) {
    const key = `${item.resource_type}|${item.organisation_id || ""}`;
    groups.set(key, [...groups.get(key) || [], item]);
  }
  return [...groups.values()].flatMap((group) => {
    const chunks = [];
    const unique = [
      ...new Map(group.map((item) => [item.resource_id, item])).values()
    ];
    for (let i = 0; i < unique.length; i += MAX_OPERATION_IDS) {
      chunks.push(unique.slice(i, i + MAX_OPERATION_IDS));
    }
    return chunks;
  });
}
function statusOf(error) {
  return httpError(error)?.status ?? 0;
}
function jsonFields(value) {
  return value && typeof value === "object" && !Array.isArray(value) ? value : {};
}
function jsonText(value) {
  return typeof value === "string" ? value : "";
}
function codeOf(error) {
  return jsonText(jsonFields(httpError(error)?.body)["code"]);
}
function readReceipt(data) {
  const item = jsonFields(data);
  const result = parseResponse(UtilsReconciliationPreview, item["result"], {
    missing_fields: "zero"
  });
  if (result.ok === false) {
    const { path, expected } = result.error;
    throw new Error(`Receipt is invalid at ${path}: expected ${expected}`);
  }
  return {
    id: jsonText(item["id"]),
    actor_id: jsonText(item["actor_id"]),
    authority_id: jsonText(item["authority_id"]),
    api_key_id: jsonText(item["api_key_id"]) || null,
    digest: jsonText(item["digest"]),
    created_at: jsonText(item["created_at"]),
    result: result.value
  };
}
function newIdempotencyKey() {
  try {
    return crypto.randomUUID();
  } catch {
    return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }
}
var ReconciliationStateService = class _ReconciliationStateService {
  _findings = signal(
    [],
    ...ngDevMode ? [{ debugName: "_findings" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _total = signal(
    0,
    ...ngDevMode ? [{ debugName: "_total" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _page = signal(
    0,
    ...ngDevMode ? [{ debugName: "_page" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _filters = signal(
    {
      resource_type: "",
      resource_id: "",
      reason: ""
    },
    ...ngDevMode ? [{ debugName: "_filters" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _operations = signal(
    [],
    ...ngDevMode ? [{ debugName: "_operations" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _preview = signal(
    null,
    ...ngDevMode ? [{ debugName: "_preview" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** The plan request in progress: `preview` or `apply`, or `''` */
  _loading = signal(
    "",
    ...ngDevMode ? [{ debugName: "_loading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _findings_loading = signal(
    false,
    ...ngDevMode ? [{ debugName: "_findings_loading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _forbidden = signal(
    false,
    ...ngDevMode ? [{ debugName: "_forbidden" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _error = signal(
    "",
    ...ngDevMode ? [{ debugName: "_error" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _findings_error = signal(
    "",
    ...ngDevMode ? [{ debugName: "_findings_error" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _receipts = signal(
    this._readReceipts(),
    ...ngDevMode ? [{ debugName: "_receipts" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Key reused when an apply is retried, so it applies once */
  _idempotency_key = "";
  /** Id of the latest findings request, so stale pages are dropped */
  _findings_request = 0;
  findings = computed(
    () => {
      const reason = this._filters().reason;
      return this._findings().filter((item) => !reason || item.reason === reason);
    },
    ...ngDevMode ? [{ debugName: "findings" }] : (
      /* istanbul ignore next */
      []
    )
  );
  total = this._total.asReadonly();
  page = this._page.asReadonly();
  page_count = computed(
    () => Math.max(1, Math.ceil(this._total() / FINDINGS_PAGE_SIZE)),
    ...ngDevMode ? [{ debugName: "page_count" }] : (
      /* istanbul ignore next */
      []
    )
  );
  filters = this._filters.asReadonly();
  operations = this._operations.asReadonly();
  preview = this._preview.asReadonly();
  /** The plan request in progress: `preview` or `apply`, or `''` */
  loading = this._loading.asReadonly();
  findings_loading = this._findings_loading.asReadonly();
  /** The plan must not change while it applies */
  plan_locked = computed(
    () => this._loading() === "apply",
    ...ngDevMode ? [{ debugName: "plan_locked" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** The API refused the caller: not a cluster administrator */
  forbidden = this._forbidden.asReadonly();
  /** Last plan or receipt failure, as a translation key or the API's message */
  error = this._error.asReadonly();
  /** Last findings failure. Apart from `error`, so a page load cannot hide a plan failure */
  findings_error = this._findings_error.asReadonly();
  recent_receipts = this._receipts.asReadonly();
  plan_problems = computed(
    () => this._operations().map(operationProblem),
    ...ngDevMode ? [{ debugName: "plan_problems" }] : (
      /* istanbul ignore next */
      []
    )
  );
  can_preview = computed(
    () => this._operations().length > 0 && this._operations().length <= MAX_OPERATIONS && this.plan_problems().every((problem) => !problem) && !this._loading(),
    ...ngDevMode ? [{ debugName: "can_preview" }] : (
      /* istanbul ignore next */
      []
    )
  );
  can_apply = computed(
    () => {
      const preview = this._preview();
      return !!preview && preview.blockers.length === 0 && // A merge can move grants and no resources
      (preview.changes.length > 0 || preview.grant_changes.length > 0) && !this._loading();
    },
    ...ngDevMode ? [{ debugName: "can_apply" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Load a page of findings */
  async loadFindings(page = this._page()) {
    const request = ++this._findings_request;
    const { resource_type, resource_id } = this._filters();
    this._findings_loading.set(true);
    this._findings_error.set("");
    try {
      const result = await reconciliation_exports.query(__spreadProps(__spreadValues(__spreadValues({}, resource_type ? { resource_type } : {}), resource_id.trim() ? { resource_id: resource_id.trim() } : {}), {
        limit: FINDINGS_PAGE_SIZE,
        offset: page * FINDINGS_PAGE_SIZE
      })).then(orThrowPage);
      if (request !== this._findings_request)
        return;
      this._forbidden.set(false);
      this._findings.set(result.data);
      this._total.set(result.total);
      this._page.set(page);
    } catch (error) {
      if (request !== this._findings_request)
        return;
      this._findings.set([]);
      this._total.set(0);
      if (statusOf(error) === 403)
        this._forbidden.set(true);
      else
        this._findings_error.set(await readError(error));
    } finally {
      if (request === this._findings_request)
        this._findings_loading.set(false);
    }
  }
  /** Change the filters. Type and ID reload the findings */
  setFilters(filters) {
    const previous = this._filters();
    const next = __spreadValues(__spreadValues({}, previous), filters);
    this._filters.set(next);
    if (next.resource_type !== previous.resource_type || next.resource_id !== previous.resource_id) {
      return this.loadFindings(0);
    }
    return Promise.resolve();
  }
  /** Add operations to the plan. Any change discards the preview */
  addOperations(operations) {
    if (this.plan_locked())
      return false;
    if (this._operations().length + operations.length > MAX_OPERATIONS) {
      this._error.set("RECONCILIATION.PROBLEM_TOO_MANY");
      return false;
    }
    this._operations.update((list) => [...list, ...operations]);
    this._discardPreview();
    return true;
  }
  /** Turn findings into operations that move them to the target */
  planFindings(findings, target_organisation_id) {
    return this.addOperations(groupFindings(findings).map((group) => operationForFindings(group, target_organisation_id)));
  }
  removeOperation(index) {
    if (this.plan_locked())
      return;
    this._operations.update((list) => list.filter((_, i) => i !== index));
    this._discardPreview();
  }
  clearPlan() {
    if (this.plan_locked())
      return;
    this._operations.set([]);
    this._discardPreview();
  }
  /** Work out the changes of the plan. Writes nothing */
  async runPreview() {
    if (!this.can_preview())
      return null;
    const operations = this._operations();
    this._loading.set("preview");
    this._error.set("");
    try {
      const preview = await reconciliation_exports.preview({ body: { operations } }).then(orThrow);
      if (operations !== this._operations())
        return null;
      this._preview.set(preview);
      this._idempotency_key = newIdempotencyKey();
      return preview;
    } catch (error) {
      this._preview.set(null);
      await this._setFailure(error);
      return null;
    } finally {
      this._loading.set("");
    }
  }
  /**
   * Apply the previewed plan once.
   * @returns The receipt ID, or `''` when it failed
   */
  async apply() {
    const preview = this._preview();
    if (!preview || !this.can_apply())
      return "";
    this._loading.set("apply");
    this._error.set("");
    try {
      const result = await reconciliation_exports.apply({
        body: {
          operations: this._operations(),
          digest: preview.digest,
          idempotency_key: this._idempotency_key
        }
      }).then(orThrow);
      const id = jsonText(jsonFields(result)["id"]);
      if (!id)
        throw new Error("The apply response has no receipt ID");
      this._rememberReceipt(id);
      this._operations.set([]);
      this._discardPreview();
      return id;
    } catch (error) {
      if (statusOf(error) === 409) {
        this._preview.set(null);
      }
      await this._setFailure(error);
      return "";
    } finally {
      this._loading.set("");
    }
  }
  /** Get a receipt, and remember its ID */
  async loadReceipt(id) {
    this._error.set("");
    try {
      const receipt = await reconciliation_exports.show({ id }).then(orThrow).then(readReceipt);
      this._rememberReceipt(receipt.id);
      return receipt;
    } catch (error) {
      if (statusOf(error) === 403)
        this._forbidden.set(true);
      else if (statusOf(error) === 404)
        this._error.set("RECONCILIATION.RECEIPT_NOT_FOUND");
      else
        this._error.set(await readError(error));
      return null;
    }
  }
  _discardPreview() {
    this._preview.set(null);
    this._idempotency_key = "";
  }
  async _setFailure(error) {
    const status = statusOf(error);
    if (status === 403) {
      this._forbidden.set(true);
    } else if (status === 409) {
      this._error.set("RECONCILIATION.ERROR_CONFLICT");
    } else if (codeOf(error) === "plan_too_large") {
      this._error.set("RECONCILIATION.ERROR_TOO_LARGE");
    } else {
      this._error.set(await readError(error));
    }
  }
  _readReceipts() {
    try {
      const list = JSON.parse(localStorage.getItem(RECEIPTS_KEY) || "[]");
      return Array.isArray(list) ? list.filter((id) => typeof id === "string") : [];
    } catch {
      return [];
    }
  }
  _rememberReceipt(id) {
    if (!id)
      return;
    const list = [
      id,
      ...this._receipts().filter((item) => item !== id)
    ].slice(0, MAX_RECENT_RECEIPTS);
    this._receipts.set(list);
    try {
      localStorage.setItem(RECEIPTS_KEY, JSON.stringify(list));
    } catch {
    }
  }
  static \u0275fac = function ReconciliationStateService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ReconciliationStateService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineService({ token: _ReconciliationStateService, factory: _ReconciliationStateService.\u0275fac });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReconciliationStateService, [{
    type: Service
  }], null, null);
})();

export {
  resourceRoute,
  resourceTypeKey,
  ownerName,
  ReconciliationChangesComponent,
  FINDINGS_PAGE_SIZE,
  MAX_OPERATIONS,
  ESTATE_TYPES,
  operationRules,
  canPlanFinding,
  ReconciliationStateService
};
//# debugId=eb478779-c369-55e9-b188-8852d84c6670
//# sourceMappingURL=chunk-WQJHIY66.js.map
