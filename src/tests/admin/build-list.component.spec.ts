import { Dialog } from '@angular/cdk/dialog';
import { TestBed } from '@angular/core/testing';
import {
    build_monitor,
    type BuildMonitorState,
    type BuildMonitorTaskStatus,
} from '@placeos/ts-client';
import { mockReply } from '@placeos/ts-client/compat';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
    outputSummary,
    PlaceBuildListComponent,
    repoName,
    shortCommit,
} from '../../app/admin/build-list.component';
vi.mock('@placeos/ts-client', { spy: true });
// Confirm each cancel and run its action, with no dialog
vi.mock('../../app/overlays/confirm-modal.component', () => ({
    confirmAndRun: async (
        _: unknown,
        __: unknown,
        options: { action: () => Promise<unknown> },
    ) => {
        await options.action();
        return true;
    },
}));

type MonitorReply = Awaited<ReturnType<typeof build_monitor.monitor>>;

/** Cancel button of a job row */
const CANCEL_BUTTON = '[data-row] button[icon]';

const job = (
    state: BuildMonitorState,
    id = 'job-1',
    changes: Partial<BuildMonitorTaskStatus> = {},
): BuildMonitorTaskStatus => ({
    state,
    id,
    message: '',
    driver: 'drivers/place/meet.cr',
    repo: 'drivers',
    branch: 'master',
    commit: 'abc123',
    timestamp: '2026-01-01T00:00:00Z',
    ...changes,
});

/** A promise and the function that resolves it */
function deferred() {
    let resolve: (reply: MonitorReply) => void = () => undefined;
    const promise = new Promise<MonitorReply>((done) => (resolve = done));
    return { promise, resolve };
}

/**
 * The component, with a monitor API that gives `reply(state)` for the jobs of
 * each state. `render` uses the real template.
 */
async function setup(
    reply: (state: BuildMonitorState) => Promise<MonitorReply> | MonitorReply,
    render = false,
) {
    vi.useFakeTimers();
    const monitor = vi
        .mocked(build_monitor.monitor)
        .mockImplementation(async (input) =>
            reply(input?.state as BuildMonitorState),
        );
    TestBed.configureTestingModule({
        imports: [PlaceBuildListComponent],
        providers: [{ provide: Dialog, useValue: { open: vi.fn() } }],
    });
    if (!render) {
        TestBed.overrideComponent(PlaceBuildListComponent, {
            set: { template: '' },
        });
    }
    await TestBed.compileComponents();
    const fixture = TestBed.createComponent(PlaceBuildListComponent);
    fixture.detectChanges();
    await vi.advanceTimersByTimeAsync(0);
    return { fixture, component: fixture.componentInstance, monitor };
}

/** States asked for since the last `mockClear` */
function askedStates() {
    return vi
        .mocked(build_monitor.monitor)
        .mock.calls.map(([input]) => input?.state);
}

describe('PlaceBuildListComponent', () => {
    afterEach(() => {
        TestBed.resetTestingModule();
        vi.useRealTimers();
        vi.restoreAllMocks();
    });

    it('refreshes the jobs, so a finished job shows its new state', async () => {
        let job_state: BuildMonitorState = 'running';
        const { fixture, component } = await setup((state) =>
            mockReply(state === job_state ? [job(job_state)] : []),
        );
        expect(component.job_list().map((_) => _.state)).toEqual(['running']);

        job_state = 'done';
        await vi.advanceTimersByTimeAsync(5 * 1000);

        expect(component.job_list().map((_) => _.state)).toEqual(['done']);
        fixture.destroy();
    });

    it('polls the active jobs often and the finished jobs slowly', async () => {
        const { fixture, monitor } = await setup(() => mockReply([]));
        monitor.mockClear();

        await vi.advanceTimersByTimeAsync(5 * 1000);
        expect(askedStates()).toEqual(['pending', 'running']);

        await vi.advanceTimersByTimeAsync(60 * 1000);
        expect(askedStates().filter((_) => _ === 'done')).toHaveLength(1);
        fixture.destroy();
    });

    it('shows a job that finishes between the active and finished queries', async () => {
        let job_state: BuildMonitorState = 'running';
        let open: () => void = () => undefined;
        const opened = new Promise<void>((done) => (open = done));
        // The server reads the job state when it replies. The active reply
        // comes after the job finishes
        const { fixture, component } = await setup(async (state) => {
            if (state === 'running') await opened;
            return mockReply(state === job_state ? [job(job_state)] : []);
        });

        job_state = 'done';
        open();
        await vi.advanceTimersByTimeAsync(0);

        expect(component.job_list().map((_) => _.state)).toEqual(['done']);
        fixture.destroy();
    });

    it('waits for all requests of a load before the next load', async () => {
        const running = deferred();
        const { fixture, component, monitor } = await setup((state) =>
            state === 'running'
                ? running.promise
                : state === 'pending'
                  ? { ok: false, error: { kind: 'network', message: 'Down' } }
                  : mockReply([]),
        );
        const calls = monitor.mock.calls.length;

        await vi.advanceTimersByTimeAsync(5 * 1000);
        expect(component.loading()).toBeTruthy();
        expect(monitor.mock.calls.length).toBe(calls);

        running.resolve(mockReply([]));
        await vi.advanceTimersByTimeAsync(0);
        expect(component.loading()).toBe('');
        expect(component.load_error()).toContain('Down');
        fixture.destroy();
    });

    it('does not show a cancelled job again from an older poll', async () => {
        let cancelled = false;
        let late_poll: ReturnType<typeof deferred> | undefined;
        const refresh = deferred();
        const { fixture, component } = await setup((state) => {
            if (state === 'running' && late_poll) return late_poll.promise;
            if (state === 'running' && !cancelled) {
                return mockReply([job('running')]);
            }
            if (state === 'cancelled' && cancelled) return refresh.promise;
            return mockReply([]);
        });
        vi.mocked(build_monitor.cancel).mockImplementation(async () => {
            cancelled = true;
            return mockReply(undefined);
        });
        // A poll starts before the cancel, and returns after it
        late_poll = deferred();
        await vi.advanceTimersByTimeAsync(5 * 1000);
        await component.remove(job('running'));
        late_poll.resolve(mockReply([job('running')]));
        late_poll = undefined;
        await vi.advanceTimersByTimeAsync(0);
        expect(component.job_list()).toEqual([]);

        // Then one refresh gets the new state
        refresh.resolve(mockReply([job('cancelled')]));
        await vi.advanceTimersByTimeAsync(0);
        expect(component.job_list().map((_) => _.state)).toEqual(['cancelled']);
        fixture.destroy();
    });

    it('shows a job that comes back in two states once, in the later state', async () => {
        const { fixture } = await setup(
            (state) =>
                mockReply(
                    state === 'running' || state === 'done' ? [job(state)] : [],
                ),
            true,
        );
        fixture.detectChanges();
        const element: HTMLElement = fixture.nativeElement;

        expect(
            fixture.componentInstance.job_list().map((_) => _.state),
        ).toEqual(['done']);
        // One row, with no Cancel button
        expect(element.textContent.split('drivers/place/meet.cr')).toHaveLength(
            2,
        );
        expect(element.querySelectorAll(CANCEL_BUTTON)).toHaveLength(0);
        fixture.destroy();
    });

    it('lists the newest jobs first', async () => {
        const { fixture, component } = await setup((state) =>
            mockReply(
                state === 'done'
                    ? [
                          job('done', 'old', {
                              timestamp: '2026-01-01T00:00:00Z',
                          }),
                          job('done', 'new', {
                              timestamp: '2026-01-02T00:00:00Z',
                          }),
                      ]
                    : [],
            ),
        );

        expect(component.job_list().map(({ id }) => id)).toEqual([
            'new',
            'old',
        ]);
        fixture.destroy();
    });

    it('filters the jobs by state tab and search, with counts on the tabs', async () => {
        const { fixture, component } = await setup((state) =>
            mockReply(
                state === 'error'
                    ? [job('error', 'a', { driver: 'drivers/place/lutron.cr' })]
                    : state === 'done'
                      ? [job('done', 'b'), job('done', 'c', { branch: 'dev' })]
                      : [],
            ),
        );
        const shown = () => component.shown_jobs().map(({ id }) => id);
        expect(shown()).toEqual(['a', 'b', 'c']);

        // Failed tab
        component.filter_index.set(2);
        expect(shown()).toEqual(['a']);

        // Search, ignoring case, also changes the counts
        component.filter_index.set(0);
        component.search.set(' DEV ');
        expect(shown()).toEqual(['c']);
        expect(component.filter_labels().map((_) => _.slice(-3))).toEqual([
            '(1)',
            '(0)',
            '(0)',
            '(1)',
            '(0)',
        ]);
        fixture.destroy();
    });

    it('shortens repository URLs and commit hashes', () => {
        expect(repoName('https://github.com/PlaceOS/drivers.git')).toBe(
            'PlaceOS/drivers',
        );
        expect(repoName('local-drivers')).toBe('local-drivers');
        expect(shortCommit('4f2a9c1e8b7d6a5f')).toBe('4f2a9c1');
        expect(shortCommit('HEAD')).toBe('HEAD');
    });

    it('shows at most 500 jobs, and counts all the matches', async () => {
        const jobs = Array.from({ length: 501 }, (_, i) =>
            job('done', `job-${i}`, {
                timestamp: new Date(Date.UTC(2026, 0, 1, 0, i)).toISOString(),
            }),
        );
        const { fixture, component } = await setup((state) =>
            mockReply(state === 'done' ? jobs : []),
        );

        expect(component.shown_jobs()).toHaveLength(500);
        expect(component.shown_jobs()[0].id).toBe('job-500');
        expect(component.matched_count()).toBe(501);
        fixture.destroy();
    });

    it('summarises build output as the last error and its location', () => {
        const output = [
            'In lib/placeos-driver/src/placeos-driver.cr:627:1',
            'Error: expanding macro',
            ...Array.from({ length: 1000 }, () => 'macro expansion'),
            'In drivers/place/staff_api.cr:986:102',
            '',
            ' 986 | raise "error" unless response.success?',
            "Error: undefined local variable or method 'message_id'",
            ' (PlaceOS::Api::Error::CompileError)',
        ].join('\n');
        expect(outputSummary(output)).toBe(
            [
                'In drivers/place/staff_api.cr:986:102',
                "Error: undefined local variable or method 'message_id'",
            ].join('\n'),
        );
        expect(outputSummary('Error: unexpected token')).toBe(
            'Error: unexpected token',
        );
        expect(outputSummary('Compiled')).toBe('Compiled');
        expect(outputSummary('x'.repeat(600))).toHaveLength(501);
    });

    it('moves focus to the table when a refresh removes the focused button', async () => {
        let job_state: BuildMonitorState = 'running';
        const { fixture } = await setup(
            (state) => mockReply(state === job_state ? [job(job_state)] : []),
            true,
        );
        fixture.detectChanges();
        const element: HTMLElement = fixture.nativeElement;
        const cancel = element.querySelector<HTMLButtonElement>(CANCEL_BUTTON);
        cancel?.focus();
        expect(document.activeElement).toBe(cancel);

        job_state = 'done';
        await vi.advanceTimersByTimeAsync(5 * 1000);
        fixture.detectChanges();

        expect(element.querySelector(CANCEL_BUTTON)).toBeNull();
        expect(document.activeElement).toBe(
            element.querySelector('[role="tabpanel"]'),
        );
        fixture.destroy();
    });
});
