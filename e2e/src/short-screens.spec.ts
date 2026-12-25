import type { Page } from '@playwright/test';
import { buildAppUrl } from './config/test-env';
import { expect, holdResponse, test } from './fixtures/test-fixtures';
import { SystemsPage } from './pages';

// Include the space taken by classic scrollbars in headless Chromium.
test.use({ launchOptions: { ignoreDefaultArgs: ['--hide-scrollbars'] } });

// The mock build has no service worker to signal an available update.
interface DebugWindow extends Window {
    ng: {
        getComponent(element: Element): {
            update_available: { set(value: boolean): void };
        };
    };
}

async function showNotices(page: Page) {
    await page
        .locator('placeos-root')
        .evaluate((root) =>
            (window as unknown as DebugWindow).ng
                .getComponent(root)
                .update_available.set(true),
        );
    await page.context().setOffline(true);
    await expect(
        page.getByRole('button', { name: 'Refresh', exact: true }),
    ).toBeVisible();
    await expect(
        page.getByRole('alert').filter({ hasText: 'Cannot reach the server' }),
    ).toBeVisible();
}

test('the last system stays above the creation toolbar when both notices appear', async ({
    page,
}) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(buildAppUrl('/#/systems/space-1/zones'));
    await page.getByRole('button', { name: /View Systems/ }).click();
    const picker = page.locator('item-selection virtual-scroll');
    await expect(picker.getByRole('link').first()).toBeVisible();
    await showNotices(page);
    await picker.locator(':scope > div').evaluate((el) => {
        el.scrollTop = el.scrollHeight;
    });
    const last = picker.getByRole('link', {
        name: /Client Presentation Suite/,
    });
    await expect(last).toBeInViewport({ ratio: 1 });
    const toolbar = page.getByRole('button', { name: 'New system' });
    const bottom = await last.evaluate(
        (el) => el.getBoundingClientRect().bottom,
    );
    expect(bottom).toBeLessThan((await toolbar.boundingBox()).y);
});

test('Touch mode leaves room for a membership row on a short screen', async ({
    page,
}) => {
    // Two zones force vertical scrolling as well as horizontal scrolling.
    await page.goto(buildAppUrl('/#/groups/group-av-technicians/zones'));
    await page.locator('sidebar-menu button[user]').click();
    await page
        .getByRole('group', { name: 'Display density' })
        .getByText('Touch', { exact: true })
        .click();
    await page.keyboard.press('Escape');
    await page.setViewportSize({ width: 390, height: 440 });
    const table = page.locator('group-membership').getByRole('table');
    const member = table.getByRole('cell', { name: /Level 1/ });
    await member.scrollIntoViewIfNeeded();
    await expect(member).toBeInViewport({ ratio: 0.99 });
    await expect(table.getByRole('columnheader').first()).toBeInViewport({
        ratio: 0.99,
    });
});

test('record fields stay reachable with both notices on a short screen', async ({
    page,
}) => {
    await page.setViewportSize({ width: 568, height: 320 });
    await page.goto(buildAppUrl('/#/systems/space-1/about'));
    const capacity = page.getByRole('term').filter({ hasText: 'Capacity' });
    await expect(capacity).toBeVisible();
    await showNotices(page);
    // Scroll past the record heading, then scroll the active tab to Capacity.
    const panel = page.locator('[page-transition]').filter({ has: capacity });
    await page.mouse.move(270, 230);
    await page.mouse.wheel(0, 600);
    await expect(panel).toBeInViewport();
    const box = await capacity.boundingBox();
    await page.mouse.wheel(0, box!.y + box!.height / 2 - 230);
    await expect(capacity).toBeInViewport({ ratio: 1 });
    await expect(
        page.getByRole('definition').filter({ hasText: /^7$/ }),
    ).toBeInViewport({ ratio: 1 });
});

test('the saving layer covers the form after scrolling to Save', async ({
    page,
}) => {
    const release = await holdResponse(page, 'update');
    const systems = new SystemsPage(page);
    await systems.gotoItem('space-1');
    await systems.openEditModal();
    const title = await systems.dialog
        .getByRole('heading', { level: 2 })
        .first()
        .innerText();
    await systems.nameField.fill('New room name');
    await page.setViewportSize({ width: 568, height: 210 });
    await systems.saveButton.scrollIntoViewIfNeeded();
    await expect(systems.saveButton).toBeInViewport({ ratio: 1 });
    await systems.saveButton.click();
    await expect(systems.dialog.getByRole('progressbar')).toBeInViewport({
        ratio: 1,
    });
    const progress = systems.dialog.getByRole('status');
    await expect(progress).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(progress).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(progress).toBeFocused();
    const field = systems.dialog.getByPlaceholder('Room Booking URL');
    await field.focus();
    await expect(field).not.toBeFocused();
    await expect(systems.dialog).toHaveAccessibleName(title);
    await release();
    await expect(systems.dialog).toBeHidden();
});

test('the last bulk choice is reachable on a short screen', async ({
    page,
}) => {
    await page.goto(buildAppUrl('/#/groups/group-reception/users'));
    await page.getByRole('button', { name: 'Bulk add users' }).click();
    await page.setViewportSize({ width: 568, height: 210 });
    const picker = page.getByRole('dialog');
    const last = picker.getByRole('checkbox').last();
    await last.check();
    await expect(last).toBeChecked();
    await expect(
        picker.getByRole('button', { name: 'Add 1 selected' }),
    ).toBeEnabled();
});
