import {
  clusterFromStatus,
  processFromStatus
} from "./chunk-2ECNZAJC.js";
import {
  SimpleTableComponent
} from "./chunk-ZSJ3RWDP.js";
import "./chunk-VQBUXMUF.js";
import {
  reportLoadError
} from "./chunk-VZBTTKYY.js";
import {
  toSignal
} from "./chunk-45KSUBOM.js";
import {
  CONFIRM_METADATA,
  ConfirmModalComponent
} from "./chunk-D6VWQCFT.js";
import "./chunk-ELXP65RZ.js";
import "./chunk-SYS5IYB6.js";
import {
  ProgressBarComponent
} from "./chunk-JYFPJH6N.js";
import {
  describeError
} from "./chunk-TCQX5TOL.js";
import {
  ActivatedRoute,
  RouterLink,
  RouterModule
} from "./chunk-T3FLJUD4.js";
import {
  notifyError
} from "./chunk-PFBYCF3F.js";
import {
  AsyncHandler
} from "./chunk-A6VGRDHN.js";
import "./chunk-OTF7M54K.js";
import {
  FormFieldComponent
} from "./chunk-UDLSWN6F.js";
import "./chunk-AY4XICOG.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-XTSGXPDQ.js";
import "./chunk-3NHYYNWQ.js";
import {
  Dialog
} from "./chunk-VVR274MA.js";
import {
  TranslatePipe
} from "./chunk-Q6IICGMR.js";
import {
  i18n
} from "./chunk-ZSDF5GJ3.js";
import {
  cluster_exports
} from "./chunk-SGELKTWT.js";
import {
  orThrow
} from "./chunk-WBNSBJJ6.js";
import "./chunk-RLM3T7XG.js";
import {
  IconComponent
} from "./chunk-QIIGN5M4.js";
import "./chunk-MPVATYYR.js";
import {
  TooltipDirective
} from "./chunk-YKSJMJQR.js";
import "./chunk-MYWDYMDC.js";
import "./chunk-2566FKCY.js";
import "./chunk-A5R57BAV.js";
import {
  Component,
  computed,
  effect,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction5,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-T5QDWZ72.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// src/app/admin/cluster-details/cluster-task-list.component.ts
var _c0 = () => ["/admin", "clusters"];
var _c1 = (a0, a1) => ({ key: "id", sticky: "start", name: a0, content: a1 });
var _c2 = (a0, a1) => ({ key: "cpu_usage", align: "end", name: a0, content: a1, size: "6rem" });
var _c3 = (a0, a1) => ({ key: "used_memory", align: "end", name: a0, size: "7rem", content: a1 });
var _c4 = (a0) => ({ key: "module_instances", priority: 1, align: "end", name: a0, size: "6rem" });
var _c5 = (a0, a1) => ({ key: "actions", sticky: "end", name: a0, hide_name: true, content: a1, size: "3.5rem", sortable: false });
var _c6 = (a0, a1, a2, a3, a4) => [a0, a1, a2, a3, a4];
function PlaceClusterTaskListComponent_ng_template_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "div", 18);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 19)(4, "span", 20);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 21);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 22);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const row_r2 = ctx.row;
    const details_r3 = \u0275\u0275nextContext().taskDetails(row_r2.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", details_r3.path, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(details_r3.type);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(details_r3.arch);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", details_r3.hash, " ");
  }
}
function PlaceClusterTaskListComponent_ng_template_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = ctx.row;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r4.cpu_usage.toFixed(2), "% ");
  }
}
function PlaceClusterTaskListComponent_ng_template_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const usage_r5 = ctx.data;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", usage_r5, " ");
  }
}
function PlaceClusterTaskListComponent_ng_template_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 25)(1, "button", 26);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275listener("click", function PlaceClusterTaskListComponent_ng_template_33_Template_button_click_1_listener() {
      const row_r7 = \u0275\u0275restoreView(_r6).row;
      const ctx_r7 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r7.confirmKillProcess(row_r7));
    });
    \u0275\u0275elementStart(4, "icon");
    \u0275\u0275text(5, "delete");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const row_r7 = ctx.row;
    \u0275\u0275advance();
    \u0275\u0275property("appTooltip", \u0275\u0275pipeBind1(2, 2, "ADMIN.CLUSTER_PROCESS_KILL"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(3, 4, "ADMIN.CLUSTER_PROCESS_KILL") + ": " + row_r7.id);
  }
}
var task_details = {};
var PlaceClusterTaskListComponent = class _PlaceClusterTaskListComponent extends AsyncHandler {
  _dialog = inject(Dialog);
  _route = inject(ActivatedRoute);
  cluster = signal(
    null,
    ...ngDevMode ? [{ debugName: "cluster" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Whether the task list is updating */
  loading = signal(
    false,
    ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** ID of the process being killed */
  killing = signal(
    "",
    ...ngDevMode ? [{ debugName: "killing" }] : (
      /* istanbul ignore next */
      []
    )
  );
  process_list = signal(
    [],
    ...ngDevMode ? [{ debugName: "process_list" }] : (
      /* istanbul ignore next */
      []
    )
  );
  filter = signal(
    "",
    ...ngDevMode ? [{ debugName: "filter" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _param_map = toSignal(this._route.paramMap, {
    initialValue: this._route.snapshot.paramMap
  });
  _cluster_id = computed(
    () => this._param_map().get("id"),
    ...ngDevMode ? [{ debugName: "_cluster_id" }] : (
      /* istanbul ignore next */
      []
    )
  );
  filtered_list = computed(
    () => this.process_list().filter((item) => item.id.toLowerCase().includes(this.filter().toLowerCase())),
    ...ngDevMode ? [{ debugName: "filtered_list" }] : (
      /* istanbul ignore next */
      []
    )
  );
  taskDetails(id) {
    if (task_details[id])
      return task_details[id];
    const [type, ...path] = id.split("_");
    const arch = path.pop();
    const hash = path.pop();
    task_details[id] = {
      type,
      path: path.join("/"),
      hash,
      arch
    };
    return task_details[id];
  }
  constructor() {
    super();
    effect(() => {
      const cluster_id = this._cluster_id();
      if (cluster_id) {
        void this.loadCluster(cluster_id);
      }
    });
  }
  ngOnInit() {
    this.interval("poll", () => {
      if (document.hidden || this.loading())
        return;
      this.updateProcessList();
    }, 15 * 1e3);
    this.updateProcessList();
  }
  confirmKillProcess(process) {
    const ref = this._dialog.open(ConfirmModalComponent, __spreadProps(__spreadValues({}, CONFIRM_METADATA), {
      data: {
        title: i18n("ADMIN.CLUSTER_PROCESS_KILL"),
        content: i18n("ADMIN.CLUSTER_PROCESS_KILL_MSG", {
          id: process.id
        }),
        icon: { type: "icon", content: "delete" }
      }
    }));
    this.subscription("confirm_kill", ref.componentInstance.event.subscribe((event) => {
      if (event.reason === "done") {
        this.killing.set(process.id);
        ref.componentInstance.loading.set(i18n("ADMIN.CLUSTER_PROCESS_KILL_LOADING"));
        this.killProcess(process).then(() => {
          this.killing.set(null);
          ref.close();
        }, (err) => {
          ref.componentInstance?.loading.set("");
          this.killing.set(null);
          notifyError(i18n("ADMIN.CLUSTER_PROCESS_KILL_ERROR", {
            error: describeError(err)
          }));
          ref.close();
        });
      }
    }));
  }
  killProcess(process) {
    return cluster_exports.destroy({ id: this.cluster().id, driver: process.id }).then(orThrow);
  }
  async loadCluster(id) {
    const clusters = await cluster_exports.nodes({ include_status: false }).then(orThrow).then((nodes) => nodes.map(clusterFromStatus)).catch((err) => {
      notifyError(`Failed to load cluster. Error: ${describeError(err)}`);
      return [];
    });
    const match = clusters.find((_) => _.id === id) || null;
    this.cluster.set(match);
    if (!match)
      this.process_list.set([]);
    this.updateProcessList();
  }
  /** Whether the last process list load failed */
  _load_failed = false;
  async updateProcessList() {
    const cluster = this.cluster();
    if (!cluster)
      return;
    this.loading.set(true);
    const list = await cluster_exports.show({ id: cluster.id, include_status: true }).then(orThrow).then((drivers) => drivers.map((driver) => processFromStatus(cluster.id, driver))).then((list2) => {
      this._load_failed = false;
      return list2;
    }).catch((error) => {
      if (this._load_failed)
        return [];
      this._load_failed = true;
      return reportLoadError([])(error);
    });
    if (cluster !== this.cluster())
      return;
    this.process_list.set(list.sort((a, b) => b.module_instances - a.module_instances));
    this.loading.set(false);
  }
  static \u0275fac = function PlaceClusterTaskListComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PlaceClusterTaskListComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PlaceClusterTaskListComponent, selectors: [["engine-cluster-task-list"]], features: [\u0275\u0275InheritDefinitionFeature], decls: 35, vars: 54, consts: [["name_template", ""], ["cpu_template", ""], ["memory_template", ""], ["actions_template", ""], [1, "h-full", "w-full", "overflow-auto"], [1, "border-base-300", "bg-base-200", "sticky", "top-0", "left-0", "z-20", "m-4", "mb-4", "flex", "w-[calc(100%-2rem)]", "items-center", "rounded-sm", "border", "p-2"], ["icon", "", "ripple", "", 3, "routerLink"], [1, "text-lg", "font-medium"], [1, "flex-1"], [1, "no-subscript", "bg-base-100", "rounded-sm"], ["prefix", "", 1, "prefix"], [1, "relative", "-left-0.5", "text-2xl"], [3, "ngModelChange", "ngModel", "placeholder"], [1, "px-4"], ["mode", "indeterminate", 1, "w-full"], [1, "mb-4", "w-full", "overflow-auto", "px-4"], [1, "block", "text-sm", 3, "data", "columns", "sortable", "empty_message"], [1, "flex", "min-w-0", "flex-col", "gap-1", "px-4", "py-2"], [1, "font-mono", "font-medium", "break-all"], [1, "flex", "flex-wrap", "items-center", "gap-2"], ["tag", "info"], ["tag", ""], [1, "font-mono", "text-xs", "opacity-60"], [1, "w-full", "px-4", "py-3", "text-right"], [1, "w-full", "px-4", "py-3", "text-right", "font-mono", "text-xs"], [1, "mx-auto", "flex", "items-center", "gap-1", "px-2", "py-1"], ["icon", "", "default", "", "error", "", "ripple", "", 3, "click", "appTooltip"]], template: function PlaceClusterTaskListComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 4)(1, "div", 5)(2, "a", 6);
      \u0275\u0275pipe(3, "translate");
      \u0275\u0275elementStart(4, "icon");
      \u0275\u0275text(5, "arrow_back");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(6, "h3", 7);
      \u0275\u0275text(7);
      \u0275\u0275pipe(8, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275element(9, "div", 8);
      \u0275\u0275elementStart(10, "app-form-field", 9)(11, "div", 10)(12, "icon", 11);
      \u0275\u0275text(13, " search ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(14, "input", 12);
      \u0275\u0275pipe(15, "translate");
      \u0275\u0275pipe(16, "translate");
      \u0275\u0275controlCreate();
      \u0275\u0275twoWayListener("ngModelChange", function PlaceClusterTaskListComponent_Template_input_ngModelChange_14_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.filter, $event) || (ctx.filter = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(17, "div", 13);
      \u0275\u0275element(18, "app-progress-bar", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "div", 15);
      \u0275\u0275element(20, "simple-table", 16);
      \u0275\u0275pipe(21, "translate");
      \u0275\u0275pipe(22, "translate");
      \u0275\u0275pipe(23, "translate");
      \u0275\u0275pipe(24, "translate");
      \u0275\u0275pipe(25, "translate");
      \u0275\u0275pipe(26, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(27, PlaceClusterTaskListComponent_ng_template_27_Template, 10, 4, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(29, PlaceClusterTaskListComponent_ng_template_29_Template, 2, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(31, PlaceClusterTaskListComponent_ng_template_31_Template, 2, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(33, PlaceClusterTaskListComponent_ng_template_33_Template, 6, 6, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
    }
    if (rf & 2) {
      const name_template_r9 = \u0275\u0275reference(28);
      const cpu_template_r10 = \u0275\u0275reference(30);
      const memory_template_r11 = \u0275\u0275reference(32);
      const actions_template_r12 = \u0275\u0275reference(34);
      \u0275\u0275advance(2);
      \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(33, _c0));
      \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(3, 13, "COMMON.BACK"));
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(8, 15, "ADMIN.CLUSTER"), " - ", ctx.cluster()?.hostname, " ");
      \u0275\u0275advance(7);
      \u0275\u0275twoWayProperty("ngModel", ctx.filter);
      \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(15, 17, "ADMIN.CLUSTERS_SEARCH_PROCESSES"));
      \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(16, 19, "ADMIN.CLUSTERS_SEARCH_PROCESSES"));
      \u0275\u0275control();
      \u0275\u0275advance(4);
      \u0275\u0275classProp("invisible", !ctx.loading());
      \u0275\u0275advance(2);
      \u0275\u0275property("data", ctx.filtered_list())("columns", \u0275\u0275pureFunction5(48, _c6, \u0275\u0275pureFunction2(34, _c1, \u0275\u0275pipeBind1(21, 21, "COMMON.FIELD_NAME"), name_template_r9), \u0275\u0275pureFunction2(37, _c2, \u0275\u0275pipeBind1(22, 23, "ADMIN.CLUSTERS_FIELD_CPU_USAGE"), cpu_template_r10), \u0275\u0275pureFunction2(40, _c3, \u0275\u0275pipeBind1(23, 25, "ADMIN.CLUSTERS_FIELD_MEMORY_USAGE"), memory_template_r11), \u0275\u0275pureFunction1(43, _c4, \u0275\u0275pipeBind1(24, 27, "ADMIN.CLUSTERS_FIELD_INSTANCES")), \u0275\u0275pureFunction2(45, _c5, \u0275\u0275pipeBind1(25, 29, "COMMON.ACTIONS"), actions_template_r12)))("sortable", true)("empty_message", \u0275\u0275pipeBind1(26, 31, "ADMIN.CLUSTER_PROCESSES_EMPTY"));
    }
  }, dependencies: [
    ProgressBarComponent,
    TooltipDirective,
    FormFieldComponent,
    SimpleTableComponent,
    IconComponent,
    FormsModule,
    DefaultValueAccessor,
    NgControlStatus,
    NgModel,
    RouterModule,
    RouterLink,
    TranslatePipe
  ], styles: ["\n[_nghost-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  width: 100%;\n}\n/*# sourceMappingURL=cluster-task-list.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PlaceClusterTaskListComponent, [{
    type: Component,
    args: [{ selector: "engine-cluster-task-list", template: `
        <div class="h-full w-full overflow-auto">
            <div
                class="border-base-300 bg-base-200 sticky top-0 left-0 z-20 m-4 mb-4 flex w-[calc(100%-2rem)] items-center rounded-sm border p-2"
            >
                <a
                    icon
                    ripple
                    [routerLink]="['/admin', 'clusters']"
                    [attr.aria-label]="'COMMON.BACK' | translate"
                >
                    <icon>arrow_back</icon>
                </a>
                <h3 class="text-lg font-medium">
                    {{ 'ADMIN.CLUSTER' | translate }} -
                    {{ cluster()?.hostname }}
                </h3>
                <div class="flex-1"></div>
                <app-form-field class="no-subscript bg-base-100 rounded-sm">
                    <div class="prefix" prefix>
                        <icon class="relative -left-0.5 text-2xl">
                            search
                        </icon>
                    </div>
                    <input
                        [attr.aria-label]="
                            'ADMIN.CLUSTERS_SEARCH_PROCESSES' | translate
                        "
                        [(ngModel)]="filter"
                        [placeholder]="
                            'ADMIN.CLUSTERS_SEARCH_PROCESSES' | translate
                        "
                    />
                </app-form-field>
            </div>
            <div class="px-4">
                <app-progress-bar
                    mode="indeterminate"
                    class="w-full"
                    [class.invisible]="!loading()"
                />
            </div>
            <div class="mb-4 w-full overflow-auto px-4">
                <simple-table
                    class="block text-sm"
                    [data]="filtered_list()"
                    [columns]="[
                        {
                            key: 'id',
                            sticky: 'start',
                            name: 'COMMON.FIELD_NAME' | translate,
                            content: name_template,
                        },
                        {
                            key: 'cpu_usage',
                            align: 'end',
                            name: 'ADMIN.CLUSTERS_FIELD_CPU_USAGE' | translate,
                            content: cpu_template,
                            size: '6rem',
                        },
                        {
                            key: 'used_memory',
                            align: 'end',
                            name:
                                'ADMIN.CLUSTERS_FIELD_MEMORY_USAGE' | translate,
                            size: '7rem',
                            content: memory_template,
                        },
                        {
                            key: 'module_instances',
                            priority: 1,
                            align: 'end',
                            name: 'ADMIN.CLUSTERS_FIELD_INSTANCES' | translate,
                            size: '6rem',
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
                        'ADMIN.CLUSTER_PROCESSES_EMPTY' | translate
                    "
                />
            </div>
        </div>
        <ng-template #name_template let-row="row">
            @let details = taskDetails(row.id);
            <div class="flex min-w-0 flex-col gap-1 px-4 py-2">
                <div class="font-mono font-medium break-all">
                    {{ details.path }}
                </div>
                <div class="flex flex-wrap items-center gap-2">
                    <span tag="info">{{ details.type }}</span>
                    <span tag>{{ details.arch }}</span>
                    <span class="font-mono text-xs opacity-60">
                        {{ details.hash }}
                    </span>
                </div>
            </div>
        </ng-template>
        <ng-template #cpu_template let-row="row">
            <div class="w-full px-4 py-3 text-right">
                {{ row.cpu_usage.toFixed(2) }}%
            </div>
        </ng-template>
        <ng-template #memory_template let-usage="data">
            <div class="w-full px-4 py-3 text-right font-mono text-xs">
                {{ usage }}
            </div>
        </ng-template>
        <ng-template #actions_template let-row="row">
            <div class="mx-auto flex items-center gap-1 px-2 py-1">
                <button
                    icon
                    default
                    error
                    ripple
                    [appTooltip]="'ADMIN.CLUSTER_PROCESS_KILL' | translate"
                    [attr.aria-label]="
                        ('ADMIN.CLUSTER_PROCESS_KILL' | translate) +
                        ': ' +
                        row.id
                    "
                    (click)="confirmKillProcess(row)"
                >
                    <icon>delete</icon>
                </button>
            </div>
        </ng-template>
    `, imports: [
      ProgressBarComponent,
      TooltipDirective,
      FormFieldComponent,
      SimpleTableComponent,
      IconComponent,
      TranslatePipe,
      FormsModule,
      RouterModule
    ], styles: ["/* angular:styles/component:css;bedd537cbc2c0724;/home/runner/work/backoffice/backoffice/src/app/admin/cluster-details/cluster-task-list.component.ts */\n:host {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  width: 100%;\n}\n/*# sourceMappingURL=cluster-task-list.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PlaceClusterTaskListComponent, { className: "PlaceClusterTaskListComponent", filePath: "src/app/admin/cluster-details/cluster-task-list.component.ts", lineNumber: 200 });
})();
export {
  PlaceClusterTaskListComponent
};
//# debugId=626c3aae-933b-5ba7-883c-a3542408cff7
//# sourceMappingURL=chunk-MTUD6KLH.js.map
