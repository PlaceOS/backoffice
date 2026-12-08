import { describe, expect, it } from 'vitest';
import { urlMockFlag } from '../../app/common/mock-flag';

describe('urlMockFlag', () => {
    it('reads the parameter before or after the hash', () => {
        expect(urlMockFlag({ search: '?mock=true', hash: '#/systems' })).toBe(
            true,
        );
        expect(urlMockFlag({ search: '', hash: '#/systems?mock=false' })).toBe(
            false,
        );
    });

    it('ignores the text in other parameters', () => {
        const search = '?next=' + encodeURIComponent('/a?mock=true');
        expect(urlMockFlag({ search, hash: '' })).toBe(null);
        expect(urlMockFlag({ search: '?nomock=true', hash: '' })).toBe(null);
    });
});
