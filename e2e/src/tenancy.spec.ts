import { Page } from '@playwright/test';
import { buildAppUrl } from './config/test-env';
import { expect, test } from './fixtures/test-fixtures';
import { AdminPage } from './pages';

/**
 * Organisation switching and ownership reconciliation, on the mock backend.
 * The mock lists three organisations and gives the user cluster reach.
 */

/** Set a mock backend flag before the app loads */
async function setMockFlag(page: Page, name: string, value = true) {
    await page.addInitScript(
        ([key, flag]) => localStorage.setItem(key, flag),
        [`BACKOFFICE.mock.${name}`, `${value}`],
    );
}

function switcher(page: Page) {
    return page.getByTestId('organisation-switcher');
}

test.describe('Organisation switcher', () => {
    test('switches organisation and reloads the list', async ({ page }) => {
        await page.goto(buildAppUrl('/#/systems'));
        await expect(switcher(page)).toContainText('All organisations');

        await switcher(page).click();
        const dialog = page.getByRole('dialog');
        await expect(dialog).toContainText('not kept separate');
        await dialog.getByRole('button', { name: 'Acme Corporation' }).click();

        await expect(page).toHaveURL(/#\/systems\/-$/);
        await expect(switcher(page)).toContainText('Acme Corporation');
    });

    test('offers no "all" choice when organisations are separate', async ({
        page,
    }) => {
        await setMockFlag(page, 'tenancy_enforced');
        await page.goto(buildAppUrl('/#/systems'));
        await expect(switcher(page)).toContainText('PlaceOS');
        await switcher(page).click();
        const dialog = page.getByRole('dialog');
        await expect(
            dialog.getByRole('button', { name: 'All organisations' }),
        ).toHaveCount(0);
        await expect(dialog).toContainText('kept separate');
    });

    test('is hidden on an API without organisations', async ({ page }) => {
        await setMockFlag(page, 'tenancy_absent');
        const admin = new AdminPage(page);
        await admin.gotoSection('about');
        await expect(admin.section).toContainText(
            'Backoffice & PlaceOS Details',
        );
        await expect(switcher(page)).toHaveCount(0);
        await expect(admin.sectionLink('reconciliation')).toHaveCount(0);
        await expect(page.getByTestId('tenancy-status')).toHaveCount(0);
    });
});

test.describe('Ownership reconciliation', () => {
    test('shows whether separation is enforced on the About page', async ({
        page,
    }) => {
        const admin = new AdminPage(page);
        await admin.gotoSection('about');
        await expect(page.getByTestId('tenancy-enforcement')).toContainText(
            'Not enforced',
        );
    });

    test('claims unowned resources and shows the receipt', async ({ page }) => {
        const admin = new AdminPage(page);
        await admin.gotoSection('about');
        await admin.sectionLink('reconciliation').click();
        await expect(page).toHaveURL(/#\/admin\/reconciliation$/);

        const findings = page.getByTestId('findings');
        await expect(findings.locator('tr')).toHaveCount(3);
        await findings
            .getByRole('checkbox', { name: 'zone-unowned-1' })
            .check();
        await findings.getByRole('checkbox', { name: 'sys-unowned-1' }).check();

        await page.locator('app-select[name="finding-target"]').click();
        await page.getByRole('option', { name: 'Acme Corporation' }).click();
        await page.getByTestId('plan-selected').click();
        await expect(page.getByTestId('plan').locator('li')).toHaveCount(2);

        await page.getByTestId('preview').click();
        const preview = page.getByTestId('preview-result');
        await expect(preview).toContainText('Ownership changes (2)');
        // A change group shows its rows when it opens
        await preview.locator('summary', { hasText: 'Zone' }).click();
        await expect(preview).toContainText(
            'New organisation: Acme Corporation',
        );

        await page.getByTestId('apply').click();
        await page
            .getByRole('dialog')
            .getByRole('button', { name: 'Apply' })
            .click();

        await expect(page).toHaveURL(/#\/admin\/reconciliation\/[^/]+$/);
        await expect(page.getByTestId('receipt')).toBeVisible();
        const changes = page.getByTestId('changes');
        await changes.locator('summary', { hasText: 'Zone' }).click();
        await expect(changes).toContainText('zone-unowned-1');
        await expect(changes).toContainText(
            'New organisation: Acme Corporation',
        );

        await page
            .getByRole('link', { name: 'Back to reconciliation' })
            .click();
        await expect(page.getByTestId('findings').locator('tr')).toHaveCount(1);
    });
});
