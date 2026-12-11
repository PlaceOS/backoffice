import { Dialog } from '@angular/cdk/dialog';
import { ApplicationRef, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { configure, type Domain } from '@placeos/ts-client';
import {
    clearEndpointMocks,
    endpointMocks,
    httpError,
    mockEndpoint,
} from '@placeos/ts-client/mock';
import { Subject } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AdminDataService } from '../../app/admin/admin-data.service';
import {
    DEVICE_PROXIES_KEY,
    DeviceProxiesService,
} from '../../app/admin/device-proxies/device-proxies.service';
import type { DeviceProxy } from '../../app/admin/device-proxies/device-proxy.utilities';
import type { DialogEvent } from '../../app/common/types';

const mocks = vi.hoisted(() => ({
    enforced: false,
    login_id: 'authority-1',
    notifyError: vi.fn(),
    notifySuccess: vi.fn(),
}));

vi.mock('../../app/common/notifications', () => ({
    notifyError: mocks.notifyError,
    notifySuccess: mocks.notifySuccess,
}));

vi.mock('../../app/common/organisation-access', () => ({
    tenancyEnforced: () => mocks.enforced,
}));

vi.mock('../../app/common/placeos', async (original) => ({
    ...(await original<object>()),
    authority: () => ({ id: mocks.login_id, domain: 'login.example.com' }),
}));

const LOGIN = { id: 'authority-1', name: 'Login', domain: 'login.example.com' };
const OTHER = { id: 'authority-2', name: 'Other', domain: 'other.example.com' };

describe('DeviceProxiesService', () => {
    const domains = signal<readonly Domain[]>([]);
    const selected = signal<Domain | null>(null);
    const query = vi.fn();
    const show = vi.fn();

    beforeEach(() => {
        vi.clearAllMocks();
        mocks.enforced = false;
        domains.set([OTHER, LOGIN] as Domain[]);
        selected.set(null);
        configure({
            base_url: '',
            auth: { kind: 'none' },
            mock: endpointMocks,
        });
        clearEndpointMocks();
        query.mockReturnValue([]);
        mockEndpoint('device_proxies.query', query);
        show.mockReturnValue(LOGIN);
        mockEndpoint('domains.show', show);

        TestBed.configureTestingModule({
            providers: [
                DeviceProxiesService,
                { provide: Dialog, useValue: { open: vi.fn() } },
                {
                    provide: AdminDataService,
                    useValue: {
                        domain_list: domains.asReadonly(),
                        loadDomains: vi.fn(() => Promise.resolve(domains())),
                        selectedDomain: vi.fn(() => selected),
                        setDomain: vi.fn((_: string, value: Domain) =>
                            selected.set(value),
                        ),
                    },
                },
            ],
        });
    });

    it('offers only the login domain when organisations are not separate', async () => {
        // The selected organisation does not own the login domain
        domains.set([OTHER] as Domain[]);
        const service = TestBed.inject(DeviceProxiesService);

        expect((await service.selectDefaultDomain())?.id).toBe('authority-1');
        expect(service.domain_options().map(({ id }) => id)).toEqual([
            'authority-1',
        ]);
        // Without the selected organisation, which may not own it
        expect(show).toHaveBeenCalledWith(
            expect.objectContaining({
                id: 'authority-1',
                organisation_id: null,
            }),
        );
        expect(TestBed.inject(AdminDataService).setDomain).toHaveBeenCalledWith(
            DEVICE_PROXIES_KEY,
            expect.objectContaining({ id: 'authority-1' }),
        );
    });

    it('offers each domain of the organisation when they are separate', async () => {
        mocks.enforced = true;
        const service = TestBed.inject(DeviceProxiesService);

        expect(service.domain_options().map(({ id }) => id)).toEqual([
            'authority-2',
            'authority-1',
        ]);
        // The login domain is the default, and a choice the page offers stays
        expect((await service.selectDefaultDomain())?.id).toBe('authority-1');
        selected.set(OTHER as Domain);
        expect((await service.selectDefaultDomain())?.id).toBe('authority-2');
        expect(service.can_test()).toBe(false);
    });

    it('drops a choice the page no longer offers', async () => {
        selected.set(OTHER as Domain);
        const service = TestBed.inject(DeviceProxiesService);

        expect((await service.selectDefaultDomain())?.id).toBe('authority-1');
        expect(service.can_test()).toBe(true);
    });

    it('lists the proxies of the selected domain', async () => {
        query.mockReturnValue([
            { id: 'proxy-1', slug: 'cam', name: 'Camera', secret_keys: [] },
        ]);
        selected.set(LOGIN as Domain);
        const service = TestBed.inject(DeviceProxiesService);
        service.proxies();
        await TestBed.inject(ApplicationRef).whenStable();

        expect(query).toHaveBeenCalledWith(
            expect.objectContaining({ authority_id: 'authority-1' }),
        );
        expect(service.proxies().map(({ slug }) => slug)).toEqual(['cam']);
    });

    it('shows a load error, not an empty list, when the list fails', async () => {
        query.mockImplementation(() => {
            throw httpError(500);
        });
        selected.set(LOGIN as Domain);
        const service = TestBed.inject(DeviceProxiesService);
        service.proxies();
        await TestBed.inject(ApplicationRef).whenStable();

        expect(service.load_error()).toBe('500 request failed');
    });

    it('shows a load error when the login domain fails, and retries it', async () => {
        show.mockImplementationOnce(() => {
            throw httpError(500);
        });
        const service = TestBed.inject(DeviceProxiesService);

        expect(await service.selectDefaultDomain()).toBeNull();
        expect(service.load_error()).toBe('500 request failed');

        service.reload();
        expect(service.loading()).toBe(true);
        // A second Retry during the lookup shares it
        service.reload();
        await vi.waitFor(() => expect(selected()?.id).toBe('authority-1'));
        expect(show).toHaveBeenCalledTimes(2);
        expect(service.load_error()).toBe('');
        expect(service.loading()).toBe(false);
    });

    it('saves an edit to the domain of the proxy, and keeps the form open on a failure', async () => {
        mocks.enforced = true;
        selected.set(OTHER as Domain);
        const update = vi
            .fn()
            .mockImplementationOnce(() => {
                throw httpError(422, 'slug has already been taken');
            })
            .mockReturnValue({ id: 'proxy-1' });
        mockEndpoint('device_proxies.update', update);
        const event = new Subject<DialogEvent>();
        const ref = {
            componentInstance: { event, loading: signal('') },
            closed: new Subject(),
            close: vi.fn(),
        };
        vi.mocked(TestBed.inject(Dialog).open).mockReturnValue(ref as never);
        const service = TestBed.inject(DeviceProxiesService);

        const saved = service.editProxy({
            id: 'proxy-1',
            slug: 'cam',
        } as DeviceProxy);
        const body = { name: 'Camera', slug: 'cam', script: '' };
        event.next({ reason: 'done', metadata: body });
        await vi.waitFor(() =>
            expect(mocks.notifyError).toHaveBeenCalledWith(
                'ADMIN.DEVICE_PROXIES_SAVE_ERROR',
            ),
        );
        expect(ref.close).not.toHaveBeenCalled();
        event.next({ reason: 'done', metadata: body });
        await saved;

        expect(update).toHaveBeenLastCalledWith({
            id: 'proxy-1',
            authority_id: 'authority-2',
            body,
        });
        expect(ref.close).toHaveBeenCalled();
        expect(mocks.notifySuccess).toHaveBeenCalled();
    });
});
