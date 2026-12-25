import { expect, holdMetadata, test } from './fixtures/test-fixtures';
import { SystemsPage } from './pages';

/**
 * Systems E2E Tests
 *
 * Tests for user stories US-SYS-001 through US-SYS-012
 */

/** A UI mock room with room control: 10 modules, 4 zones, no triggers */
const ACTIVITY_SPACE = 'space-1';
const ACTIVITY_SPACE_NAME = '01.G.01 Sydney Harbour';
/** The details heading shows the display name of the room */
const ACTIVITY_SPACE_TITLE = 'Sydney Harbour';
/** The room after it in the list */
const NEXT_SPACE_NAME = '01.G.02 Melbourne Cup';
/** The list is sorted by name and only renders the rows in view */
const FIRST_SPACE = 'space-9';
const FIRST_SPACE_NAME = '01.1.01 Think Tank';

test.describe('Systems', () => {
    let systems: SystemsPage;

    test.beforeEach(async ({ page }) => {
        systems = new SystemsPage(page);
    });

    test.describe('US-SYS-001: View Systems List', () => {
        test('AC-SYS-001-1: lists the systems', async ({
            page,
            browserName,
        }) => {
            await systems.gotoItem(ACTIVITY_SPACE);
            const url = page.url();

            const rows = page.locator('item-sidebar').getByRole('listitem');
            await expect(rows.first()).toContainText(FIRST_SPACE_NAME);
            await expect(rows.nth(1)).toContainText('01.1.02 Solution Studio');
            const rowSpacing = () =>
                rows.evaluateAll(
                    ([first, second]) =>
                        second.getBoundingClientRect().top -
                        first.getBoundingClientRect().top,
                );
            expect(await rowSpacing()).toBe(56);
            await page.evaluate(() =>
                document.documentElement.style.setProperty(
                    '--font-size',
                    '24px',
                ),
            );
            await expect.poll(rowSpacing).toBe(72);

            // Narrow the text column without changing the virtual row height.
            const link = rows.first().getByRole('link');
            await link.evaluate((el) => (el.style.width = '8rem'));
            await page.clock.install();
            await link.press('ArrowRight');
            // The global tab shortcut waits 100 ms before navigating.
            await page.clock.runFor(200);
            await expect(page).toHaveURL(url);
            await expect(link).toBeFocused();
            await expect
                .poll(() =>
                    link.locator('small').evaluate((el) => el.scrollLeft),
                )
                .toBeGreaterThan(0);
            await link.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
            await expect(rows.nth(1).getByRole('link')).toBeFocused();
        });

        test('arrow keys switch tabs after clicking an overflowing row', async ({
            page,
        }) => {
            await systems.gotoItem(ACTIVITY_SPACE);
            const link = systems.itemLink(FIRST_SPACE_NAME);
            await link.evaluate((el) => (el.style.width = '5rem'));
            const name = link.locator('strong');
            expect(
                await name.evaluate((el) => el.scrollWidth > el.clientWidth),
            ).toBe(true);

            await name.click();
            await expect(systems.itemName).toHaveText('Think Tank');
            await page.keyboard.press('ArrowRight');
            await expect(page).toHaveURL(
                new RegExp(`#/systems/${FIRST_SPACE}/modules`),
            );
            // Clicking the padding can focus the link itself.
            await link.click({ position: { x: 4, y: 12 } });
            await page.keyboard.press('ArrowLeft');
            await expect(page).toHaveURL(
                new RegExp(`#/systems/${FIRST_SPACE}/about`),
            );
        });

        test('AC-SYS-001-2: search filters the list', async () => {
            await systems.goto();
            await systems.search('01.G.02');

            await expect(systems.itemLink(NEXT_SPACE_NAME)).toBeVisible();
            await expect(systems.itemLink(ACTIVITY_SPACE_NAME)).toHaveCount(0);
        });

        test('AC-SYS-001-3: selecting a system opens its details', async ({
            page,
        }) => {
            await systems.goto();
            await systems.itemLink(FIRST_SPACE_NAME).press('Enter');

            await expect(page).toHaveURL(
                new RegExp(`#/systems/${FIRST_SPACE}/`),
            );
            await expect(systems.itemName).toHaveText('Think Tank');
        });
    });

    test.describe('US-SYS-002: Create New System', () => {
        test('AC-SYS-002-2: required fields are checked', async ({ page }) => {
            await systems.goto();
            await systems.openAddModal();
            await page.setViewportSize({ width: 320, height: 600 });
            await page.evaluate(() =>
                document.documentElement.style.setProperty(
                    '--font-size',
                    '24px',
                ),
            );
            await systems.saveButton.click();
            const footer = systems.dialog.locator('footer');
            const summary = footer.getByRole('alert');
            await expect(summary).toBeInViewport({ ratio: 1 });
            expect(
                await summary.evaluate(
                    (el) => el.scrollHeight <= el.clientHeight,
                ),
            ).toBe(true);
            await expect(
                footer.getByRole('button', { name: 'Cancel' }),
            ).toBeInViewport({ ratio: 1 });
            await expect(systems.saveButton).toBeInViewport({ ratio: 1 });

            await expect(systems.dialog).toBeVisible();
            await expect(
                systems.dialog
                    .locator('app-form-field [error]:visible')
                    .first(),
            ).toBeVisible();
        });

        test('AC-SYS-002-3: saves the system and opens it', async () => {
            await systems.goto();

            await systems.createWith(async () => {
                await systems.selectZone('Innovation Hub');
                await systems.nameField.fill('Huddle Space');
            });

            await expect(systems.itemName).toHaveText('Huddle Space');
            await systems.search('Huddle Space');
            await expect(systems.itemLink('Huddle Space')).toBeVisible();
        });
    });

    test.describe('US-SYS-003: Edit System Details', () => {
        test('AC-SYS-003-1: the edit form holds the current name', async () => {
            await systems.gotoItem(ACTIVITY_SPACE);
            await systems.openEditModal();

            await expect(systems.nameField).toHaveValue(ACTIVITY_SPACE_NAME);
        });

        test('AC-SYS-003-3: a renamed system keeps its new name', async ({
            page,
        }) => {
            await systems.gotoItem(ACTIVITY_SPACE);
            await systems.openEditModal();
            await systems.nameField.fill('01.G.01 Quiet Room');
            const signage = systems.dialog.getByRole('checkbox', {
                name: 'Signage',
            });
            const checked = await signage.isChecked();
            await signage.press('Space');
            await signage.press('Alt+Shift+KeyS');
            await expect(systems.dialog).toBeHidden();

            await page.reload();
            await systems.waitForItemDetails();
            await systems.openEditModal();
            await expect(systems.nameField).toHaveValue('01.G.01 Quiet Room');
            await expect(signage).toBeChecked({ checked: !checked });
        });

        test('clicking outside the editor keeps a draft until discard is confirmed', async ({
            page,
        }) => {
            await systems.gotoItem(ACTIVITY_SPACE);
            await systems.openEditModal();
            const signage = systems.dialog.getByRole('checkbox', {
                name: 'Signage',
            });
            const checked = await signage.isChecked();
            await signage.setChecked(!checked);
            await page
                .locator('.cdk-overlay-backdrop')
                .click({ position: { x: 10, y: 10 } });
            const prompt = page.getByRole('dialog', {
                name: 'Discard changes?',
            });
            await prompt.getByRole('button', { name: 'Cancel' }).click();
            await expect(signage).toBeChecked({ checked: !checked });
            await systems.discardChanges();
        });

        test('AC-SYS-003-4: closing the modal discards changes', async () => {
            await systems.gotoItem(ACTIVITY_SPACE);
            await systems.openEditModal();
            await systems.nameField.fill('Not Saved');
            await systems.discardChanges();

            await expect(systems.dialog).toBeHidden();
            await expect(systems.itemName).toHaveText(ACTIVITY_SPACE_TITLE);
        });

        test('AC-SYS-003-5: a camera feed can be added', async () => {
            await systems.gotoItem(ACTIVITY_SPACE);
            await systems.openEditModal();
            const feeds = systems.dialog.getByRole('group', {
                name: 'Camera feeds',
            });
            await feeds.getByRole('button', { name: 'New item' }).click();
            await feeds.getByLabel('Name 1').fill('Front');
            await feeds
                .getByLabel('Snapshot URL 1')
                .fill('https://cam.example.com/front.jpg');
            await systems.saveButton.click();
            await expect(systems.dialog).toBeHidden();

            await systems.openEditModal();
            await expect(feeds.getByLabel('Name 1')).toHaveValue('Front');
            await expect(feeds.getByLabel('Snapshot URL 1')).toHaveValue(
                'https://cam.example.com/front.jpg',
            );
        });
    });

    test('the duplicate dialog explains the copy limit and rejects fractions', async ({
        page,
    }) => {
        await systems.gotoItem(ACTIVITY_SPACE);
        await systems.openActionMenu();
        await page.getByRole('menuitem', { name: /duplicate/i }).click();
        const copies = systems.dialog.getByRole('spinbutton', {
            name: 'Number of copies',
        });
        const duplicate = systems.dialog.getByRole('button', {
            name: 'Duplicate',
        });
        await expect(copies).toHaveAccessibleDescription(/1 to 50/);
        for (const value of ['1.5', '51']) {
            await copies.fill(value);
            await copies.press('Tab');
            await expect(copies).toHaveAttribute('aria-invalid', 'true');
            await expect(duplicate).toBeDisabled();
        }
        await copies.fill('50');
        await expect(duplicate).toBeEnabled();
    });

    test.describe('US-SYS-004: Delete System', () => {
        test('AC-SYS-004-1: asks for confirmation', async () => {
            await systems.gotoItem(ACTIVITY_SPACE);
            await systems.openDeleteConfirmation();

            await expect(
                systems.page.locator('confirm-modal h2'),
            ).toContainText('Delete');
        });

        test('AC-SYS-004-2: removes the system from the list', async () => {
            await systems.gotoItem(ACTIVITY_SPACE);
            await systems.deleteSelected();
            await systems.search('01.G.0');

            await expect(systems.itemLink(NEXT_SPACE_NAME)).toBeVisible();
            await expect(systems.itemLink(ACTIVITY_SPACE_NAME)).toHaveCount(0);
        });

        test('AC-SYS-004-3: keeps the system when the confirmation is dismissed', async ({
            page,
        }) => {
            await systems.gotoItem(ACTIVITY_SPACE);
            await systems.openDeleteConfirmation();
            await page.keyboard.press('Escape');

            await expect(page.locator('confirm-modal')).toHaveCount(0);
            await expect(systems.itemName).toHaveText(ACTIVITY_SPACE_TITLE);
            await systems.search('01.G.01');
            await expect(systems.itemLink(ACTIVITY_SPACE_NAME)).toBeVisible();
        });
    });

    test.describe('US-SYS-006: Manage System Modules', () => {
        test('the two add actions stay together on a tablet in Touch mode', async ({
            page,
        }) => {
            await systems.gotoItem(ACTIVITY_SPACE, 'modules');
            await page.locator('sidebar-menu button[user]').click();
            await page
                .getByRole('group', { name: 'Display density' })
                .getByText('Touch', { exact: true })
                .click();
            await page.keyboard.press('Escape');
            await page.setViewportSize({ width: 768, height: 850 });

            const actions = page.locator('[add-module] button');
            await expect(actions).toHaveCount(2);
            const [existing, create] = await actions.evaluateAll((buttons) =>
                buttons.map((button) => button.getBoundingClientRect().top),
            );
            expect(create).toBe(existing);
        });

        test('AC-SYS-006-1: lists the modules and links to them', async ({
            page,
        }) => {
            await systems.gotoItem(ACTIVITY_SPACE);
            await systems.openTab('modules');

            await systems.tabContent
                .getByRole('link', { name: 'KNX BAOS Lighting' })
                .first()
                .click();

            await expect(page).toHaveURL(/#\/modules\/mod-/);
            await expect(systems.itemName).toHaveText('KNX BAOS Lighting');
        });

        test('saves an edited module from the modules tab and stays on the system', async ({
            page,
        }) => {
            await systems.gotoItem(ACTIVITY_SPACE, 'modules');
            const url = page.url();
            await systems.tabContent
                .getByRole('button', { name: 'Edit' })
                .first()
                .click();
            await expect(systems.dialog).toContainText('Edit Module');
            await systems.dialog
                .getByRole('textbox', { name: 'Custom Name' })
                .fill('Edited_Lights');
            await systems.saveButton.click();
            await expect(systems.dialog).toBeHidden();

            await expect(page).toHaveURL(url);
            await expect(systems.itemName).toHaveText(ACTIVITY_SPACE_TITLE);
            await expect(systems.tabContent).toContainText('Edited_Lights');
        });

        test('saves a new module from the modules tab and stays on the system', async ({
            page,
        }) => {
            await systems.gotoItem(ACTIVITY_SPACE, 'modules');
            const url = page.url();
            await systems.tabContent
                .getByRole('button', { name: 'Add New' })
                .click();
            await expect(systems.dialog).toContainText('New module');
            await systems.dialog
                .getByRole('combobox', { name: 'Search...' })
                .last()
                .fill('KNX');
            await page
                .getByRole('option', { name: /KNX BAOS Lighting/ })
                .first()
                .click();
            await systems.dialog
                .getByRole('textbox', { name: /IP Address/ })
                .fill('10.0.0.5');
            await systems.dialog
                .getByRole('spinbutton', { name: 'Port Number' })
                .fill('12004');
            await systems.dialog
                .getByRole('textbox', { name: 'Custom Name' })
                .fill('Added_Lights');
            await systems.saveButton.click();
            await expect(systems.dialog).toBeHidden();

            await expect(page).toHaveURL(url);
            await expect(systems.itemName).toHaveText(ACTIVITY_SPACE_TITLE);
            await expect(systems.tabContent).toContainText('Added_Lights');
        });

        test('AC-SYS-006-5: search filters the execute module selector', async ({
            page,
        }) => {
            await systems.gotoItem(ACTIVITY_SPACE, 'modules');
            // The selector re-renders and closes when the module list loads
            await expect(
                systems.tabContent
                    .getByRole('link', { name: 'KNX BAOS Lighting' })
                    .first(),
            ).toBeVisible();
            await systems.searchExecuteModules('Lighting');

            const options = page
                .locator('.cdk-overlay-pane app-option')
                .filter({ hasText: /\S/ });
            await expect(
                options.filter({ hasText: /Lighting/i }).first(),
            ).toBeVisible();
            await expect(
                options.filter({ hasNotText: /Lighting/i }),
            ).toHaveCount(0);
        });
    });

    test.describe('US-SYS-007: View System Zones', () => {
        test('zone actions share a height when their labels wrap', async ({
            page,
        }) => {
            await systems.gotoItem(ACTIVITY_SPACE, 'zones');
            await page.setViewportSize({ width: 390, height: 844 });
            const actions = page.locator('system-zones section > button[btn]');
            await expect(actions).toHaveCount(3);
            const heights = await actions.evaluateAll((buttons) =>
                buttons.map((button) => button.getBoundingClientRect().height),
            );
            expect(new Set(heights).size).toBe(1);
        });

        test('AC-SYS-007-1: lists every zone the system is in', async () => {
            await systems.gotoItem(ACTIVITY_SPACE);
            await systems.openTab('zones');

            for (const name of [
                'Ground Floor',
                'Innovation Hub',
                'Sydney Region',
                'PlaceOS Global',
            ]) {
                await expect(
                    systems.tabContent.getByRole('link', {
                        name,
                        exact: true,
                    }),
                ).toBeVisible();
            }
        });

        test('zone search excludes pending selections and explains an empty result', async ({
            page,
        }) => {
            await systems.gotoItem(ACTIVITY_SPACE, 'zones');
            const search = page.getByPlaceholder('Search for zones...');
            await search.fill('Level 1');
            const options = page.getByRole('option');
            await expect(options.first()).toHaveAccessibleName(/bld-01_lvl-1$/);
            await search.press('ArrowDown');
            await page.keyboard.press('Enter');
            await page.keyboard.type('Level 1');
            await expect(search).toHaveValue('Level 1');
            await expect(
                page.getByRole('option', { name: /bld-03_lvl-1$/ }),
            ).toBeVisible();
            await expect(
                page.getByRole('option', { name: /bld-01_lvl-1$/ }),
            ).toHaveCount(0);
            await search.fill('No such zone');
            await expect(page.getByRole('listbox')).toHaveText(
                'No matching results',
            );
        });

        test('a zone draft survives tab changes and asks before leaving the system', async ({
            page,
        }) => {
            await systems.gotoItem(ACTIVITY_SPACE, 'zones');
            await page.getByPlaceholder('Search for zones...').fill('Level');
            await page.getByRole('option').first().click();
            const unsaved = systems.tabContent.getByText('Unsaved', {
                exact: true,
            });
            await expect(unsaved).toBeVisible();
            await systems.openTab('about');
            await systems.openTab('zones');
            await expect(unsaved).toBeVisible();
            await systems.itemLink(FIRST_SPACE_NAME).click();
            await expect(page.getByRole('dialog')).toBeVisible();
            await page.keyboard.press('Escape');
            await expect(unsaved).toBeVisible();
            await systems.itemLink(FIRST_SPACE_NAME).click();
            await page
                .getByRole('button', { name: 'Discard', exact: true })
                .click();
            await expect(systems.itemName).toHaveText('Think Tank');
            await expect(unsaved).toHaveCount(0);
        });

        test('AC-SYS-007-2: a zone link opens that zone', async ({ page }) => {
            await systems.gotoItem(ACTIVITY_SPACE, 'zones');

            await systems.tabContent
                .getByRole('link', { name: 'Innovation Hub' })
                .click();

            await expect(page).toHaveURL(/#\/zones\/bld-01/);
            await expect(systems.itemName).toHaveText('Innovation Hub');
        });
    });

    test.describe('US-SYS-008: Manage System Triggers', () => {
        test('AC-SYS-008-1: shows the empty triggers list', async () => {
            await systems.gotoItem(ACTIVITY_SPACE);
            await systems.openTab('triggers');

            await expect(systems.tabContent).toContainText(
                'No triggers for selected system',
            );
        });
    });

    test.describe('US-SYS-009: Manage System Metadata', () => {
        test('AC-SYS-009-1: shows the empty metadata list', async () => {
            await systems.gotoItem(ACTIVITY_SPACE);
            await systems.openTab('metadata');

            await expect(systems.tabContent).toContainText(
                'No Metadata blocks found',
            );
        });

        test('AC-SYS-009-2: renders the metadata view after a slow load', async ({
            page,
        }) => {
            const release = await holdMetadata(page);
            await systems.gotoItem(ACTIVITY_SPACE, 'metadata');

            await expect(systems.metadataLoadingSpinner).toBeVisible();
            await release();
            await expect(systems.metadataLoadingSpinner).toBeHidden();
            await expect(systems.tabContent).toContainText(
                'No Metadata blocks found',
            );
            await expect(page.getByText(/Error loading metadata/i)).toHaveCount(
                0,
            );
        });
    });

    test.describe('US-SYS-010: View System History', () => {
        test('AC-SYS-010-3: opens the settings history view', async () => {
            await systems.gotoItem(ACTIVITY_SPACE);
            await systems.openTab('history');

            await expect(
                systems.tabContent.getByRole('combobox', {
                    name: 'Select current settings',
                }),
            ).toBeVisible();
        });
    });

    test.describe('US-SYS-011: Start and Stop System', () => {
        test('AC-SYS-011-2: stops the system after confirmation', async ({
            page,
        }) => {
            await systems.gotoItem(ACTIVITY_SPACE);
            await systems.stopButton.click();

            await expect(page.locator('confirm-modal')).toContainText(
                'Stop system?',
            );
            await systems.acceptButton.click();

            await expect(
                systems.notification('Successfully stopped system'),
            ).toBeVisible();
        });

        test('AC-SYS-011-1: starts the system after confirmation', async ({
            page,
        }) => {
            await systems.gotoItem(ACTIVITY_SPACE);
            await systems.startButton.click();

            await expect(page.locator('confirm-modal')).toContainText(
                'Start system?',
            );
            await systems.acceptButton.click();

            await expect(
                systems.notification('Successfully started system'),
            ).toBeVisible();
        });
    });
});
