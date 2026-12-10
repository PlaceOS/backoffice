import { modules, repositories, zones } from '@placeos/ts-client';
import { mockReply } from '@placeos/ts-client/compat';
import { expect, it, vi } from 'vitest';
import { ResourceNamePipe } from '../../../app/ui/pipes/resource-name.pipe';

vi.mock('@placeos/ts-client', async (importOriginal) => ({
    ...(await importOriginal<typeof import('@placeos/ts-client')>()),
    modules: { show: vi.fn() },
    repositories: { show: vi.fn() },
    zones: { show: vi.fn() },
}));

it('gets the name in the owner organisation, and gives nothing when the lookup fails', async () => {
    const pipe = new ResourceNamePipe();
    vi.mocked(modules.show).mockResolvedValue(
        mockReply({ name: 'Driver', custom_name: 'Lobby display' }) as never,
    );
    vi.mocked(zones.show).mockRejectedValue(new Error('Not found'));

    // A request in flight is shared
    const name = pipe.transform('mod-1', 'mod', 'org-1');
    expect(pipe.transform('mod-1', 'mod', 'org-1')).toBe(name);
    expect(await name).toBe('Lobby display');
    expect(modules.show).toHaveBeenCalledTimes(1);
    expect(modules.show).toHaveBeenCalledWith({
        id: 'mod-1',
        organisation_id: 'org-1',
    });

    expect(await pipe.transform('zone-1', 'zone', null)).toBe('');
});

it('gives the same empty name for a finding with no related resource', () => {
    const pipe = new ResourceNamePipe();
    // `async` subscribes again when it gets a new promise
    expect(pipe.transform(null, null, null)).toBe(
        pipe.transform(null, null, null),
    );
});

it('leaves the organisation out of the request when none is given', async () => {
    const pipe = new ResourceNamePipe();
    vi.mocked(repositories.show).mockResolvedValue(
        mockReply({ name: 'Drivers' }) as never,
    );
    expect(await pipe.transform('repo-1', 'repository')).toBe('Drivers');
    // ts-client then adds the selected organisation
    expect(repositories.show).toHaveBeenCalledWith({
        id: 'repo-1',
        organisation_id: undefined,
    });
});

it('gets the name again after a request ends, so that a rename shows', async () => {
    const pipe = new ResourceNamePipe();
    vi.mocked(repositories.show)
        .mockResolvedValueOnce(mockReply({ name: 'Old' }) as never)
        .mockResolvedValueOnce(mockReply({ name: 'New' }) as never);
    expect(await pipe.transform('repo-2', 'repository')).toBe('Old');
    expect(await pipe.transform('repo-2', 'repository')).toBe('New');
});

it('runs at most six requests at the same time', async () => {
    const pipe = new ResourceNamePipe();
    let running = 0;
    let most = 0;
    vi.mocked(zones.show).mockImplementation(async () => {
        most = Math.max(most, ++running);
        await new Promise((resolve) => setTimeout(resolve));
        running--;
        return mockReply({ name: 'Zone' }) as never;
    });
    const names = Array.from({ length: 20 }, (_, i) =>
        pipe.transform(`zone-${i}`, 'zone', null),
    );
    expect(await Promise.all(names)).toEqual(Array(20).fill('Zone'));
    expect(most).toBe(6);
});

it('runs the newest waiting request first', async () => {
    const pipe = new ResourceNamePipe();
    const started: string[] = [];
    vi.mocked(zones.show).mockImplementation(async ({ id }) => {
        started.push(id);
        await new Promise((resolve) => setTimeout(resolve));
        return mockReply({ name: 'Zone' }) as never;
    });
    const names = ['a', 'b', 'c', 'd', 'e', 'f', 'old', 'new'].map((id) =>
        pipe.transform(id, 'zone', null),
    );
    await Promise.all(names);
    expect(started.slice(-2)).toEqual(['new', 'old']);
});
