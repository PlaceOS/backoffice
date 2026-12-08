import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { copyText } from '../../app/common/clipboard';
import { dismissToast, toasts } from '../../app/common/notifications';

describe('copyText', () => {
    const write_text = vi.fn<(text: string) => Promise<void>>();

    beforeEach(() => {
        for (const toast of toasts()) dismissToast(toast.id);
        vi.spyOn(console, 'debug').mockImplementation(() => null);
        vi.spyOn(console, 'error').mockImplementation(() => null);
        Object.defineProperty(navigator, 'clipboard', {
            configurable: true,
            value: { writeText: write_text },
        });
    });

    afterEach(() => {
        write_text.mockReset();
        vi.restoreAllMocks();
    });

    it('copies the text and shows the message', async () => {
        write_text.mockResolvedValue(undefined);

        expect(await copyText('abc', 'Copied')).toBe(true);

        expect(write_text).toHaveBeenCalledWith('abc');
        expect(toasts()).toMatchObject([
            { type: 'success', message: 'Copied' },
        ]);
    });

    it('shows an error, not the message, when the copy fails', async () => {
        write_text.mockRejectedValue(new DOMException('Denied'));

        expect(await copyText('abc', 'Copied')).toBe(false);

        expect(toasts()).toMatchObject([{ type: 'error' }]);
    });
});
