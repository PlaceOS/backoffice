import {
    effect,
    Injector,
    provideZonelessChangeDetection,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { type Domain, domains } from '@placeos/ts-client';
import { mockPage } from '@placeos/ts-client/compat';
import { describe, expect, it, vi } from 'vitest';
import { AdminDataService } from '../../app/admin/admin-data.service';
import { authority } from '../../app/common/placeos';

vi.mock('@placeos/ts-client', { spy: true });
vi.mock('../../app/common/placeos', async (importOriginal) => ({
    ...(await importOriginal<typeof import('../../app/common/placeos')>()),
    authority: vi.fn(),
}));

describe('AdminDataService', () => {
    it('keeps a domain picked while the domain list is loading', async () => {
        type DomainPage = Awaited<ReturnType<typeof domains.query>>;
        // A full domain has `internals`, so `asDomain` keeps the same object
        const current = { id: 'domain-1', internals: null } as Domain;
        const picked = { id: 'domain-2', internals: null } as Domain;
        let resolveDomains: (page: DomainPage) => void;
        vi.mocked(domains.query).mockImplementation(
            () =>
                new Promise<DomainPage>(
                    (resolve) => (resolveDomains = resolve),
                ),
        );
        vi.mocked(authority).mockReturnValue({ id: 'domain-1' } as ReturnType<
            typeof authority
        >);
        const service = new AdminDataService();

        const result = service.selectDefaultDomain('zones');
        service.setDomain('zones', picked);
        resolveDomains(mockPage({ data: [current, picked] }));

        expect(await result).toBe(picked);
        expect(service.selectedDomain('zones')()).toBe(picked);
    });

    it('gives a read-only domain empty internals', async () => {
        // 7.0.0 gives domains outside the caller's reach without `internals`
        const read_only = { id: 'domain-3', name: 'Other' };
        vi.mocked(domains.query)
            .mockReset()
            .mockResolvedValue(
                mockPage({ data: [read_only] }) as Awaited<
                    ReturnType<typeof domains.query>
                >,
            );
        const service = new AdminDataService();
        await service.loadDomains();
        expect(service.domain_list()).toEqual([
            { ...read_only, internals: null },
        ]);
    });

    it('loads once from an effect when the load fails', async () => {
        vi.mocked(domains.query)
            .mockReset()
            .mockResolvedValue({
                ok: false,
                error: { kind: 'http', status: 403 },
            } as Awaited<ReturnType<typeof domains.query>>);
        TestBed.configureTestingModule({
            providers: [provideZonelessChangeDetection()],
        });
        const service = TestBed.inject(AdminDataService);
        effect(() => void service.loadDomains(), {
            injector: TestBed.inject(Injector),
        });

        for (let i = 0; i < 5; i++) {
            TestBed.tick();
            await new Promise((r) => setTimeout(r));
        }

        expect(domains.query).toHaveBeenCalledOnce();
        expect(service.domain_list()).toEqual([]);
    });
});
