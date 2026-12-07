import { modules, zones } from '@placeos/ts-client';
import { mockReply } from '@placeos/ts-client/compat';
import { expect, it, vi } from 'vitest';
import { ResourceNamePipe } from '../../app/admin/reconciliation/resource-name.pipe';

vi.mock('@placeos/ts-client', async (importOriginal) => ({
    ...(await importOriginal<typeof import('@placeos/ts-client')>()),
    modules: { show: vi.fn() },
    zones: { show: vi.fn() },
}));

it('gets the name in the owner organisation, and gives nothing when the lookup fails', async () => {
    const pipe = new ResourceNamePipe();
    vi.mocked(modules.show).mockResolvedValue(
        mockReply({ name: 'Driver', custom_name: 'Lobby display' }) as never,
    );
    vi.mocked(zones.show).mockRejectedValue(new Error('Not found'));

    const mod = {
        resource_type: 'mod',
        resource_id: 'mod-1',
        organisation_id: 'org-1',
    };
    expect(await pipe.transform(mod)).toBe('Lobby display');
    expect(modules.show).toHaveBeenCalledWith({
        id: 'mod-1',
        organisation_id: 'org-1',
    });
    // The request is shared
    await pipe.transform(mod);
    expect(modules.show).toHaveBeenCalledTimes(1);

    const zone = {
        resource_type: 'zone',
        resource_id: 'zone-1',
        organisation_id: null,
    };
    expect(await pipe.transform(zone)).toBe('');
});
