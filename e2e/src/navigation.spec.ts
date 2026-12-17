import { Locator, Page } from '@playwright/test';
import { expect, seedMockData, test } from './fixtures/test-fixtures';
import { FeaturePage } from './pages';

/**
 * Navigation E2E Tests
 *
 * Tests for the main menu and for routing between sections on desktop.
 * The mobile spec covers the menu on small screens.
 */

/** Sections in the main menu that list items in the item sidebar */
const LIST_SECTIONS = [
    { route: 'systems', title: 'Systems' },
    { route: 'modules', title: 'Modules' },
    { route: 'zones', title: 'Zones' },
    { route: 'drivers', title: 'Drivers' },
    { route: 'repositories', title: 'Repositories' },
    { route: 'triggers', title: 'Triggers' },
    { route: 'users', title: 'Users' },
    { route: 'groups', title: 'Groups' },
    { route: 'domains', title: 'Domains' },
] as const;

/** Link to a section in the main menu */
function menuLink(page: Page, route: string) {
    return page.locator(`sidebar-menu a[href="#/${route}"]`);
}

/** Search field of the item sidebar */
function sidebarSearch(page: Page) {
    return new FeaturePage(page, 'systems').searchInput;
}

/** URL of a section, with or without a selected item */
function sectionUrl(route: string) {
    return new RegExp(`#/${route}(/|$)`);
}

test.describe('Navigation', () => {
    test.describe('Main menu', () => {
        test('each list link opens its section', async ({ page }) => {
            // Start outside the list sections so every click changes section
            await new FeaturePage(page, 'admin').goto();

            for (const { route, title } of LIST_SECTIONS) {
                await test.step(title, async () => {
                    await menuLink(page, route).click();

                    await expect(page).toHaveURL(sectionUrl(route));
                    await expect(sidebarSearch(page)).toHaveAccessibleName(
                        `Search for ${title}...`,
                    );
                    await expect(menuLink(page, route)).toHaveAttribute(
                        'aria-current',
                        'page',
                    );
                });
            }
        });

        test('compact navigation persists across sections', async ({
            page,
        }) => {
            await new FeaturePage(page, 'systems').goto();
            const collapse = page.getByRole('button', {
                name: 'Collapse menu',
            });
            const expand = page.getByRole('button', { name: 'Expand menu' });
            await expect(collapse).toHaveAttribute('aria-expanded', 'true');
            const menu = page.getByRole('navigation', { name: 'Main menu' });
            const width = () => menu.evaluate((el) => el.clientWidth);
            const expanded_width = await width();
            await collapse.click();
            await expect.poll(width).toBeLessThan(expanded_width);
            await expect(expand).toHaveAttribute('aria-expanded', 'false');
            await menu.getByRole('link', { name: 'Zones' }).click();
            await expect(sidebarSearch(page)).toHaveAccessibleName(
                'Search for Zones...',
            );
            await expect(expand).toHaveAttribute('aria-expanded', 'false');
            await expand.click();
            await expect(collapse).toHaveAttribute('aria-expanded', 'true');
        });

        test('display density resizes the current view and survives reload', async ({
            page,
        }) => {
            await page.goto('/#/systems/space-1/zones');
            const list = page.locator('item-sidebar virtual-scroll > div');
            const row = list.locator('[aria-posinset="11"]');
            const search = page.locator('item-sidebar .field-box').first();
            const cell = page.locator('system-zones [role="cell"]').first();
            const user = page.locator('sidebar-menu button[user]');
            const density = page.getByRole('group', {
                name: 'Display density',
            });
            const option = (name: string) =>
                density.getByRole('radio', { name });

            await expect(cell).toHaveCSS('height', '56px');
            await list.evaluate((el) => (el.scrollTop = 10 * 56));
            await expect(row).toBeInViewport();
            await user.click();
            await expect(option('Standard')).toBeChecked();

            for (const [name, height] of [
                ['Compact', 32],
                ['Touch', 48],
            ] as const) {
                await density.getByText(name, { exact: true }).click();
                await expect(option(name)).toBeChecked();
                await expect(search).toHaveCSS('height', height + 'px');
                await expect(cell).toHaveCSS('height', height + 16 + 'px');
                await expect(row).toHaveCSS('top', 10 * (height + 16) + 'px');
                await expect(row).toBeInViewport({ ratio: 1 });
            }

            await page.reload();
            await expect(search).toHaveCSS('height', '48px');
            await user.click();
            await expect(option('Touch')).toBeChecked();
            await option('Touch').press('ArrowLeft');
            await expect(option('Standard')).toBeChecked();
            await expect(search).toHaveCSS('height', '40px');
        });

        test('the language picker previews choices and saves only on selection', async ({
            page,
        }) => {
            await page.goto('/#/systems/space-1/zones?lang=en-GB');
            const user = page.locator('sidebar-menu button[user]');
            const menu = page.locator('user-menu-tooltip');
            const picker = menu.getByRole('combobox');
            const french = page.getByRole('option', {
                name: /Français French/,
            });
            await user.click();
            await expect(picker).toHaveAccessibleName('Language');
            await expect(picker).toContainText('English');
            await picker.press('Enter');
            await expect(
                page.getByRole('option', {
                    name: 'English',
                    selected: true,
                }),
            ).toHaveClass(/active/);
            await picker.press('ArrowDown');
            await picker.press('ArrowDown');
            await expect(french).toHaveClass(/active/);
            await picker.press('Escape');
            await expect(page.getByRole('listbox')).toBeHidden();
            await expect(picker).toBeFocused();
            await expect(picker).toContainText('English');

            await picker.click();
            await french.click();
            await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
            await expect(page).toHaveURL(/systems\/space-1\/zones\?lang=fr/);
            await user.click();
            await expect(picker).toHaveAccessibleName('Langue');
            await expect(picker).toContainText('Français');
            await picker.press('Enter');
            await expect(french).toHaveAttribute('aria-selected', 'true');
            await expect(french).toHaveClass(/active/);
            await picker.press('ArrowUp');
            await picker.press('ArrowUp');
            await picker.press('Enter');
            await expect(page.locator('html')).toHaveAttribute('lang', 'en-AU');
        });

        test('a tooltip stays open when the pointer returns during its exit', async ({
            page,
        }) => {
            await page.emulateMedia({ reducedMotion: 'no-preference' });
            const systems = new FeaturePage(page, 'systems');
            await systems.goto();
            await systems.sidebarItems.first().waitFor();
            const trigger = page.getByTestId('organisation-switcher');
            const tip = page.locator('app-tooltip-panel');
            await trigger.hover();
            await expect(tip).toHaveCSS('opacity', '1');

            // Dismiss and return in one frame, before the exit can finish.
            const closing = await trigger.evaluate((button) => {
                const panel = document.querySelector('app-tooltip-panel')!;
                button.dispatchEvent(
                    new KeyboardEvent('keydown', { key: 'Escape' }),
                );
                const animating = panel.getAnimations().length > 0;
                button.dispatchEvent(new MouseEvent('mouseenter'));
                return animating;
            });
            expect(closing).toBe(true);
            await expect
                .poll(() => tip.evaluate((el) => el.getAnimations().length))
                .toBe(0);
            await expect(tip).toHaveCSS('opacity', '1');
            await page.keyboard.press('Escape');
            await expect(tip).toBeHidden();
        });

        test('opens Manage Instance', async ({ page }) => {
            await new FeaturePage(page, 'systems').goto();
            await menuLink(page, 'admin').click();

            await expect(page).toHaveURL(sectionUrl('admin'));
            await expect(
                page.locator('a[href="#/admin/database"]'),
            ).toBeVisible();
            await expect(page.locator('item-sidebar')).toHaveCount(0);
        });
    });

    test('an unknown route redirects to systems', async ({ page }) => {
        await page.goto('/#/not-a-real-page');

        await expect(page).toHaveURL(sectionUrl('systems'));
        await expect(sidebarSearch(page)).toHaveAccessibleName(
            'Search for Systems...',
        );
    });

    test('a deep link opens the tab of the item', async ({ page }) => {
        await seedMockData(page, 'zones', [
            { id: 'zone-level-1', name: 'Level 1', tags: [] },
        ]);
        const zones = new FeaturePage(page, 'zones');
        await zones.gotoItem('zone-level-1', 'systems');

        await expect(page).toHaveURL(/#\/zones\/zone-level-1\/systems$/);
        await expect(
            page.getByRole('heading', { name: 'Level 1', level: 1 }),
        ).toBeVisible();
        await expect(
            page
                .getByRole('navigation', { name: 'Level 1' })
                .getByRole('link', { name: 'Systems' }),
        ).toHaveAttribute('aria-current', 'page');
    });

    test('the active tab stays visible when an overflowing tab bar narrows', async ({
        page,
    }) => {
        await page.setViewportSize({ width: 768, height: 850 });
        await new FeaturePage(page, 'systems').gotoItem('space-1', 'zones');
        const active = page.locator('item-tablist a[aria-current="page"]');
        await expect(active).toContainText('Zones');
        await expect(active).toBeInViewport({ ratio: 0.99 });
        await page.setViewportSize({ width: 320, height: 568 });
        await expect(active).toBeInViewport({ ratio: 0.99 });
    });

    test('flat items ripple on press unless motion is reduced', async ({
        page,
    }) => {
        await page.emulateMedia({ reducedMotion: 'no-preference' });
        const systems = new FeaturePage(page, 'systems');
        await systems.gotoItem('space-1');
        const tab = page.locator('item-tablist a').first();
        const row = systems.sidebarItems.first();
        // Inspect the animation in the same frame as the press.
        const press = (target: Locator) =>
            target.evaluate((el) => {
                el.dispatchEvent(
                    new PointerEvent('pointerdown', { bubbles: true }),
                );
                return (
                    el.querySelector('.ripple-wave')?.getAnimations().length ??
                    0
                );
            });

        expect(await press(tab)).toBe(1);
        expect(await press(row)).toBe(1);
        expect(await press(systems.addButton)).toBe(0);
        await expect(tab.locator('.ripple-wave')).toHaveCount(0);

        await page.emulateMedia({ reducedMotion: 'reduce' });
        expect(await press(tab)).toBe(0);
    });

    test('browser back returns to the previous section', async ({ page }) => {
        await new FeaturePage(page, 'systems').goto();
        await menuLink(page, 'zones').click();
        await expect(sidebarSearch(page)).toHaveAccessibleName(
            'Search for Zones...',
        );

        await page.goBack();

        await expect(page).toHaveURL(sectionUrl('systems'));
        await expect(sidebarSearch(page)).toHaveAccessibleName(
            'Search for Systems...',
        );
    });
});
