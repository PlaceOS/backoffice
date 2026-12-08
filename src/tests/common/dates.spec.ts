import { afterEach, describe, expect, it } from 'vitest';
import { formatDateTime } from '../../app/common/dates';

describe('formatDateTime', () => {
    const time = new Date(2026, 11, 8, 13, 5).getTime();

    afterEach(() => (document.documentElement.lang = ''));

    it('follows the language of the app', () => {
        document.documentElement.lang = 'en-AU';
        const english = formatDateTime(time);
        document.documentElement.lang = 'fr';
        expect(formatDateTime(time)).not.toBe(english);
        expect(formatDateTime(time)).toContain('2026');
    });

    it('falls back to the browser language for a bad language', () => {
        document.documentElement.lang = 'not a language!';
        expect(formatDateTime(time)).toContain('2026');
    });
});
