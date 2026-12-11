import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { listShows, loadUntilShown } from '../../app/common/search-index';

describe('listShows', () => {
    const list = [{ id: 'a', updated_at: 2 }];

    it('needs the saved item with its update time', () => {
        expect(listShows(list, { id: 'a', updated_at: 2 })).toBe(true);
        expect(listShows(list, { id: 'a', updated_at: 3 })).toBe(false);
        expect(listShows(list, { id: 'b' })).toBe(false);
    });

    it('needs a removed item to be gone', () => {
        expect(listShows(list, { id: 'a', removed: true })).toBe(false);
        expect(listShows(list, { id: 'b', removed: true })).toBe(true);
    });
});

describe('loadUntilShown', () => {
    beforeEach(() => vi.useFakeTimers());
    afterEach(() => vi.useRealTimers());

    it('loads again until the list shows the change', async () => {
        const load = vi
            .fn<() => Promise<string[]>>()
            .mockResolvedValueOnce([])
            .mockResolvedValue(['a']);
        const result = loadUntilShown(load, (list) => list.includes('a'));
        await vi.runAllTimersAsync();
        expect(await result).toEqual(['a']);
        expect(load).toHaveBeenCalledTimes(2);
    });

    it('stops after 8 loads and gives the last list', async () => {
        const load = vi.fn(async () => [] as string[]);
        const result = loadUntilShown(load, () => false);
        await vi.runAllTimersAsync();
        expect(await result).toEqual([]);
        expect(load).toHaveBeenCalledTimes(8);
    });
});
