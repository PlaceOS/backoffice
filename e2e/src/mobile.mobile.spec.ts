import { expect, test } from './fixtures/test-fixtures';
import { MobilePage } from './pages';

/**
 * Mobile E2E Tests
 *
 * Mobile flows on phone screens (Pixel 5, iPhone 12):
 * - sections open from the hamburger menu
 * - items are picked from the `item-selection` overlay
 */

const ACTIVITY_SPACE = '01.G.01 Sydney Harbour';
/** The details heading shows the display name of the room */
const ACTIVITY_SPACE_TITLE = 'Sydney Harbour';
/** First room of the list, which is sorted by name. The list only renders
 *  the rows in view */
const FIRST_SPACE = '01.1.01 Think Tank';

/** Sections reached from the menu and their route */
const MENU_SECTIONS = [
    { name: 'Zones', route: 'zones' },
    { name: 'Modules', route: 'modules' },
    { name: 'Drivers', route: 'drivers' },
    { name: 'Triggers', route: 'triggers' },
];

test.describe('Mobile', () => {
    let systems: MobilePage;

    test.beforeEach(async ({ page }) => {
        systems = new MobilePage(page, 'systems');
    });

    test.describe('Navigation', () => {
        test('hides the desktop lists behind the menu button', async () => {
            await systems.goto();

            await expect(systems.page.locator('item-sidebar')).toBeHidden();
            await expect(systems.menuButton).toBeVisible();
            await expect(systems.menu).not.toHaveClass(/!flex/);
        });

        test('the menu opens and closes', async ({ browserName }) => {
            await systems.goto();
            await systems.pick(ACTIVITY_SPACE, ACTIVITY_SPACE_TITLE);

            await systems.openMenu();
            await expect(
                systems.menu.getByRole('link', { name: 'PlaceOS' }),
            ).toBeVisible();
            const close = systems.menu.getByRole('button', { name: 'Close' });
            await expect(close).toBeFocused();
            await systems.menuButton.focus();
            await expect(close).toBeFocused();
            // WebKit uses Option+Tab to include buttons in keyboard navigation.
            await close.press(
                browserName === 'webkit' ? 'Alt+Shift+Tab' : 'Shift+Tab',
            );
            const skip = systems.page.getByRole('button', {
                name: 'Skip to main content',
            });
            await expect(skip).toBeFocused();
            await skip.press('Escape');
            await expect(systems.menuButton).toBeFocused();
            await systems.openMenu();
            await systems.closeMenu();
            await expect(systems.menuButton).toBeFocused();
        });

        test('Touch shows the last language and keeps the choice on the same page', async ({
            page,
        }) => {
            await page.goto('/#/systems/space-1/zones');
            await systems.openMenu();
            await systems.menu.locator('button[user]').tap();
            const menu = page.locator('user-menu-tooltip');
            await menu.getByText('Touch', { exact: true }).tap();
            await menu.getByRole('combobox', { name: 'Language' }).tap();
            const arabic = page.getByRole('option', { name: /العربية Arabic/ });
            await expect(arabic).toBeInViewport({ ratio: 1 });
            await arabic.tap();
            await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
            await expect(page).toHaveURL(/systems\/space-1\/zones$/);
            await systems.openMenu();
            await systems.menu.locator('button[user]').tap();
            await expect(menu.getByRole('combobox')).toContainText('العربية');
        });

        test('menu links open each section', async ({ page }) => {
            for (const section of MENU_SECTIONS) {
                await test.step(section.name, async () => {
                    // The picker covers the menu button until an item is picked
                    await systems.gotoItem('space-1');
                    await systems.openMenu();
                    await systems.menuLink(section.name).click();

                    await expect(page).toHaveURL(
                        new RegExp(`#/${section.route}/`),
                    );
                    await expect(systems.pickerInput).toBeVisible();
                });
            }
        });
    });

    test.describe('Item Picker', () => {
        test('opens with the item list when nothing is selected', async () => {
            await systems.goto();

            await expect(systems.pickerInput).toBeVisible();
            await expect(systems.pickerItem(FIRST_SPACE)).toBeVisible();
        });

        test('search filters the list', async () => {
            await systems.goto();
            await systems.pickerInput.fill('01.G.02');

            await expect(
                systems.pickerItem('01.G.02 Melbourne Cup'),
            ).toBeVisible();
            await expect(systems.pickerItem(ACTIVITY_SPACE)).toHaveCount(0);
        });

        test('tapping an item opens its details and closes the picker', async ({
            page,
        }) => {
            await systems.goto();
            await systems.pickerInput.fill('01.G.01');
            await systems.pickerItem(ACTIVITY_SPACE).tap();

            await expect(page).toHaveURL(/#\/systems\/space-1\//);
            await expect(systems.itemName).toHaveText(ACTIVITY_SPACE_TITLE);
            await expect(systems.pickerInput).toBeHidden();
        });

        test('Escape dismisses a row tooltip before the picker', async ({
            page,
            browserName,
        }) => {
            const zones = new MobilePage(page, 'zones');
            await zones.gotoItem('bld-01');
            await zones.openPicker();
            await expect(zones.pickerInput).toBeFocused();
            const first = page
                .locator('item-selection virtual-scroll a')
                .first();
            const tab = browserName === 'webkit' ? 'Alt+Tab' : 'Tab';
            await page.locator('item-selection app-select').press(tab);
            await expect(first).toBeFocused();
            const tooltip = page.locator('app-tooltip-panel');
            await expect(tooltip).toBeVisible();
            await page.keyboard.down('Escape');
            await expect(tooltip).toBeHidden();
            // Holding the key must not dismiss the picker as well.
            await page.keyboard.down('Escape');
            await page.keyboard.up('Escape');
            await expect(first).toBeFocused();
            await page.keyboard.press('Escape');
            await expect(zones.pickerInput).toBeHidden();
        });

        test('the picker opens again after a pick', async () => {
            await systems.goto();
            await systems.pick(ACTIVITY_SPACE, ACTIVITY_SPACE_TITLE);

            await systems.openPicker();
            await expect(systems.pickerInput).toHaveValue(ACTIVITY_SPACE);
            await expect(systems.pickerItem(ACTIVITY_SPACE)).toHaveAttribute(
                'aria-current',
                'page',
            );
            await systems.pick('01.G.02 Melbourne Cup', 'Melbourne Cup');
        });
    });

    test.describe('Systems', () => {
        test('tabs show their content', async () => {
            await systems.goto();
            await systems.pick(ACTIVITY_SPACE, ACTIVITY_SPACE_TITLE);

            await systems.openTab('zones');

            await expect(
                systems.tabContent.getByRole('link', {
                    name: 'Innovation Hub',
                    exact: true,
                }),
            ).toBeVisible();
        });

        test('the edit form holds the current name', async () => {
            await systems.goto();
            await systems.pick(ACTIVITY_SPACE, ACTIVITY_SPACE_TITLE);
            await systems.openEditModal();

            await expect(
                systems.dialog.getByPlaceholder('System Name'),
            ).toHaveValue(ACTIVITY_SPACE);
        });

        test('zoom keeps the editor and discard actions reachable', async ({
            browserName,
            page,
        }) => {
            test.skip(browserName !== 'chromium', 'Pinch zoom requires CDP');
            await systems.goto();
            await systems.pick(ACTIVITY_SPACE, ACTIVITY_SPACE_TITLE);
            await systems.openEditModal();
            const name = systems.dialog.getByPlaceholder('System Name');

            const cdp = await page.context().newCDPSession(page);
            const zoom = async (
                width: number,
                height: number,
                scale: number,
            ) => {
                await page.setViewportSize({ width, height });
                await cdp.send('Emulation.setPageScaleFactor', {
                    pageScaleFactor: scale,
                });
                await expect
                    .poll(() =>
                        page.evaluate(() => window.visualViewport.scale),
                    )
                    .toBeCloseTo(scale);
            };
            const checkInView = async (selector: string, count: number) => {
                const actions = page.locator(selector);
                await expect
                    .poll(() =>
                        actions.evaluateAll((buttons) => {
                            const v = window.visualViewport;
                            return buttons.filter((button) => {
                                const r = button.getBoundingClientRect();
                                return (
                                    r.width &&
                                    r.height &&
                                    r.left >= v.offsetLeft - 1 &&
                                    r.top >= v.offsetTop - 1 &&
                                    r.right <= v.offsetLeft + v.width + 1 &&
                                    r.bottom <= v.offsetTop + v.height + 1
                                );
                            }).length;
                        }),
                    )
                    .toBe(count);
            };

            await zoom(1194, 834, 3);
            await checkInView(
                'fullscreen-modal-shell :is(header, footer) button',
                3,
            );

            await zoom(568, 320, 3);
            await name.scrollIntoViewIfNeeded();
            // Allow rounding at fractional CSS pixels under pinch zoom.
            await expect(name).toBeInViewport({ ratio: 0.99 });
            await name.fill('Draft');
            await zoom(851, 393, 3);
            const cancel = systems.dialog.getByRole('button', {
                name: 'Cancel',
            });
            await cancel.scrollIntoViewIfNeeded();
            await checkInView('fullscreen-modal-shell footer button', 2);

            await zoom(393, 851, 2);
            await checkInView('fullscreen-modal-shell footer button', 2);
            await cancel.press('Enter');
            await checkInView('confirm-modal footer button', 2);
            await zoom(851, 393, 3);
            const discard = page.getByRole('button', {
                name: 'Discard',
                exact: true,
            });
            await checkInView('cdk-dialog-container:has(confirm-modal)', 1);
            await discard.scrollIntoViewIfNeeded();
            await checkInView('confirm-modal footer button', 2);
            // Target the button centre relative to the visual viewport.
            const [x, y] = await discard.evaluate((button) => {
                const rect = button.getBoundingClientRect();
                const { offsetLeft, offsetTop } = window.visualViewport;
                return [
                    rect.x + rect.width / 2 - offsetLeft,
                    rect.y + rect.height / 2 - offsetTop,
                ];
            });
            await page.touchscreen.tap(x, y);
            await expect(systems.dialog).toBeHidden();
        });

        test('closing the edit form keeps the system unchanged', async () => {
            await systems.goto();
            await systems.pick(ACTIVITY_SPACE, ACTIVITY_SPACE_TITLE);
            await systems.openEditModal();

            await systems.dialog
                .getByPlaceholder('System Name')
                .fill('Not Saved');
            await systems.dialog
                .getByRole('button', { name: 'Cancel', exact: true })
                .click();
            const prompt = systems.page.getByRole('dialog', {
                name: 'Discard changes?',
            });
            await expect(prompt).toHaveAccessibleDescription(/unsaved changes/);
            const cancel = prompt.getByRole('button', { name: 'Cancel' });
            const discard = prompt.getByRole('button', { name: 'Discard' });
            await expect(cancel).toBeFocused();
            await expect(discard).toBeInViewport({ ratio: 1 });
            // Stack the actions on a phone so both have a full-width target.
            expect((await discard.boundingBox()).y).toBeGreaterThan(
                (await cancel.boundingBox()).y,
            );
            await discard.click();

            await expect(systems.dialog).toBeHidden();
            await expect(systems.itemName).toHaveText(ACTIVITY_SPACE_TITLE);
        });
    });
});
