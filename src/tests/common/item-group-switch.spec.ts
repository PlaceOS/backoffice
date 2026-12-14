import { Dialog } from '@angular/cdk/dialog';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { DefaultUrlSerializer, NavigationEnd, Router } from '@angular/router';
import { Settings } from '@placeos/ts-client';
import { Subject } from 'rxjs';
import { afterEach, expect, it, vi } from 'vitest';
import { HotkeysService } from '../../app/common/hotkeys.service';
import { ActiveItemService } from '../../app/common/item.service';
import { newItem } from '../../app/common/placeos';
import { SettingsService } from '../../app/common/settings.service';
import { BackofficeUsersService } from '../../app/users/users.service';

/** A 7.x result of `settings.query` with one page */
function settingsReply(data: object[]) {
    return {
        ok: true as const,
        value: { status: 200, headers: new Headers(), data },
    };
}

const mocks = vi.hoisted(() => ({
    query: vi.fn(),
    show: vi.fn(),
    settings: vi.fn(async () => settingsReply([])),
    group: 'group-1',
}));
vi.mock('@placeos/ts-client', async (importOriginal) => {
    const actual = await importOriginal<typeof import('@placeos/ts-client')>();
    return {
        ...actual,
        settings: { ...actual.settings, query: mocks.settings },
    };
});
vi.mock('../../app/common/actions', async () => {
    const { System, User } =
        await vi.importActual<typeof import('@placeos/ts-client')>(
            '@placeos/ts-client',
        );
    return {
        ACTIONS: {
            systems: { query: mocks.query, show: mocks.show, schema: System },
            users: { query: mocks.query, show: mocks.show, schema: User },
        },
    };
});
vi.mock('../../app/common/support-access', () => ({
    hasSupportRole: () => false,
    hasSupportSubsystem: () => true,
    canAccessSection: () => true,
    clearSupportModuleCache: () => undefined,
    selected_support_group_id: () => mocks.group,
    selectSupportGroup: (id: string) => {
        mocks.group = id;
        return true;
    },
}));
vi.mock('../../app/users/users.service', () => ({
    BackofficeUsersService: class {},
}));
vi.mock('../../app/common/hotkeys.service', () => ({
    HotkeysService: class {},
}));
vi.mock('../../app/common/settings.service', () => ({
    SettingsService: class {},
}));
vi.mock('../../app/common/general', () => ({ log: vi.fn() }));
vi.mock('../../app/common/notifications', () => ({ notifyError: vi.fn() }));

afterEach(() => {
    vi.clearAllTimers();
    vi.useRealTimers();
});

it('clears the active resource and ignores old list and detail responses after switching groups', async () => {
    vi.useFakeTimers();
    const old_list = Promise.withResolvers<{
        data: { id: string; name: string }[];
        total: number;
        next: null;
    }>();
    const old_item = Promise.withResolvers<{ id: string; name: string }>();
    mocks.query.mockReturnValueOnce(old_list.promise).mockResolvedValue({
        data: [{ id: 'sys-new', name: 'New room' }],
        total: 1,
        next: null,
    });
    mocks.show.mockReturnValue(old_item.promise);
    const events = new Subject<NavigationEnd>();
    const router = {
        url: '/systems/-',
        events,
        parseUrl: (url: string) => new DefaultUrlSerializer().parse(url),
        navigate: vi.fn(async () => {
            router.url = '/systems/-';
            events.next(new NavigationEnd(1, router.url, router.url));
            return true;
        }),
    };
    const user = signal({ sys_admin: false, support: false });
    TestBed.configureTestingModule({
        providers: [
            ActiveItemService,
            { provide: Router, useValue: router },
            { provide: Dialog, useValue: {} },
            { provide: SettingsService, useValue: {} },
            {
                provide: HotkeysService,
                useValue: { listen: () => () => undefined },
            },
            {
                provide: BackofficeUsersService,
                useValue: { user, current: user },
            },
        ],
    });
    const service = TestBed.inject(ActiveItemService);
    await vi.advanceTimersByTimeAsync(350);
    const loading_item = service.setItem('sys-old');
    await vi.advanceTimersByTimeAsync(1);
    service.switchGroup('group-2');
    expect(service.active_item).toBeNull();
    // The old list and item requests are cancelled
    expect(mocks.query.mock.calls[0][1].signal.aborted).toBe(true);
    expect(mocks.show.mock.calls[0][1].aborted).toBe(true);
    await vi.advanceTimersByTimeAsync(20);
    expect(service.list()).toEqual([{ id: 'sys-new', name: 'New room' }]);
    old_list.resolve({
        data: [{ id: 'sys-old', name: 'Old room' }],
        total: 99,
        next: null,
    });
    old_item.resolve({ id: 'sys-old', name: 'Old room' });
    await loading_item;
    await vi.advanceTimersByTimeAsync(1);
    expect(service.list()).toEqual([{ id: 'sys-new', name: 'New room' }]);
    expect(service.count()).toBe(1);
    expect(service.active_item).toBeNull();
    service.ngOnDestroy();
});

it('reloads users with the deleted filter and ignores an older response', async () => {
    vi.useFakeTimers();
    mocks.query.mockReset();
    const old_list = Promise.withResolvers<{
        data: { id: string; name: string }[];
        total: number;
        next: null;
    }>();
    mocks.query.mockResolvedValue({ data: [], total: 0, next: null });
    const user = signal({ sys_admin: true });
    TestBed.configureTestingModule({
        providers: [
            ActiveItemService,
            {
                provide: Router,
                useValue: {
                    url: '/users/-',
                    events: new Subject<NavigationEnd>(),
                    parseUrl: (url: string) =>
                        new DefaultUrlSerializer().parse(url),
                },
            },
            { provide: Dialog, useValue: {} },
            { provide: SettingsService, useValue: {} },
            {
                provide: HotkeysService,
                useValue: { listen: () => () => undefined },
            },
            {
                provide: BackofficeUsersService,
                useValue: { user, current: user },
            },
        ],
    });
    const service = TestBed.inject(ActiveItemService);
    await vi.advanceTimersByTimeAsync(350);
    expect(service.include_deleted()).toBe(false);
    expect(mocks.query).toHaveBeenLastCalledWith('', {
        include_deleted: false,
        signal: expect.any(AbortSignal),
    });
    service.setSearch('alex');
    await vi.advanceTimersByTimeAsync(350);
    mocks.query.mockReturnValueOnce(old_list.promise);
    service.setIncludeDeleted(true);
    await vi.advanceTimersByTimeAsync(350);
    expect(mocks.query).toHaveBeenLastCalledWith('alex', {
        include_deleted: true,
        signal: expect.any(AbortSignal),
    });
    service.setIncludeDeleted(false);
    await vi.advanceTimersByTimeAsync(350);
    // The newer query cancels the one in flight
    expect(mocks.query.mock.calls.at(-2)[1].signal.aborted).toBe(true);
    expect(mocks.query).toHaveBeenLastCalledWith('alex', {
        include_deleted: false,
        signal: expect.any(AbortSignal),
    });
    old_list.resolve({
        data: [{ id: 'user-deleted', name: 'Alex' }],
        total: 1,
        next: null,
    });
    await vi.advanceTimersByTimeAsync(1);
    expect(service.list()).toEqual([]);
    expect(service.count()).toBe(0);
    service.ngOnDestroy();
});

it('shows a saved item with its current settings', async () => {
    vi.useFakeTimers();
    mocks.query.mockResolvedValue({ data: [], total: 0, next: null });
    mocks.show.mockResolvedValue({ id: 'sys-1', name: 'Room' });
    mocks.settings
        .mockResolvedValueOnce(
            settingsReply([{ encryption_level: 0, settings_string: 'a: 1' }]),
        )
        .mockResolvedValueOnce(
            settingsReply([{ encryption_level: 0, settings_string: 'a: 2' }]),
        );
    const router = {
        url: '/systems/sys-1',
        events: new Subject<NavigationEnd>(),
        parseUrl: (url: string) => new DefaultUrlSerializer().parse(url),
        navigate: vi.fn(async () => true),
    };
    const user = signal({ sys_admin: false, support: false });
    TestBed.configureTestingModule({
        providers: [
            ActiveItemService,
            { provide: Router, useValue: router },
            { provide: Dialog, useValue: {} },
            { provide: SettingsService, useValue: {} },
            {
                provide: HotkeysService,
                useValue: { listen: () => () => undefined },
            },
            {
                provide: BackofficeUsersService,
                useValue: { user, current: user },
            },
        ],
    });
    const service = TestBed.inject(ActiveItemService);
    await vi.advanceTimersByTimeAsync(350);
    await service.setItem('sys-1');
    const settingsValue = () =>
        (
            service.active_item as unknown as {
                settings: { settings_string: string }[];
            }
        ).settings[0].settings_string;
    expect(settingsValue()).toBe('a: 1');
    // Lists that the server left out are empty, as in 6.x
    expect(service.activeOf('systems')?.zones).toEqual([]);
    // Settings saved since the item loaded must not be lost on a rename
    service.replaceItem({ id: 'sys-1', name: 'Renamed' });
    expect(service.active_item?.name).toBe('Renamed');
    expect(service.activeOf('systems')?.modules).toEqual([]);
    await vi.advanceTimersByTimeAsync(1);
    expect(service.active_item?.name).toBe('Renamed');
    expect(settingsValue()).toBe('a: 2');
    service.ngOnDestroy();
});

it('keeps each saved settings level on the active item', async () => {
    vi.useFakeTimers();
    mocks.query.mockResolvedValue({ data: [], total: 0, next: null });
    mocks.show.mockResolvedValue({ id: 'sys-1', name: 'Room' });
    mocks.settings.mockResolvedValue(
        settingsReply([
            { encryption_level: 0, settings_string: 'a: 1' },
            { encryption_level: 1, settings_string: 'b: 1' },
        ]),
    );
    const user = signal({ sys_admin: false, support: false });
    TestBed.configureTestingModule({
        providers: [
            ActiveItemService,
            {
                provide: Router,
                useValue: {
                    url: '/systems/sys-1',
                    events: new Subject<NavigationEnd>(),
                    parseUrl: (url: string) =>
                        new DefaultUrlSerializer().parse(url),
                },
            },
            { provide: Dialog, useValue: {} },
            { provide: SettingsService, useValue: {} },
            {
                provide: HotkeysService,
                useValue: { listen: () => () => undefined },
            },
            {
                provide: BackofficeUsersService,
                useValue: { user, current: user },
            },
        ],
    });
    const service = TestBed.inject(ActiveItemService);
    await vi.advanceTimersByTimeAsync(350);
    await service.setItem('sys-1');
    const level = (index: number) =>
        service.active_item.settings[index].settings_string;

    // Two levels save, the first one last
    service.updateSettings(
        1,
        newItem(Settings, { parent_id: 'sys-1', settings_string: 'b: 2' }),
    );
    service.updateSettings(
        0,
        newItem(Settings, { parent_id: 'sys-1', settings_string: 'a: 2' }),
    );
    // A save for another item changes nothing
    service.updateSettings(
        0,
        newItem(Settings, { parent_id: 'sys-2', settings_string: 'a: 3' }),
    );

    expect([level(0), level(1)]).toEqual(['a: 2', 'b: 2']);
    service.ngOnDestroy();
});

async function systemsService() {
    vi.useFakeTimers();
    mocks.query.mockResolvedValue({ data: [], total: 0, next: null });
    const user = signal({ sys_admin: false, support: false });
    TestBed.configureTestingModule({
        providers: [
            ActiveItemService,
            {
                provide: Router,
                useValue: {
                    url: '/systems/-',
                    events: new Subject<NavigationEnd>(),
                    parseUrl: (url: string) =>
                        new DefaultUrlSerializer().parse(url),
                },
            },
            { provide: Dialog, useValue: {} },
            { provide: SettingsService, useValue: {} },
            {
                provide: HotkeysService,
                useValue: { listen: () => () => undefined },
            },
            {
                provide: BackofficeUsersService,
                useValue: { user, current: user },
            },
        ],
    });
    const service = TestBed.inject(ActiveItemService);
    await vi.advanceTimersByTimeAsync(350);
    return service;
}

it('shows a record failure while the settings request is still pending', async () => {
    const service = await systemsService();
    mocks.settings.mockImplementationOnce(async () => {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        return settingsReply([]);
    });
    mocks.show.mockRejectedValueOnce(new Error('Missing'));
    const load = service.setItem('sys-missing');
    await vi.advanceTimersByTimeAsync(1);
    expect(service.failed_item_id()).toBe('sys-missing');
    expect(service.loading()).toBe(false);
    await vi.advanceTimersByTimeAsync(1000);
    await load;
    service.ngOnDestroy();
});

it('keeps the latest item when an older detail response arrives last', async () => {
    const service = await systemsService();
    const responses = new Map<
        string,
        (item: { id: string; name: string }) => void
    >();
    mocks.show.mockImplementation(
        (id: string) => new Promise((resolve) => responses.set(id, resolve)),
    );
    // Both detail requests are in flight before either answers
    const first = service.setItem('sys-1');
    await vi.advanceTimersByTimeAsync(1);
    const second = service.setItem('sys-2');
    await vi.advanceTimersByTimeAsync(1);
    responses.get('sys-2')({ id: 'sys-2', name: 'Second' });
    await second;
    responses.get('sys-1')({ id: 'sys-1', name: 'First' });
    await first;
    expect(service.active_item?.id).toBe('sys-2');
    service.ngOnDestroy();
});

it('knows the section at once when it starts after the first navigation', () => {
    vi.useFakeTimers();
    mocks.query.mockResolvedValue({ data: [], total: 0, next: null });
    const user = signal({ sys_admin: true });
    TestBed.configureTestingModule({
        providers: [
            ActiveItemService,
            {
                provide: Router,
                useValue: {
                    url: '/users/-',
                    navigated: true,
                    events: new Subject<NavigationEnd>(),
                    parseUrl: (url: string) =>
                        new DefaultUrlSerializer().parse(url),
                },
            },
            { provide: Dialog, useValue: {} },
            { provide: SettingsService, useValue: {} },
            {
                provide: HotkeysService,
                useValue: { listen: () => () => undefined },
            },
            {
                provide: BackofficeUsersService,
                useValue: { user, current: user },
            },
        ],
    });
    const service = TestBed.inject(ActiveItemService);
    expect(service.type).toBe('users');
    service.ngOnDestroy();
});
