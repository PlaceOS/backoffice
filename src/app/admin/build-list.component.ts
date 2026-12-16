import { Dialog } from '@angular/cdk/dialog';
import { DatePipe } from '@angular/common';
import {
    afterNextRender,
    Component,
    computed,
    ElementRef,
    inject,
    Injector,
    OnInit,
    signal,
    viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
    build_monitor,
    type BuildMonitorState,
    type BuildMonitorTaskStatus,
} from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';
import { AsyncHandler } from '../common/async-handler.class';
import { describeError } from '../common/errors';
import { escapeHtml } from '../common/general';
import { i18n } from '../common/locale.service';
import { confirmAndRun } from '../overlays/confirm-modal.component';
import { FormFieldComponent } from '../ui/controls/form-field.component';
import { ProgressBarComponent } from '../ui/controls/progress-bar.component';
import { TabsComponent } from '../ui/controls/tabs.component';
import { TooltipDirective } from '../ui/controls/tooltip.directive';
import { IconComponent } from '../ui/icon.component';
import { DateFromPipe } from '../ui/pipes/date-from.pipe';
import { SimpleTableComponent } from '../ui/simple-table.component';
import { TranslatePipe } from '../ui/translate.pipe';

type BuildJob = BuildMonitorTaskStatus;

/** Locale key of the label of each job state */
const STATE_LABELS: Record<BuildMonitorState, string> = {
    pending: 'ADMIN.BUILD_LIST_STATE_PENDING',
    running: 'ADMIN.BUILD_LIST_STATE_RUNNING',
    cancelled: 'ADMIN.BUILD_LIST_STATE_CANCELLED',
    error: 'ADMIN.BUILD_LIST_STATE_ERROR',
    done: 'ADMIN.BUILD_LIST_STATE_DONE',
};

/** Colour of the status pill of each job state. Empty is neutral grey */
const STATE_TONES: Record<
    BuildMonitorState,
    'success' | 'error' | 'info' | ''
> = {
    pending: '',
    running: 'info',
    cancelled: '',
    error: 'error',
    done: 'success',
};

/** States of a job that the user can cancel */
const ACTIVE_STATES: readonly BuildMonitorState[] = ['pending', 'running'];

/** States of a finished job. These jobs can have large output */
const FINISHED_STATES: readonly BuildMonitorState[] = [
    'cancelled',
    'error',
    'done',
];

/**
 * Filters of the job list, in the order of their tabs. A filter with no states
 * shows all the jobs, also jobs in an unknown state
 */
const FILTERS: readonly {
    label: string;
    states?: readonly BuildMonitorState[];
}[] = [
    { label: 'ADMIN.BUILD_LIST_FILTER_ALL' },
    { label: 'ADMIN.BUILD_LIST_FILTER_ACTIVE', states: ACTIVE_STATES },
    { label: 'ADMIN.BUILD_LIST_FILTER_FAILED', states: ['error'] },
    { label: 'ADMIN.BUILD_LIST_STATE_DONE', states: ['done'] },
    { label: 'ADMIN.BUILD_LIST_STATE_CANCELLED', states: ['cancelled'] },
];

/** Milliseconds between refreshes of the active jobs */
const POLL_INTERVAL_MS = 5 * 1000;

/** Milliseconds between refreshes of the finished jobs */
const FINISHED_POLL_INTERVAL_MS = 60 * 1000;

/** Most jobs to show in the table, so a long job history does not make it slow */
const MAX_SHOWN_JOBS = 500;

/** Most jobs to keep from the server. The newest are kept */
const MAX_LOADED_JOBS = 50_000;

/** Most characters of output to show in a table cell */
const MAX_SUMMARY_LENGTH = 500;

/** Most characters before an error line to look for its source location */
const MAX_LOCATION_DISTANCE = 4_000;

/**
 * Jobs of one state. The server sends a message in place of the list when it
 * has none
 */
async function queryJobsInState(state: BuildMonitorState): Promise<BuildJob[]> {
    const data = await build_monitor.monitor({ state }).then(orThrow);
    return Array.isArray(data) ? [...data] : [];
}

/**
 * Jobs in the given states. The API gives only pending jobs when no state is
 * set, so ask for each state. It waits for all requests to settle, also when
 * one fails, so no request runs after it returns.
 */
async function queryBuildJobs(
    states: readonly BuildMonitorState[],
): Promise<BuildJob[]> {
    const results = await Promise.allSettled(states.map(queryJobsInState));
    const failed = results.find(
        (result): result is PromiseRejectedResult =>
            result.status === 'rejected',
    );
    if (failed) throw failed.reason;
    return results.flatMap((result) =>
        result.status === 'fulfilled' ? result.value : [],
    );
}

/**
 * One list of the jobs, newest first. A job can change state between two
 * requests and come back twice: it shows once, in the later state.
 */
function mergeJobs(jobs: readonly BuildJob[]): BuildJob[] {
    const order = Object.keys(STATE_LABELS) as BuildMonitorState[];
    // In the order a job goes through, so a later state wins
    const sorted = [...jobs].sort(
        (a, b) => order.indexOf(a.state) - order.indexOf(b.state),
    );
    const by_id = new Map(sorted.map((job) => [job.id, job]));
    // ISO timestamps sort as text. Sort before the limit, to keep the newest
    return [...by_id.values()]
        .sort(
            (a, b) =>
                (b.timestamp ?? '').localeCompare(a.timestamp ?? '') ||
                (a.id ?? '').localeCompare(b.id ?? ''),
        )
        .slice(0, MAX_LOADED_JOBS);
}

/** Text of a job that the search matches. Not the output, as it can be large */
function searchText(job: BuildJob) {
    return [job.driver, job.repo, job.branch, job.commit]
        .join(' ')
        .toLowerCase();
}

/**
 * Short name of a repository, such as `PlaceOS/drivers` for
 * `https://github.com/PlaceOS/drivers.git`. Other values show as they are.
 */
export function repoName(repo: string) {
    const path = (repo ?? '')
        .replace(/^[a-z][a-z0-9+.-]*:\/\/[^/]+\//i, '')
        .replace(/(\.git)?\/?$/, '');
    return path || repo;
}

/**
 * Short form of the output of a job for the table. Crystal prints the cause of
 * a failed build last, after up to thousands of lines of macro expansion, so
 * this is the last `Error:` line and the `In file:line:column` line above it.
 * Output with no error line is cut to `MAX_SUMMARY_LENGTH` characters.
 */
export function outputSummary(message: string) {
    const text = message ?? '';
    // Start of the last line that starts with `Error: `, or -1
    const last_error = text.lastIndexOf('\nError: ');
    const error_at =
        last_error >= 0 ? last_error + 1 : text.startsWith('Error: ') ? 0 : -1;
    if (error_at < 0) {
        return text.length > MAX_SUMMARY_LENGTH
            ? `${text.slice(0, MAX_SUMMARY_LENGTH)}…`
            : text;
    }
    const line_end = text.indexOf('\n', error_at);
    const error = text
        .slice(error_at, line_end < 0 ? undefined : line_end)
        .slice(0, MAX_SUMMARY_LENGTH);
    const location_at = text.lastIndexOf('\nIn ', error_at);
    if (location_at < 0 || error_at - location_at > MAX_LOCATION_DISTANCE) {
        return error;
    }
    const location_end = text.indexOf('\n', location_at + 1);
    const location = text.slice(location_at + 1, location_end);
    return `${location}\n${error}`;
}

/** First 7 characters of a commit hash. Other values, such as HEAD, show as they are */
export function shortCommit(commit: string) {
    return /^[0-9a-f]{8,}$/i.test(commit ?? '') ? commit.slice(0, 7) : commit;
}

function cancelBuildJob(job: string) {
    return build_monitor.cancel({ job }).then(orThrow);
}

@Component({
    selector: '[admin-build-list]',
    template: `
        <div class="flex h-full w-full flex-col">
            <div class="my-4 flex flex-wrap items-center gap-2 px-4">
                <h2 class="page-heading flex-auto">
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
    `,
    styles: [
        `
            :host {
                height: 100%;
                width: 100%;
                min-height: 10rem;
            }
        `,
    ],
    imports: [
        DatePipe,
        DateFromPipe,
        FormsModule,
        FormFieldComponent,
        TabsComponent,
        ProgressBarComponent,
        TooltipDirective,
        IconComponent,
        TranslatePipe,
        SimpleTableComponent,
    ],
})
export class PlaceBuildListComponent extends AsyncHandler implements OnInit {
    private _dialog = inject(Dialog);
    private _injector = inject(Injector);
    private _job_table = viewChild<ElementRef<HTMLElement>>('job_table');
    /** Jobs that are pending or running, from the last refresh */
    private _active_jobs: BuildJob[] = [];
    /** Jobs that have finished, from the last refresh of them */
    private _finished_jobs: BuildJob[] = [];
    /** Whether the next refresh must also load the finished jobs */
    private _finished_stale = true;
    /** Count of jobs cancelled. A refresh that started before a cancel is old */
    private _cancel_count = 0;

    public readonly loading = signal('');
    public readonly job_list = signal<BuildJob[]>([]);
    /** Text of the error of the last refresh, or empty when it loaded */
    public readonly load_error = signal('');
    /** Index in `FILTERS` of the selected filter tab */
    public readonly filter_index = signal(0);
    /** Text to find in the driver, repository, branch or commit of a job */
    public readonly search = signal('');

    /** Jobs that match the search, ignoring the state filter */
    private readonly _found_jobs = computed(() => {
        const search = this.search().trim().toLowerCase();
        const jobs = this.job_list();
        return search
            ? jobs.filter((job) => searchText(job).includes(search))
            : jobs;
    });

    /** Label of each filter tab, with its count of jobs */
    public readonly filter_labels = computed(() => {
        const jobs = this._found_jobs();
        return FILTERS.map(({ label, states }) => {
            const count = states
                ? jobs.filter((job) => states.includes(job.state)).length
                : jobs.length;
            return `${i18n(label)} (${count})`;
        });
    });

    /** Jobs that match the search and the selected filter */
    private readonly _matched_jobs = computed(() => {
        const { states } = FILTERS[this.filter_index()] ?? FILTERS[0];
        const jobs = this._found_jobs();
        return states ? jobs.filter((job) => states.includes(job.state)) : jobs;
    });

    /** Count of jobs that match the search and the selected filter */
    public readonly matched_count = computed(() => this._matched_jobs().length);

    /** Newest jobs that match, up to `MAX_SHOWN_JOBS` */
    public readonly shown_jobs = computed(() =>
        this._matched_jobs().slice(0, MAX_SHOWN_JOBS),
    );

    public readonly repoName = repoName;
    public readonly outputSummary = outputSummary;
    public readonly shortCommit = shortCommit;

    public ngOnInit() {
        this.loadJobList();
        // Refresh so the user sees when a job changes state
        this.interval('poll', () => this.loadJobList(), POLL_INTERVAL_MS);
        this.interval(
            'poll_finished',
            () => (this._finished_stale = true),
            FINISHED_POLL_INTERVAL_MS,
        );
    }

    /** Locale key of the label of a job state */
    public stateLabel(state: BuildMonitorState) {
        return STATE_LABELS[state] ?? state;
    }

    /** Status pill colour of a job state. Neutral for an unknown state */
    public stateTone(state: BuildMonitorState) {
        return STATE_TONES[state] ?? '';
    }

    /** Time of an ISO timestamp, or 0 when it is not a valid time */
    public timeOf(timestamp: string) {
        return Date.parse(timestamp) || 0;
    }

    /**
     * Loads all the jobs now, also the finished jobs. During a load, the
     * next load gets them
     */
    public refresh() {
        this._finished_stale = true;
        this.loadJobList();
    }

    /** Opens the full output of a job, which can be thousands of lines */
    public async viewOutput(job: BuildJob) {
        // Loaded on use, as the viewer is large
        const { ViewResponseModalComponent } = await import(
            '../overlays/view-response-modal.component'
        );
        this._dialog.open(ViewResponseModalComponent, {
            data: {
                title: i18n('ADMIN.BUILD_LIST_OUTPUT_TITLE', {
                    driver: job.driver,
                }),
                content: job.message,
            },
        });
    }

    /** Whether the job has not finished, so the user can cancel it */
    public isActive(job: BuildJob) {
        return ACTIVE_STATES.includes(job.state);
    }

    public async remove(i: BuildJob) {
        const removed = await confirmAndRun(
            this._dialog,
            {
                title: i18n('ADMIN.BUILD_LIST_REMOVE'),
                content: i18n('ADMIN.BUILD_LIST_REMOVE_MSG', {
                    driver: escapeHtml(i.driver),
                    repo: escapeHtml(i.repo),
                }),
                icon: { type: 'icon', content: 'cancel' },
                confirm_text: 'ADMIN.BUILD_LIST_REMOVE',
                cancel_text: 'ADMIN.BUILD_LIST_KEEP',
                destructive: true,
            },
            {
                loading: i18n('ADMIN.BUILD_LIST_REMOVE_LOADING'),
                action: () => cancelBuildJob(i.id),
                error: (error) =>
                    i18n('ADMIN.BUILD_LIST_REMOVE_ERROR', { error }),
                success: i18n('ADMIN.BUILD_LIST_REMOVE_SUCCESS'),
            },
        );
        if (!removed) return;
        this._cancel_count++;
        this._active_jobs = this._active_jobs.filter(({ id }) => id !== i.id);
        this._finished_stale = true;
        this.setJobList(this.job_list().filter(({ id }) => id !== i.id));
        // When a refresh is in progress, it loads again after it settles
        this.loadJobList();
    }

    /**
     * Loads the job list. It loads the active jobs each time, and the finished
     * jobs when they are stale or an active job has left the active list.
     * It skips the load while the page is hidden or a load is in progress.
     * A failed load keeps the last list and sets `load_error`.
     */
    public async loadJobList() {
        if (this.loading() || document.hidden) return;
        this.loading.set('Loading build jobs...');
        const cancel_count = this._cancel_count;
        try {
            // Active jobs first: a job that finishes after this query is in
            // the finished query that follows, so it does not disappear
            const active = await queryBuildJobs(ACTIVE_STATES);
            const ids = new Set(active.map(({ id }) => id));
            // A job that left the active list has finished: get its new state
            const load_finished =
                this._finished_stale ||
                this._active_jobs.some(({ id }) => !ids.has(id));
            const finished = load_finished
                ? await queryBuildJobs(FINISHED_STATES)
                : this._finished_jobs;
            // A cancel removed a job that this result can still show as active
            if (cancel_count !== this._cancel_count) return;
            this._active_jobs = active;
            this._finished_jobs = finished;
            if (load_finished) this._finished_stale = false;
            this.setJobList(mergeJobs([...active, ...finished]));
            this.load_error.set('');
        } catch (error) {
            if (cancel_count === this._cancel_count) {
                this.load_error.set(describeError(error));
            }
        } finally {
            this.loading.set('');
            // Load once more for the result that was discarded
            if (cancel_count !== this._cancel_count) this.loadJobList();
        }
    }

    /**
     * Sets the shown jobs. When this removes the focused element, such as the
     * Cancel button of a job that finished, focus moves to the table.
     */
    private setJobList(list: BuildJob[]) {
        const host = this._job_table()?.nativeElement;
        const focused = document.activeElement;
        const had_focus = !!host && host !== focused && host.contains(focused);
        this.job_list.set(list);
        if (!had_focus) return;
        afterNextRender(
            () => {
                if (!focused?.isConnected) host.focus();
            },
            { injector: this._injector },
        );
    }
}
