import {
  TabsComponent
} from "./chunk-XGPANFPL.js";
import {
  DateFromPipe
} from "./chunk-X3WWCGMQ.js";
import "./chunk-S2SB26WJ.js";
import {
  SimpleTableComponent
} from "./chunk-3LQ4BNHM.js";
import "./chunk-YEE5WZYT.js";
import "./chunk-TPDHL3PI.js";
import {
  confirmAndRun
} from "./chunk-46NC5AQQ.js";
import "./chunk-T6Y5GCXL.js";
import "./chunk-LGGNVU5I.js";
import {
  ProgressBarComponent
} from "./chunk-FMWEPI5F.js";
import {
  describeError
} from "./chunk-2ULLNPDE.js";
import "./chunk-3LEOF4YV.js";
import "./chunk-XCGD35EN.js";
import {
  AsyncHandler
} from "./chunk-ZQCGAG5H.js";
import "./chunk-OTF7M54K.js";
import {
  FormFieldComponent
} from "./chunk-725DFMI6.js";
import "./chunk-L2Q22MKN.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-ZLNYX3MW.js";
import "./chunk-4DP4D7UR.js";
import {
  Dialog
} from "./chunk-SPYPJVZM.js";
import {
  TranslatePipe
} from "./chunk-GKLOLKFG.js";
import {
  i18n
} from "./chunk-6EUHOSCC.js";
import {
  build_monitor_exports
} from "./chunk-6SNQLZ3Q.js";
import {
  orThrow
} from "./chunk-AWXRCAV3.js";
import {
  escapeHtml
} from "./chunk-RLM3T7XG.js";
import {
  IconComponent
} from "./chunk-C53DEHYR.js";
import "./chunk-DJYN7XWB.js";
import {
  TooltipDirective
} from "./chunk-TELGIODZ.js";
import "./chunk-4IYQH6AG.js";
import "./chunk-644V7FIB.js";
import {
  DatePipe
} from "./chunk-RICEPD7D.js";
import {
  Component,
  Injector,
  ViewChild,
  afterNextRender,
  computed,
  inject,
  setClassMetadata,
  signal,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵgetInheritedFactory,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction5,
  ɵɵqueryAdvance,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuerySignal
} from "./chunk-SS35FG4L.js";
import "./chunk-RQBZITXC.js";

// src/app/admin/build-list.component.ts
var _c0 = ["job_table"];
var _c1 = (a0, a1) => ({ key: "state", name: a0, content: a1, size: "7.5rem" });
var _c2 = (a0, a1) => ({ key: "driver", name: a0, content: a1, size: "minmax(10rem, 1fr)" });
var _c3 = (a0, a1) => ({ key: "timestamp", priority: 1, name: a0, content: a1, size: "9rem" });
var _c4 = (a0, a1) => ({ key: "message", name: a0, content: a1, size: "minmax(12rem, 2fr)" });
var _c5 = (a0, a1) => ({ key: "actions", sticky: "end", name: a0, hide_name: true, content: a1, size: "3.5rem", sortable: false });
var _c6 = (a0, a1, a2, a3, a4) => [a0, a1, a2, a3, a4];
var _c7 = (a0) => ({ error: a0 });
var _c8 = (a0, a1) => ({ shown: a0, total: a1 });
function PlaceBuildListComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 18);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "ADMIN.BUILD_LIST_LOAD_ERROR", \u0275\u0275pureFunction1(4, _c7, ctx_r1.load_error())), " ");
  }
}
function PlaceBuildListComponent_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 20);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "ADMIN.BUILD_LIST_LIMITED", \u0275\u0275pureFunction2(4, _c8, ctx_r1.shown_jobs().length, ctx_r1.matched_count())), " ");
  }
}
function PlaceBuildListComponent_ng_template_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 21);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r3 = ctx.data;
    const row_r4 = ctx.row;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275attribute("status-pill", ctx_r1.stateTone(data_r3))("pulse", ctx_r1.isActive(row_r4) ? "" : null);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 3, ctx_r1.stateLabel(data_r3)), " ");
  }
}
function PlaceBuildListComponent_ng_template_34_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r5 = \u0275\u0275nextContext().row;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r5.branch);
  }
}
function PlaceBuildListComponent_ng_template_34_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r5 = \u0275\u0275nextContext().row;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("appTooltip", row_r5.commit);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.shortCommit(row_r5.commit), " ");
  }
}
function PlaceBuildListComponent_ng_template_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22)(1, "div", 23);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 24)(4, "span", 25);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, PlaceBuildListComponent_ng_template_34_Conditional_6_Template, 2, 1, "span", 26);
    \u0275\u0275conditionalCreate(7, PlaceBuildListComponent_ng_template_34_Conditional_7_Template, 2, 2, "span", 27);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r5 = ctx.row;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r5.driver);
    \u0275\u0275advance(2);
    \u0275\u0275property("appTooltip", row_r5.repo);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.repoName(row_r5.repo), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r5.branch ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r5.commit ? 7 : -1);
  }
}
function PlaceBuildListComponent_ng_template_36_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "time", 29);
    \u0275\u0275pipe(1, "date");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "dateFrom");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const time_r6 = ctx;
    const data_r7 = \u0275\u0275nextContext().data;
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind2(1, 3, time_r6, "medium"));
    \u0275\u0275attribute("datetime", data_r7);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 6, time_r6), " ");
  }
}
function PlaceBuildListComponent_ng_template_36_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 30);
    \u0275\u0275text(1, "-");
    \u0275\u0275elementEnd();
  }
}
function PlaceBuildListComponent_ng_template_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28);
    \u0275\u0275conditionalCreate(1, PlaceBuildListComponent_ng_template_36_Conditional_1_Template, 4, 8, "time", 29)(2, PlaceBuildListComponent_ng_template_36_Conditional_2_Template, 2, 0, "span", 30);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_9_0;
    const data_r7 = ctx.data;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_9_0 = ctx_r1.timeOf(data_r7)) ? 1 : 2, tmp_9_0);
  }
}
function PlaceBuildListComponent_ng_template_38_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 34);
    \u0275\u0275listener("click", function PlaceBuildListComponent_ng_template_38_Conditional_1_Conditional_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const row_r9 = \u0275\u0275nextContext(2).row;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.viewOutput(row_r9));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "ADMIN.BUILD_LIST_VIEW_OUTPUT"), " ");
  }
}
function PlaceBuildListComponent_ng_template_38_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(2, PlaceBuildListComponent_ng_template_38_Conditional_1_Conditional_2_Template, 3, 3, "button", 33);
  }
  if (rf & 2) {
    const ctx_r9 = \u0275\u0275nextContext();
    const data_r11 = ctx_r9.data;
    const row_r9 = ctx_r9.row;
    const summary_r12 = \u0275\u0275nextContext().outputSummary(data_r11);
    \u0275\u0275classProp("text-(--error-text)", row_r9.state === "error")("opacity-60", row_r9.state === "done");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(summary_r12);
    \u0275\u0275advance();
    \u0275\u0275conditional(summary_r12 !== data_r11 ? 2 : -1);
  }
}
function PlaceBuildListComponent_ng_template_38_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 30);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "ADMIN.BUILD_LIST_OUTPUT_EMPTY"), " ");
  }
}
function PlaceBuildListComponent_ng_template_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275conditionalCreate(1, PlaceBuildListComponent_ng_template_38_Conditional_1_Template, 3, 6)(2, PlaceBuildListComponent_ng_template_38_Conditional_2_Template, 3, 3, "span", 30);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r11 = ctx.data;
    \u0275\u0275advance();
    \u0275\u0275conditional(data_r11 ? 1 : 2);
  }
}
function PlaceBuildListComponent_ng_template_40_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 37);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("click", function PlaceBuildListComponent_ng_template_40_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const row_r14 = \u0275\u0275nextContext().row;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.remove(row_r14));
    });
    \u0275\u0275elementStart(3, "icon");
    \u0275\u0275text(4, "cancel");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(1, 2, "ADMIN.BUILD_LIST_REMOVE"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(2, 4, "ADMIN.BUILD_LIST_REMOVE"));
  }
}
function PlaceBuildListComponent_ng_template_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35);
    \u0275\u0275conditionalCreate(1, PlaceBuildListComponent_ng_template_40_Conditional_1_Template, 5, 6, "button", 36);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r14 = ctx.row;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isActive(row_r14) ? 1 : -1);
  }
}
var STATE_LABELS = {
  pending: "ADMIN.BUILD_LIST_STATE_PENDING",
  running: "ADMIN.BUILD_LIST_STATE_RUNNING",
  cancelled: "ADMIN.BUILD_LIST_STATE_CANCELLED",
  error: "ADMIN.BUILD_LIST_STATE_ERROR",
  done: "ADMIN.BUILD_LIST_STATE_DONE"
};
var STATE_TONES = {
  pending: "",
  running: "info",
  cancelled: "",
  error: "error",
  done: "success"
};
var ACTIVE_STATES = ["pending", "running"];
var FINISHED_STATES = [
  "cancelled",
  "error",
  "done"
];
var FILTERS = [
  { label: "ADMIN.BUILD_LIST_FILTER_ALL" },
  { label: "ADMIN.BUILD_LIST_FILTER_ACTIVE", states: ACTIVE_STATES },
  { label: "ADMIN.BUILD_LIST_FILTER_FAILED", states: ["error"] },
  { label: "ADMIN.BUILD_LIST_STATE_DONE", states: ["done"] },
  { label: "ADMIN.BUILD_LIST_STATE_CANCELLED", states: ["cancelled"] }
];
var POLL_INTERVAL_MS = 5 * 1e3;
var FINISHED_POLL_INTERVAL_MS = 60 * 1e3;
var MAX_SHOWN_JOBS = 500;
var MAX_LOADED_JOBS = 5e4;
var MAX_SUMMARY_LENGTH = 500;
var MAX_LOCATION_DISTANCE = 4e3;
async function queryJobsInState(state) {
  const data = await build_monitor_exports.monitor({ state }).then(orThrow);
  return Array.isArray(data) ? [...data] : [];
}
async function queryBuildJobs(states) {
  const results = await Promise.allSettled(states.map(queryJobsInState));
  const failed = results.find((result) => result.status === "rejected");
  if (failed)
    throw failed.reason;
  return results.flatMap((result) => result.status === "fulfilled" ? result.value : []);
}
function mergeJobs(jobs) {
  const order = Object.keys(STATE_LABELS);
  const sorted = [...jobs].sort((a, b) => order.indexOf(a.state) - order.indexOf(b.state));
  const by_id = new Map(sorted.map((job) => [job.id, job]));
  return [...by_id.values()].sort((a, b) => (b.timestamp ?? "").localeCompare(a.timestamp ?? "") || (a.id ?? "").localeCompare(b.id ?? "")).slice(0, MAX_LOADED_JOBS);
}
function searchText(job) {
  return [job.driver, job.repo, job.branch, job.commit].join(" ").toLowerCase();
}
function repoName(repo) {
  const path = (repo ?? "").replace(/^[a-z][a-z0-9+.-]*:\/\/[^/]+\//i, "").replace(/(\.git)?\/?$/, "");
  return path || repo;
}
function outputSummary(message) {
  const text = message ?? "";
  const last_error = text.lastIndexOf("\nError: ");
  const error_at = last_error >= 0 ? last_error + 1 : text.startsWith("Error: ") ? 0 : -1;
  if (error_at < 0) {
    return text.length > MAX_SUMMARY_LENGTH ? `${text.slice(0, MAX_SUMMARY_LENGTH)}\u2026` : text;
  }
  const line_end = text.indexOf("\n", error_at);
  const error = text.slice(error_at, line_end < 0 ? void 0 : line_end).slice(0, MAX_SUMMARY_LENGTH);
  const location_at = text.lastIndexOf("\nIn ", error_at);
  if (location_at < 0 || error_at - location_at > MAX_LOCATION_DISTANCE) {
    return error;
  }
  const location_end = text.indexOf("\n", location_at + 1);
  const location = text.slice(location_at + 1, location_end);
  return `${location}
${error}`;
}
function shortCommit(commit) {
  return /^[0-9a-f]{8,}$/i.test(commit ?? "") ? commit.slice(0, 7) : commit;
}
function cancelBuildJob(job) {
  return build_monitor_exports.cancel({ job }).then(orThrow);
}
var PlaceBuildListComponent = class _PlaceBuildListComponent extends AsyncHandler {
  _dialog = inject(Dialog);
  _injector = inject(Injector);
  _job_table = viewChild(
    "job_table",
    ...ngDevMode ? [{ debugName: "_job_table" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Jobs that are pending or running, from the last refresh */
  _active_jobs = [];
  /** Jobs that have finished, from the last refresh of them */
  _finished_jobs = [];
  /** Whether the next refresh must also load the finished jobs */
  _finished_stale = true;
  /** Count of jobs cancelled. A refresh that started before a cancel is old */
  _cancel_count = 0;
  loading = signal(
    "",
    ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  job_list = signal(
    [],
    ...ngDevMode ? [{ debugName: "job_list" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Text of the error of the last refresh, or empty when it loaded */
  load_error = signal(
    "",
    ...ngDevMode ? [{ debugName: "load_error" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Index in `FILTERS` of the selected filter tab */
  filter_index = signal(
    0,
    ...ngDevMode ? [{ debugName: "filter_index" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Text to find in the driver, repository, branch or commit of a job */
  search = signal(
    "",
    ...ngDevMode ? [{ debugName: "search" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Jobs that match the search, ignoring the state filter */
  _found_jobs = computed(
    () => {
      const search = this.search().trim().toLowerCase();
      const jobs = this.job_list();
      return search ? jobs.filter((job) => searchText(job).includes(search)) : jobs;
    },
    ...ngDevMode ? [{ debugName: "_found_jobs" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Label of each filter tab, with its count of jobs */
  filter_labels = computed(
    () => {
      const jobs = this._found_jobs();
      return FILTERS.map(({ label, states }) => {
        const count = states ? jobs.filter((job) => states.includes(job.state)).length : jobs.length;
        return `${i18n(label)} (${count})`;
      });
    },
    ...ngDevMode ? [{ debugName: "filter_labels" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Jobs that match the search and the selected filter */
  _matched_jobs = computed(
    () => {
      const { states } = FILTERS[this.filter_index()] ?? FILTERS[0];
      const jobs = this._found_jobs();
      return states ? jobs.filter((job) => states.includes(job.state)) : jobs;
    },
    ...ngDevMode ? [{ debugName: "_matched_jobs" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Count of jobs that match the search and the selected filter */
  matched_count = computed(
    () => this._matched_jobs().length,
    ...ngDevMode ? [{ debugName: "matched_count" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Newest jobs that match, up to `MAX_SHOWN_JOBS` */
  shown_jobs = computed(
    () => this._matched_jobs().slice(0, MAX_SHOWN_JOBS),
    ...ngDevMode ? [{ debugName: "shown_jobs" }] : (
      /* istanbul ignore next */
      []
    )
  );
  repoName = repoName;
  outputSummary = outputSummary;
  shortCommit = shortCommit;
  ngOnInit() {
    this.loadJobList();
    this.interval("poll", () => this.loadJobList(), POLL_INTERVAL_MS);
    this.interval("poll_finished", () => this._finished_stale = true, FINISHED_POLL_INTERVAL_MS);
  }
  /** Locale key of the label of a job state */
  stateLabel(state) {
    return STATE_LABELS[state] ?? state;
  }
  /** Status pill colour of a job state. Neutral for an unknown state */
  stateTone(state) {
    return STATE_TONES[state] ?? "";
  }
  /** Time of an ISO timestamp, or 0 when it is not a valid time */
  timeOf(timestamp) {
    return Date.parse(timestamp) || 0;
  }
  /**
   * Loads all the jobs now, also the finished jobs. During a load, the
   * next load gets them
   */
  refresh() {
    this._finished_stale = true;
    this.loadJobList();
  }
  /** Opens the full output of a job, which can be thousands of lines */
  async viewOutput(job) {
    const { ViewResponseModalComponent } = await import("./chunk-XFSP7JOR.js");
    this._dialog.open(ViewResponseModalComponent, {
      data: {
        title: i18n("ADMIN.BUILD_LIST_OUTPUT_TITLE", {
          driver: job.driver
        }),
        content: job.message
      }
    });
  }
  /** Whether the job has not finished, so the user can cancel it */
  isActive(job) {
    return ACTIVE_STATES.includes(job.state);
  }
  async remove(i) {
    const removed = await confirmAndRun(this._dialog, {
      title: i18n("ADMIN.BUILD_LIST_REMOVE"),
      content: i18n("ADMIN.BUILD_LIST_REMOVE_MSG", {
        driver: escapeHtml(i.driver),
        repo: escapeHtml(i.repo)
      }),
      icon: { type: "icon", content: "cancel" },
      confirm_text: "ADMIN.BUILD_LIST_REMOVE",
      cancel_text: "ADMIN.BUILD_LIST_KEEP",
      destructive: true
    }, {
      loading: i18n("ADMIN.BUILD_LIST_REMOVE_LOADING"),
      action: () => cancelBuildJob(i.id),
      error: (error) => i18n("ADMIN.BUILD_LIST_REMOVE_ERROR", { error }),
      success: i18n("ADMIN.BUILD_LIST_REMOVE_SUCCESS")
    });
    if (!removed)
      return;
    this._cancel_count++;
    this._active_jobs = this._active_jobs.filter(({ id }) => id !== i.id);
    this._finished_stale = true;
    this.setJobList(this.job_list().filter(({ id }) => id !== i.id));
    this.loadJobList();
  }
  /**
   * Loads the job list. It loads the active jobs each time, and the finished
   * jobs when they are stale or an active job has left the active list.
   * It skips the load while the page is hidden or a load is in progress.
   * A failed load keeps the last list and sets `load_error`.
   */
  async loadJobList() {
    if (this.loading() || document.hidden)
      return;
    this.loading.set("Loading build jobs...");
    const cancel_count = this._cancel_count;
    try {
      const active = await queryBuildJobs(ACTIVE_STATES);
      const ids = new Set(active.map(({ id }) => id));
      const load_finished = this._finished_stale || this._active_jobs.some(({ id }) => !ids.has(id));
      const finished = load_finished ? await queryBuildJobs(FINISHED_STATES) : this._finished_jobs;
      if (cancel_count !== this._cancel_count)
        return;
      this._active_jobs = active;
      this._finished_jobs = finished;
      if (load_finished)
        this._finished_stale = false;
      this.setJobList(mergeJobs([...active, ...finished]));
      this.load_error.set("");
    } catch (error) {
      if (cancel_count === this._cancel_count) {
        this.load_error.set(describeError(error));
      }
    } finally {
      this.loading.set("");
      if (cancel_count !== this._cancel_count)
        this.loadJobList();
    }
  }
  /**
   * Sets the shown jobs. When this removes the focused element, such as the
   * Cancel button of a job that finished, focus moves to the table.
   */
  setJobList(list) {
    const host = this._job_table()?.nativeElement;
    const focused = document.activeElement;
    const had_focus = !!host && host !== focused && host.contains(focused);
    this.job_list.set(list);
    if (!had_focus)
      return;
    afterNextRender(() => {
      if (!focused?.isConnected)
        host.focus();
    }, { injector: this._injector });
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275PlaceBuildListComponent_BaseFactory;
    return function PlaceBuildListComponent_Factory(__ngFactoryType__) {
      return (\u0275PlaceBuildListComponent_BaseFactory || (\u0275PlaceBuildListComponent_BaseFactory = \u0275\u0275getInheritedFactory(_PlaceBuildListComponent)))(__ngFactoryType__ || _PlaceBuildListComponent);
    };
  })();
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PlaceBuildListComponent, selectors: [["", "admin-build-list", ""]], viewQuery: function PlaceBuildListComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx._job_table, _c0, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance();
    }
  }, features: [\u0275\u0275InheritDefinitionFeature], decls: 42, vars: 64, consts: [["tabs", ""], ["job_table", ""], ["state_template", ""], ["driver_template", ""], ["time_template", ""], ["output_template", ""], ["actions_template", ""], [1, "flex", "h-full", "w-full", "flex-col"], [1, "my-4", "flex", "flex-wrap", "items-center", "gap-2", "px-4"], [1, "flex-1", "text-2xl"], [1, "no-subscript", "w-80", "max-w-full"], ["prefix", "", 1, "prefix"], [1, "relative", "-left-0.5", "text-2xl"], ["type", "search", 3, "ngModelChange", "ngModel", "placeholder"], ["icon", "", "default", "", "ripple", "", 1, "text-xl", 3, "click", "appTooltip"], [1, "border-base-200", "mx-4", "border-b", 3, "selectedIndexChange", "labels", "label", "selectedIndex"], ["tabindex", "-1", "role", "tabpanel", 1, "h-1/2", "w-full", "flex-1", "overflow-auto", "px-4", 3, "id"], ["mode", "indeterminate", 1, "w-full"], ["role", "alert", 1, "px-4", "py-2", "text-sm", "text-(--error-text)"], [1, "mb-4", "block", "text-sm", 3, "data", "columns", "sortable", "empty_message"], [1, "mb-4", "text-center", "text-xs", "opacity-60"], [1, "ml-4"], [1, "flex", "min-w-0", "flex-col", "gap-1", "px-4", "py-2"], [1, "font-medium", "break-all"], [1, "flex", "flex-wrap", "items-center", "gap-x-2", "gap-y-1"], [1, "text-xs", "opacity-60", 3, "appTooltip"], ["tag", ""], [1, "font-mono", "text-xs", "opacity-60", 3, "appTooltip"], [1, "px-4", "py-2", "text-xs"], [3, "appTooltip"], [1, "opacity-60"], [1, "flex", "w-full", "flex-col", "items-start", "gap-1", "px-4", "py-2", "text-xs"], [1, "font-mono", "break-words", "whitespace-pre-wrap", "select-text"], ["btn", "", "ripple", "", 1, "clear", "min-h-7", "px-2", "text-xs"], ["btn", "", "ripple", "", 1, "clear", "min-h-7", "px-2", "text-xs", 3, "click"], [1, "flex", "items-center", "gap-1", "px-2", "py-1"], ["icon", "", "ripple", "", 1, "text-error", 3, "appTooltip"], ["icon", "", "ripple", "", 1, "text-error", 3, "click", "appTooltip"]], template: function PlaceBuildListComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 7)(1, "div", 8)(2, "h2", 9);
      \u0275\u0275text(3);
      \u0275\u0275pipe(4, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "app-form-field", 10)(6, "div", 11)(7, "icon", 12);
      \u0275\u0275text(8, "search");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "input", 13);
      \u0275\u0275pipe(10, "translate");
      \u0275\u0275pipe(11, "translate");
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function PlaceBuildListComponent_Template_input_ngModelChange_9_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.search, $event) || (ctx.search = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(12, "button", 14);
      \u0275\u0275pipe(13, "translate");
      \u0275\u0275pipe(14, "translate");
      \u0275\u0275listener("click", function PlaceBuildListComponent_Template_button_click_12_listener() {
        return ctx.refresh();
      });
      \u0275\u0275elementStart(15, "icon");
      \u0275\u0275text(16, "refresh");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(17, "app-tabs", 15, 0);
      \u0275\u0275pipe(19, "translate");
      \u0275\u0275twoWayListener("selectedIndexChange", function PlaceBuildListComponent_Template_app_tabs_selectedIndexChange_17_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.filter_index, $event) || (ctx.filter_index = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "div", 16, 1);
      \u0275\u0275element(22, "app-progress-bar", 17);
      \u0275\u0275conditionalCreate(23, PlaceBuildListComponent_Conditional_23_Template, 3, 6, "p", 18);
      \u0275\u0275element(24, "simple-table", 19);
      \u0275\u0275pipe(25, "translate");
      \u0275\u0275pipe(26, "translate");
      \u0275\u0275pipe(27, "translate");
      \u0275\u0275pipe(28, "translate");
      \u0275\u0275pipe(29, "translate");
      \u0275\u0275pipe(30, "translate");
      \u0275\u0275conditionalCreate(31, PlaceBuildListComponent_Conditional_31_Template, 3, 7, "p", 20);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(32, PlaceBuildListComponent_ng_template_32_Template, 3, 5, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(34, PlaceBuildListComponent_ng_template_34_Template, 8, 5, "ng-template", null, 3, \u0275\u0275templateRefExtractor)(36, PlaceBuildListComponent_ng_template_36_Template, 3, 1, "ng-template", null, 4, \u0275\u0275templateRefExtractor)(38, PlaceBuildListComponent_ng_template_38_Template, 3, 1, "ng-template", null, 5, \u0275\u0275templateRefExtractor)(40, PlaceBuildListComponent_ng_template_40_Template, 2, 1, "ng-template", null, 6, \u0275\u0275templateRefExtractor);
    }
    if (rf & 2) {
      const tabs_r15 = \u0275\u0275reference(18);
      const state_template_r16 = \u0275\u0275reference(33);
      const driver_template_r17 = \u0275\u0275reference(35);
      const time_template_r18 = \u0275\u0275reference(37);
      const output_template_r19 = \u0275\u0275reference(39);
      const actions_template_r20 = \u0275\u0275reference(41);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 19, "ADMIN.BUILD_LIST_HEADER"), " ");
      \u0275\u0275advance(6);
      \u0275\u0275twoWayProperty("ngModel", ctx.search);
      \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(10, 21, "ADMIN.BUILD_LIST_SEARCH"));
      \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(11, 23, "ADMIN.BUILD_LIST_SEARCH"));
      \u0275\u0275control();
      \u0275\u0275advance(3);
      \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(13, 25, "ADMIN.BUILD_LIST_REFRESH"));
      \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(14, 27, "ADMIN.BUILD_LIST_REFRESH"));
      \u0275\u0275advance(5);
      \u0275\u0275property("labels", ctx.filter_labels())("label", \u0275\u0275pipeBind1(19, 29, "COMMON.FILTER"));
      \u0275\u0275twoWayProperty("selectedIndex", ctx.filter_index);
      \u0275\u0275advance(3);
      \u0275\u0275property("id", tabs_r15.panelId(ctx.filter_index()));
      \u0275\u0275attribute("aria-labelledby", tabs_r15.tabId(ctx.filter_index()));
      \u0275\u0275advance(2);
      \u0275\u0275classProp("invisible", !ctx.loading());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.load_error() ? 23 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("data", ctx.shown_jobs())("columns", \u0275\u0275pureFunction5(58, _c6, \u0275\u0275pureFunction2(43, _c1, \u0275\u0275pipeBind1(25, 31, "ADMIN.BUILD_LIST_FIELD_STATE"), state_template_r16), \u0275\u0275pureFunction2(46, _c2, \u0275\u0275pipeBind1(26, 33, "DRIVERS.SINGULAR"), driver_template_r17), \u0275\u0275pureFunction2(49, _c3, \u0275\u0275pipeBind1(27, 35, "COMMON.UPDATED_AT"), time_template_r18), \u0275\u0275pureFunction2(52, _c4, \u0275\u0275pipeBind1(28, 37, "ADMIN.BUILD_LIST_FIELD_OUTPUT"), output_template_r19), \u0275\u0275pureFunction2(55, _c5, \u0275\u0275pipeBind1(29, 39, "COMMON.ACTIONS"), actions_template_r20)))("sortable", true)("empty_message", \u0275\u0275pipeBind1(30, 41, ctx.job_list().length ? "ADMIN.BUILD_LIST_NO_MATCH" : "ADMIN.BUILD_LIST_EMPTY"));
      \u0275\u0275advance(7);
      \u0275\u0275conditional(ctx.matched_count() > ctx.shown_jobs().length ? 31 : -1);
    }
  }, dependencies: [
    FormsModule,
    DefaultValueAccessor,
    NgControlStatus,
    NgModel,
    FormFieldComponent,
    TabsComponent,
    ProgressBarComponent,
    TooltipDirective,
    IconComponent,
    SimpleTableComponent,
    DatePipe,
    DateFromPipe,
    TranslatePipe
  ], styles: ["\n[_nghost-%COMP%] {\n  height: 100%;\n  width: 100%;\n  min-height: 10rem;\n}\n/*# sourceMappingURL=build-list.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PlaceBuildListComponent, [{
    type: Component,
    args: [{ selector: "[admin-build-list]", template: `
        <div class="flex h-full w-full flex-col">
            <div class="my-4 flex flex-wrap items-center gap-2 px-4">
                <h2 class="flex-1 text-2xl">
                    {{ 'ADMIN.BUILD_LIST_HEADER' | translate }}
                </h2>
                <app-form-field class="no-subscript w-80 max-w-full">
                    <div class="prefix" prefix>
                        <icon class="relative -left-0.5 text-2xl">search</icon>
                    </div>
                    <input
                        type="search"
                        [(ngModel)]="search"
                        [placeholder]="'ADMIN.BUILD_LIST_SEARCH' | translate"
                        [attr.aria-label]="
                            'ADMIN.BUILD_LIST_SEARCH' | translate
                        "
                    />
                </app-form-field>
                <button
                    icon
                    default
                    ripple
                    class="text-xl"
                    [appTooltip]="'ADMIN.BUILD_LIST_REFRESH' | translate"
                    [attr.aria-label]="'ADMIN.BUILD_LIST_REFRESH' | translate"
                    (click)="refresh()"
                >
                    <icon>refresh</icon>
                </button>
            </div>
            <app-tabs
                #tabs
                class="border-base-200 mx-4 border-b"
                [labels]="filter_labels()"
                [label]="'COMMON.FILTER' | translate"
                [(selectedIndex)]="filter_index"
            />
            <!-- Gets focus when a refresh removes the focused element -->
            <div
                #job_table
                tabindex="-1"
                role="tabpanel"
                class="h-1/2 w-full flex-1 overflow-auto px-4"
                [id]="tabs.panelId(filter_index())"
                [attr.aria-labelledby]="tabs.tabId(filter_index())"
            >
                <app-progress-bar
                    mode="indeterminate"
                    class="w-full"
                    [class.invisible]="!loading()"
                />
                @if (load_error()) {
                    <p
                        role="alert"
                        class="px-4 py-2 text-sm text-(--error-text)"
                    >
                        {{
                            'ADMIN.BUILD_LIST_LOAD_ERROR'
                                | translate: { error: load_error() }
                        }}
                    </p>
                }
                <simple-table
                    class="mb-4 block text-sm"
                    [data]="shown_jobs()"
                    [columns]="[
                        {
                            key: 'state',
                            name: 'ADMIN.BUILD_LIST_FIELD_STATE' | translate,
                            content: state_template,
                            size: '7.5rem',
                        },
                        {
                            key: 'driver',
                            name: 'DRIVERS.SINGULAR' | translate,
                            content: driver_template,
                            size: 'minmax(10rem, 1fr)',
                        },
                        {
                            key: 'timestamp',
                            priority: 1,
                            name: 'COMMON.UPDATED_AT' | translate,
                            content: time_template,
                            size: '9rem',
                        },
                        {
                            key: 'message',
                            name: 'ADMIN.BUILD_LIST_FIELD_OUTPUT' | translate,
                            content: output_template,
                            size: 'minmax(12rem, 2fr)',
                        },
                        {
                            key: 'actions',
                            sticky: 'end',
                            name: 'COMMON.ACTIONS' | translate,
                            hide_name: true,
                            content: actions_template,
                            size: '3.5rem',
                            sortable: false,
                        },
                    ]"
                    [sortable]="true"
                    [empty_message]="
                        (job_list().length
                            ? 'ADMIN.BUILD_LIST_NO_MATCH'
                            : 'ADMIN.BUILD_LIST_EMPTY'
                        ) | translate
                    "
                />
                @if (matched_count() > shown_jobs().length) {
                    <p class="mb-4 text-center text-xs opacity-60">
                        {{
                            'ADMIN.BUILD_LIST_LIMITED'
                                | translate
                                    : {
                                          shown: shown_jobs().length,
                                          total: matched_count(),
                                      }
                        }}
                    </p>
                }
            </div>
        </div>
        <ng-template #state_template let-data="data" let-row="row">
            <!-- The dot pulses while the job has not finished -->
            <span
                class="ml-4"
                [attr.status-pill]="stateTone(data)"
                [attr.pulse]="isActive(row) ? '' : null"
            >
                {{ stateLabel(data) | translate }}
            </span>
        </ng-template>
        <ng-template #driver_template let-row="row">
            <div class="flex min-w-0 flex-col gap-1 px-4 py-2">
                <div class="font-medium break-all">{{ row.driver }}</div>
                <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span class="text-xs opacity-60" [appTooltip]="row.repo">
                        {{ repoName(row.repo) }}
                    </span>
                    @if (row.branch) {
                        <span tag>{{ row.branch }}</span>
                    }
                    @if (row.commit) {
                        <span
                            class="font-mono text-xs opacity-60"
                            [appTooltip]="row.commit"
                        >
                            {{ shortCommit(row.commit) }}
                        </span>
                    }
                </div>
            </div>
        </ng-template>
        <ng-template #time_template let-data="data">
            <div class="px-4 py-2 text-xs">
                @if (timeOf(data); as time) {
                    <time
                        [attr.datetime]="data"
                        [appTooltip]="time | date: 'medium'"
                    >
                        {{ time | dateFrom }}
                    </time>
                } @else {
                    <span class="opacity-60">-</span>
                }
            </div>
        </ng-template>
        <ng-template #output_template let-data="data" let-row="row">
            <div
                class="flex w-full flex-col items-start gap-1 px-4 py-2 text-xs"
            >
                @if (data) {
                    @let summary = outputSummary(data);
                    <span
                        class="font-mono break-words whitespace-pre-wrap select-text"
                        [class.text-(--error-text)]="row.state === 'error'"
                        [class.opacity-60]="row.state === 'done'"
                        >{{ summary }}</span
                    >
                    @if (summary !== data) {
                        <button
                            btn
                            ripple
                            class="clear min-h-7 px-2 text-xs"
                            (click)="viewOutput(row)"
                        >
                            {{ 'ADMIN.BUILD_LIST_VIEW_OUTPUT' | translate }}
                        </button>
                    }
                } @else {
                    <span class="opacity-60">
                        {{ 'ADMIN.BUILD_LIST_OUTPUT_EMPTY' | translate }}
                    </span>
                }
            </div>
        </ng-template>
        <ng-template #actions_template let-row="row">
            <div class="flex items-center gap-1 px-2 py-1">
                @if (isActive(row)) {
                    <button
                        icon
                        ripple
                        class="text-error"
                        [appTooltip]="'ADMIN.BUILD_LIST_REMOVE' | translate"
                        [attr.aria-label]="
                            'ADMIN.BUILD_LIST_REMOVE' | translate
                        "
                        (click)="remove(row)"
                    >
                        <icon>cancel</icon>
                    </button>
                }
            </div>
        </ng-template>
    `, imports: [
      DatePipe,
      DateFromPipe,
      FormsModule,
      FormFieldComponent,
      TabsComponent,
      ProgressBarComponent,
      TooltipDirective,
      IconComponent,
      TranslatePipe,
      SimpleTableComponent
    ], styles: ["/* angular:styles/component:css;ec8f84e53cdd709f;/home/runner/work/backoffice/backoffice/src/app/admin/build-list.component.ts */\n:host {\n  height: 100%;\n  width: 100%;\n  min-height: 10rem;\n}\n/*# sourceMappingURL=build-list.component.css.map */\n"] }]
  }], null, { _job_table: [{ type: ViewChild, args: ["job_table", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PlaceBuildListComponent, { className: "PlaceBuildListComponent", filePath: "src/app/admin/build-list.component.ts", lineNumber: 448 });
})();
export {
  PlaceBuildListComponent,
  outputSummary,
  repoName,
  shortCommit
};
//# debugId=03b609da-067a-5ba2-b643-28628135cc9b
//# sourceMappingURL=chunk-FTU3ASF3.js.map
