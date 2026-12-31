import { buildAppUrl } from './config/test-env';
import { expect, test } from './fixtures/test-fixtures';

test('the latest error stays visible when notifications overflow', async ({
    page,
}) => {
    await page.setViewportSize({ width: 320, height: 210 });
    await page.addInitScript(() => {
        Object.defineProperty(navigator, 'clipboard', {
            value: {
                writeText: () => Promise.reject(new Error('Copy denied')),
            },
        });
    });
    await page.goto(buildAppUrl('/#/systems/space-1/about'));
    const copy = page.getByRole('button', { name: 'space-1', exact: true });
    const errors = page.locator('.toast.error');
    for (let count = 1; count <= 2; count++) {
        await copy.press('Enter');
        await expect(errors).toHaveCount(count);
    }
    const first = errors.first().getByRole('button');
    const newest = errors.last().getByRole('button');
    await first.focus();
    // Simulate a background failure without moving focus to the copy button.
    await copy.dispatchEvent('click');
    await expect(errors).toHaveCount(3);
    await expect(first).toBeFocused();
    await expect(first).toBeInViewport({ ratio: 1 });
    await copy.focus();
    await expect(newest).toBeInViewport({ ratio: 1 });

    // The fourth message removes the focused action from the stack.
    await first.focus();
    const original = await first.elementHandle();
    await copy.dispatchEvent('click');
    await original.waitForElementState('hidden');
    await expect(newest).toBeInViewport({ ratio: 1 });
});
