import { Page } from '@playwright/test';
import {
    expect,
    holdResponse,
    seedMockData,
    seedSession,
    test,
} from './fixtures/test-fixtures';
import { AdminPage } from './pages';

/**
 * Admin E2E Tests
 *
 * Tests for user stories US-ADM-001 through US-ADM-016
 */

/** Admin menu entries, their route id and the heading of the section */
const SECTIONS = [
    { name: 'About', id: 'about', heading: 'Backoffice & PlaceOS Details' },
    { name: 'Database', id: 'database', heading: 'PlaceOS Database' },
    { name: 'Clusters', id: 'clusters', heading: 'PlaceOS Clusters' },
    { name: 'Edges', id: 'edge', heading: 'PlaceOS Edge Nodes' },
    { name: 'Interfaces', id: 'interfaces', heading: 'PlaceOS Interfaces' },
    { name: 'MQTT Brokers', id: 'brokers', heading: 'MQTT Brokers' },
    { name: 'Staff Tenants', id: 'staff-api', heading: 'Staff API Tenants' },
    {
        name: 'Resource Imports',
        id: 'resource-imports',
        heading: 'Resource Imports',
    },
    { name: 'Extensions', id: 'extensions', heading: 'Extensions' },
    {
        name: 'Application Keys',
        id: 'api-keys',
        heading: 'PlaceOS Application Keys',
    },
    { name: 'Device Proxies', id: 'device-proxies', heading: 'Device Proxies' },
    { name: 'Custom Schemas', id: 'schemas', heading: 'Custom Schemas' },
    {
        name: 'Data Stores',
        id: 'upload-storage',
        heading: 'PlaceOS Data Stores',
    },
    {
        name: 'Uploads Library',
        id: 'upload-library',
        heading: 'Uploads Library',
    },
    { name: 'Build Jobs', id: 'build-jobs', heading: 'Build Service Jobs' },
];

const API_KEYS = [
    {
        id: 'api_key-e2e',
        name: 'E2E App Key',
        description: 'Existing e2e API key',
        authority_id: 'mock-authority',
        scopes: ['public'],
        permissions: 'user',
        user_id: 'current',
        created_at: Math.floor(Date.now() / 1000),
        updated_at: Math.floor(Date.now() / 1000),
    },
];

const DEVICE_PROXIES = [
    {
        id: '0192f1c4-0000-7000-8000-000000000001',
        authority_id: 'mock-authority',
        slug: 'lobby-camera',
        name: 'E2E Lobby Camera',
        description: 'Axis camera in the lobby',
        auth_type: 'digest',
        secrets: { username: 'root', password: 'e2e-secret-value' },
        script: null,
        verify_tls: false,
        created_at: Math.floor(Date.now() / 1000),
        updated_at: Math.floor(Date.now() / 1000),
    },
];

const TENANT = {
    id: 2,
    name: 'E2E Tenant',
    domain: 'place.tech',
    platform: 'google',
    delegated: true,
    booking_limits: {},
    booking_range: {},
    booking_period: { desk: 240, parking: 1470, locker: 45 },
    early_checkin: 3600,
};

/** Tenant as saved by the mock staff API */
async function storedTenant(page: Page): Promise<typeof TENANT> {
    return page.evaluate(
        () =>
            JSON.parse(
                sessionStorage.getItem('PLACEOS.mocks.api_staff_v1_tenants'),
            )[0],
    );
}

test.describe('Admin', () => {
    let admin: AdminPage;

    test.beforeEach(async ({ page }) => {
        admin = new AdminPage(page);
    });

    test('each admin menu entry opens its section', async ({ page }) => {
        await admin.goto();

        for (const section of SECTIONS) {
            await test.step(section.name, async () => {
                await admin.sectionLink(section.id).click();

                await expect(page).toHaveURL(
                    new RegExp(`#/admin/${section.id}$`),
                );
                await expect(admin.section).toContainText(section.heading);
            });
        }
    });

    test.describe('US-ADM-003: View System Information', () => {
        test('AC-ADM-003-1: shows the backoffice version and commit', async () => {
            await admin.gotoSection('about');

            await expect(admin.section).toContainText('Version');
            await expect(admin.section).toContainText(
                /Commit hash\s*g?[0-9a-f]{7,}/,
            );
        });

        test('keeps wide tables and code inside the changelog on narrow screens', async ({
            page,
        }) => {
            const long_name = 'service'.repeat(20);
            await page.route('**/CHANGELOG.md', (route) =>
                route.fulfill({
                    contentType: 'text/markdown',
                    body: [
                        '# Changelog',
                        'All notable changes to this project will be documented in this file.',
                        '## [1.2.3] - 2026-12-10',
                        `| Name | Version |\n| --- | --- |\n| ${long_name} | 1.2.3 |`,
                        '```\n' + long_name + '\n```',
                    ].join('\n\n'),
                }),
            );
            await admin.gotoSection('about');
            await page.setViewportSize({ width: 375, height: 740 });
            await page
                .getByRole('button', { name: /view changelog/i })
                .first()
                .click();
            const dialog = page.getByRole('dialog');
            await expect(
                dialog.getByRole('heading', { name: /1\.2\.3/ }),
            ).toBeVisible();
            await expect(
                dialog.getByRole('heading', { name: 'Changelog', exact: true }),
            ).toHaveCount(1);
            await expect(dialog).not.toContainText('All notable changes');
            const content = dialog.locator('.markdown');
            expect(
                await content.evaluate(
                    (el) => el.scrollWidth <= el.clientWidth,
                ),
            ).toBe(true);
            for (const selector of ['.markdown-table', 'pre']) {
                expect(
                    await content
                        .locator(selector)
                        .evaluate((el) => el.scrollWidth > el.clientWidth),
                ).toBe(true);
            }
        });

        test('lists each backend service in a row and scrolls to its build time', async ({
            page,
        }) => {
            await admin.gotoSection('about');
            const services = admin.section.getByRole('region', {
                name: 'Backend Services',
            });
            const table = services.getByRole('table');
            const api = table.getByRole('row').filter({ hasText: 'rest-api' });
            await expect(api.getByRole('cell')).toHaveText([
                'rest-api',
                '3.15.1',
                '2026.12',
                '8a2b74cd',
                /2026/,
            ]);
            await expect(
                table.getByRole('row', { name: /core/ }),
            ).toBeVisible();

            await page.setViewportSize({ width: 390, height: 740 });
            const build = api.getByRole('cell').last();
            await expect(build).not.toBeInViewport();
            await services.hover();
            await page.mouse.wheel(800, 0);
            await expect(build).toBeInViewport({ ratio: 0.99 });
            await expect(services).toBeInViewport({ ratio: 1 });
        });
    });

    test.describe('US-ADM-004: View Database Status', () => {
        test('the tablet section menu opens Application Keys and keeps both actions in view', async ({
            page,
        }) => {
            await admin.gotoSection('database');
            await page.locator('sidebar-menu button[user]').click();
            await page
                .getByRole('group', { name: 'Display density' })
                .getByText('Touch', { exact: true })
                .click();
            await page.keyboard.press('Escape');
            await page.setViewportSize({ width: 768, height: 850 });
            const first = await admin.exportZoneTreeButton.boundingBox();
            const second = await admin.importZoneTreeButton.boundingBox();
            expect(
                first.x + first.width <= second.x ||
                    first.y + first.height <= second.y,
            ).toBe(true);
            await page.getByRole('button', { name: 'Manage Instance' }).click();
            await page
                .getByRole('menuitem', { name: 'Application Keys' })
                .click();
            await page.setViewportSize({ width: 320, height: 640 });
            for (const name of ['Add App Key', 'Quick Create']) {
                await expect(
                    admin.section.getByRole('button', { name }),
                ).toBeInViewport({ ratio: 1 });
            }
        });

        test('AC-ADM-004-4: export asks for the parent zones first', async () => {
            await admin.gotoSection('database');
            await admin.exportZoneTreeButton.click();

            await expect(
                admin.dialog.getByRole('heading', { name: 'Export Zone Tree' }),
            ).toBeVisible();
            await expect(
                admin.dialog.locator('item-search-field'),
            ).toBeVisible();
            await expect(
                admin.dialog.getByRole('button', { name: 'Export Selected' }),
            ).toBeDisabled();
        });

        test('AC-ADM-004-5: import accepts CSV files', async () => {
            await admin.gotoSection('database');

            await expect(admin.importZoneTreeButton).toBeVisible();
            await expect(admin.zoneTreeImportInput).toHaveAttribute(
                'accept',
                /text\/csv|\.csv/,
            );
        });
    });

    test.describe('Build Jobs', () => {
        test('floats progress at the bottom of the jobs panel while it loads', async ({
            page,
        }) => {
            const release = await holdResponse(page, 'build_jobs');
            await admin.gotoSection('build-jobs');
            const panel = admin.section.getByRole('tabpanel');
            const bar = page.getByRole('main').getByRole('progressbar');
            await expect(bar).toBeInViewport({ ratio: 1 });
            await expect(bar).toHaveCSS('pointer-events', 'none');
            const bounds = await panel.boundingBox();
            const progress = await bar.boundingBox();
            if (!bounds || !progress)
                throw new Error(
                    'Expected the jobs panel and loading bar to be visible',
                );
            expect(
                bounds.y + bounds.height - progress.y - progress.height,
            ).toBeCloseTo(16, 0);
            expect(progress.x + progress.width / 2).toBeCloseTo(
                bounds.x + bounds.width / 2,
                0,
            );
            await release();
            await expect(bar).toBeHidden();
            await expect(panel).toContainText('drivers/place/meet.cr');
        });

        test('lists the build jobs and cancels one', async ({ page }) => {
            await admin.gotoSection('build-jobs');
            const row = await admin.tableRow(
                'drivers/place/meet.cr',
                admin.section,
            );
            await row.getByRole('button', { name: 'Cancel Build Job' }).click();
            await page.locator('confirm-modal button[name="accept"]').click();

            await expect(
                admin.section.locator('[data-row]').filter({
                    hasText: 'drivers/place/meet.cr',
                }),
            ).toHaveCount(0);
            await expect(admin.section).toContainText(
                'drivers/place/bookings.cr',
            );
        });
    });

    test.describe('US-ADM-006: Manage MQTT Brokers', () => {
        test('adds a broker to the list', async ({ page }) => {
            await admin.gotoSection('brokers');
            await expect(admin.section).toContainText('No MQTT Brokers');

            await page.getByRole('button', { name: 'Add MQTT Broker' }).click();
            await admin.dialog
                .getByRole('textbox', { name: 'Name', exact: true })
                .fill('Building Broker');
            await admin.dialog
                .getByRole('textbox', { name: 'Host' })
                .fill('mqtt.place.tech');
            await admin.dialog
                .getByRole('textbox', { name: 'Username' })
                .fill('placeos');
            await admin.dialog
                .getByRole('textbox', { name: 'Password' })
                .fill('secret');
            await admin.saveButton.click();
            await expect(admin.dialog).toBeHidden();

            await expect(admin.section).toContainText('Building Broker');
            await expect(admin.section).toContainText('mqtt.place.tech');
        });
    });

    test.describe('US-ADM-008: Manage Backoffice Extensions', () => {
        test('AC-ADM-008-2: adds an extension to the domain', async ({
            page,
        }) => {
            await admin.gotoSection('extensions');
            await expect(admin.section).toContainText(
                'No extensions available for the selected domain',
            );

            await page.getByRole('button', { name: 'Add Extension' }).click();
            await admin.dialog
                .getByRole('textbox', { name: 'Name', exact: true })
                .fill('Floor Plans');
            await admin.dialog
                .getByRole('textbox', { name: 'URL' })
                .fill('https://maps.place.tech');
            await admin.saveButton.click();
            await expect(admin.dialog).toBeHidden();

            await expect(admin.section).toContainText('Floor Plans');
            await expect(admin.section).toContainText(
                'https://maps.place.tech',
            );
        });
    });

    test.describe('US-ADM-009: Manage Tenants', () => {
        test('AC-ADM-009-1: lists the tenants and their platform', async () => {
            await admin.gotoSection('staff-api');

            const row = await admin.tableRow('Default Tenant', admin.section);
            await expect(row.nth(1)).toHaveText(/google/);
        });

        test.describe('Maximum booking length', () => {
            test.beforeEach(async ({ page }) => {
                await seedSession(page, 'api_staff_v1_tenants', [TENANT]);
                await admin.gotoSection('staff-api');
            });

            test('AC-ADM-009-2: shows lengths without empty units', async () => {
                await expect(
                    await admin.tenantBookingPeriods('E2E Tenant'),
                ).toHaveText([
                    'desk: 4 hours',
                    'parking: 1 day 30 minutes',
                    'locker: 45 minutes',
                ]);
            });

            test('AC-ADM-009-3: edits lengths as days, hours and minutes', async ({
                page,
            }) => {
                await admin.editTenant('E2E Tenant');

                const rows = admin.bookingPeriodRows;
                await expect(rows).toHaveCount(3);
                await expect(
                    rows.nth(1).getByRole('spinbutton', { name: 'Days' }),
                ).toHaveValue('1');
                await expect(
                    rows.nth(1).getByRole('combobox', { name: 'Hours' }),
                ).toContainText('0 hours');
                await expect(
                    rows.nth(1).getByRole('combobox', { name: 'Minutes' }),
                ).toContainText('30 minutes');

                // desk: 4 hours => 4 hours 30 minutes
                await admin.setBookingPeriod(0, { minutes: 30 });
                await expect(
                    admin.dialog.locator('[period-total]').first(),
                ).toHaveText('4 hours 30 minutes');

                // Remove locker and add a two day room booking length
                await rows
                    .nth(2)
                    .getByRole('button', { name: 'Delete' })
                    .click();
                await admin.dialog
                    .locator('[booking-period]')
                    .getByRole('button', { name: 'New item' })
                    .click();
                await admin.setBookingPeriod(2, {
                    type: 'room',
                    days: 2,
                    hours: 0,
                });

                await admin.saveButton.click();
                await expect(admin.dialog).toBeHidden();

                expect((await storedTenant(page)).booking_period).toEqual({
                    desk: 270,
                    parking: 1470,
                    room: 2880,
                });
                await expect(
                    await admin.tenantBookingPeriods('E2E Tenant'),
                ).toHaveText([
                    'desk: 4 hours 30 minutes',
                    'parking: 1 day 30 minutes',
                    'room: 2 days',
                ]);
            });

            test('AC-ADM-009-4: does not save a zero length', async ({
                page,
            }) => {
                await admin.editTenant('E2E Tenant');

                await admin.setBookingPeriod(2, { minutes: 0 });
                await expect(
                    admin.dialog.getByText(
                        'Enter a unique booking type and a length greater than 0 for each row.',
                    ),
                ).toBeVisible();

                await admin.saveButton.click();
                await expect(admin.dialog).toBeVisible();
                expect((await storedTenant(page)).booking_period).toEqual(
                    TENANT.booking_period,
                );
            });
        });
    });

    test.describe('Manage Device Proxies', () => {
        test.beforeEach(async ({ page }) => {
            await seedMockData(page, 'device_proxies', DEVICE_PROXIES);
            await admin.gotoSection('device-proxies');
        });

        test('a narrow row keeps the proxy name visible and puts actions in details', async ({
            page,
        }) => {
            await page.setViewportSize({ width: 320, height: 640 });
            await expect(
                admin.section.getByText('E2E Lobby Camera'),
            ).toBeInViewport({
                ratio: 1,
            });
            const edit = admin.deviceProxyEditButton('E2E Lobby Camera');
            await expect(edit).toBeHidden();
            await admin.section
                .getByRole('button', { name: 'Show details' })
                .click();
            await edit.click();
            await expect(admin.dialog.getByLabel('Name')).toHaveValue(
                'E2E Lobby Camera',
            );
        });

        test('lists the proxies of the login domain without secret values', async () => {
            await expect(admin.section).toContainText('E2E Lobby Camera');
            await expect(admin.section).toContainText('lobby-camera');
            await expect(admin.section).toContainText('password');
            await expect(admin.section).not.toContainText('e2e-secret-value');
            await expect(
                admin.section.locator('admin-domain-select'),
            ).toContainText('PlaceOS Global');
        });

        test('adds a proxy with header auth and a script', async ({ page }) => {
            await admin.deviceProxyAddButton.click();
            await expect(admin.dialog).toBeVisible();

            await admin.dialog.getByLabel('Name').fill('Rhombus Cameras');
            await expect(admin.dialog.getByLabel('Slug')).toHaveValue(
                'rhombus-cameras',
            );
            await admin.dialog.locator('#proxy-auth').click();
            await page
                .locator('app-option')
                .filter({ hasText: 'Header' })
                .click();
            await admin.dialog
                .getByLabel('Value: header')
                .fill('x-auth-apikey');
            await admin.dialog.getByLabel('Value: value').fill('e2e-key');
            await admin.dialog
                .getByRole('button', { name: 'Start from a template' })
                .click();
            await expect(admin.dialog).toContainText('No problems found');

            await admin.dialog.getByRole('button', { name: 'Save' }).click();

            await expect(admin.dialog).toBeHidden();
            await expect(admin.section).toContainText('Rhombus Cameras');
            await expect(admin.section).toContainText('rhombus-cameras');
        });

        test('checks the script as it is typed', async ({ page }) => {
            await admin.deviceProxyEditButton('E2E Lobby Camera').click();
            await expect(admin.dialog).toBeVisible();
            await admin.dialog
                .getByRole('button', { name: 'Start from a template' })
                .click();
            await expect(admin.dialog).toContainText('No problems found');
            await admin.dialog
                .getByRole('button', { name: 'Remove script' })
                .click();

            await admin.dialog
                .locator('settings-form-field .monaco-editor .view-lines')
                .click();
            await page.keyboard.type('const run = () => require("http");');

            await expect(admin.dialog).toContainText(
                'The script needs a default export',
            );
            await expect(admin.dialog).toContainText('which has no require');
            await admin.dialog.getByRole('button', { name: 'Save' }).click();
            await expect(admin.dialog).toBeVisible();
        });

        test('keeps the stored secrets of an edit until they are replaced', async () => {
            await admin.deviceProxyEditButton('E2E Lobby Camera').click();

            await expect(admin.dialog).toContainText('The stored secrets stay');
            await admin.dialog
                .getByRole('button', { name: 'Replace secrets' })
                .click();
            await expect(
                admin.dialog.getByLabel('Value: username'),
            ).toHaveValue('');
            await expect(
                admin.dialog.getByLabel('Value: password'),
            ).toHaveValue('');
            await admin.dialog.getByRole('button', { name: 'Save' }).click();
            await expect(admin.dialog).toContainText(
                'needs a value for: username, password',
            );
        });
    });

    test.describe('US-ADM-011: Manage API Keys', () => {
        test.beforeEach(async ({ page }) => {
            await seedMockData(page, 'api_keys', API_KEYS);
            await admin.gotoSection('api-keys');
            await admin.selectApiKeyDomain();
        });

        test('AC-ADM-011-1: lists the keys of the domain', async () => {
            await expect(admin.section).toContainText('E2E App Key');
            await expect(admin.section).toContainText('Existing e2e API key');
        });

        test('AC-ADM-011-2: opens the new key form', async () => {
            await expect(admin.apiKeyAddButton).toBeEnabled();
            await admin.apiKeyAddButton.click();

            await expect(admin.dialog).toBeVisible();
            await expect(admin.apiKeyUserSearchInput).toBeVisible();
        });

        test('AC-ADM-011-4: assigns a user with identity details', async () => {
            await admin.apiKeyAddButton.click();
            await admin.searchApiKeyUser('Alex');

            const option = admin.apiKeyUserOption('Alex');
            await expect(option.locator('a-user-avatar')).toBeVisible();
            await expect(option).toContainText(/@place\.tech/i);

            await option.click();

            await expect(admin.apiKeyUserSearchInput).toHaveValue(/Alex/);
            await expect(
                admin.dialog.locator('a-user-avatar').first(),
            ).toBeVisible();
            await expect(
                admin.dialog
                    .locator('main button:has(icon:has-text("close"))')
                    .first(),
            ).toBeVisible();
        });

        test('AC-ADM-011-6: user search is not filtered by permission', async () => {
            await admin.apiKeyAddButton.click();
            await admin.selectApiKeyPermissions('admin');
            await admin.searchApiKeyUser('Chris');

            await expect(
                admin.apiKeyUserOption('Chris Anderson'),
            ).toBeVisible();
        });
    });
});
