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

    expect(await pipe.transform('mod-1', 'mod', 'org-1')).toBe('Lobby display');
    expect(modules.show).toHaveBeenCalledWith({
        id: 'mod-1',
        organisation_id: 'org-1',
    });
    // The request is shared
    await pipe.transform('mod-1', 'mod', 'org-1');
    expect(modules.show).toHaveBeenCalledTimes(1);

    expect(await pipe.transform('zone-1', 'zone', null)).toBe('');
});

it('gives the same empty name for a finding with no related resource', () => {
    const pipe = new ResourceNamePipe();
    // `async` subscribes again when it gets a new promise
    expect(pipe.transform(null, null, null)).toBe(
        pipe.transform(null, null, null),
    );
});
