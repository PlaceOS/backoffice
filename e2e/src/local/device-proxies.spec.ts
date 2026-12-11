import { APIRequestContext } from '@playwright/test';
import {
    ENGINE_API,
    createResource,
    getJson,
    uniqueName,
} from '../../support/api';
import { Cleanup, expect, test } from '../../support/fixtures';
import { AdminPage } from '../pages';
import { choose, confirm, waitForModal } from './support/admin';

/**
 * Device proxies on the local backend. See `docs/device-proxies.md`.
 *
 * The stack's nginx is the upstream: the proxy reaches it as `nginx` on the
 * stack network, with a self-signed certificate. The stack has no browser
 * service, so these tests do not run proxy scripts.
 */

interface DeviceProxy {
    id: string;
    authority_id: string;
    slug: string;
    name: string;
    description: string;
    auth_type: string;
    secret_keys: string[];
    verify_tls: boolean;
}

/** A slug from a unique name, as the form makes it */
function slugOf(name: string): string {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

/** Make a proxy with basic auth that does not check TLS */
async function createProxy(
    api: APIRequestContext,
    cleanup: Cleanup,
): Promise<DeviceProxy> {
    const { authority_id } = await getJson<{ authority_id: string }>(
        api,
        `${ENGINE_API}/users/current`,
    );
    const name = uniqueName('E2E Proxy');
    const proxy = await createResource<DeviceProxy>(
        api,
        `${ENGINE_API}/device_proxies`,
        {
            authority_id,
            name,
            slug: slugOf(name),
            auth_type: 'basic',
            secrets: { username: 'e2e', password: 'e2e-secret' },
            verify_tls: false,
        },
    );
    cleanup.add(`${ENGINE_API}/device_proxies/${proxy.id}`);
    return proxy;
}

async function getProxy(
    api: APIRequestContext,
    id: string,
): Promise<DeviceProxy> {
    return getJson<DeviceProxy>(api, `${ENGINE_API}/device_proxies/${id}`);
}

test.describe('Device proxies on the local backend', () => {
    let admin: AdminPage;

    test.beforeEach(async ({ page }) => {
        admin = new AdminPage(page);
        await admin.gotoSection('device-proxies');
    });

    test('a proxy made in the form is saved for the login domain', async ({
        page,
        api,
        cleanup,
    }) => {
        const name = uniqueName('E2E Proxy');
        await admin.deviceProxyAddButton.click();
        await waitForModal(admin.dialog);
        await admin.dialog.getByLabel('Name').fill(name);
        await expect(admin.dialog.getByLabel('Slug')).toHaveValue(slugOf(name));
        await choose(page, admin.dialog.locator('#proxy-auth'), 'Basic');
        await admin.dialog.getByLabel('Value: username').fill('e2e');
        await admin.dialog.getByLabel('Value: password').fill('e2e-secret');
        await admin.dialog.getByRole('switch').setChecked(false);
        await admin.saveButton.click();
        await expect(admin.dialog).toBeHidden();

        const { authority_id } = await getJson<{ authority_id: string }>(
            api,
            `${ENGINE_API}/users/current`,
        );
        const saved = (
            await getJson<DeviceProxy[]>(api, `${ENGINE_API}/device_proxies`)
        ).filter((_) => _.name === name);
        for (const proxy of saved) {
            cleanup.add(`${ENGINE_API}/device_proxies/${proxy.id}`);
        }
        expect(saved).toEqual([
            expect.objectContaining({
                authority_id,
                slug: slugOf(name),
                auth_type: 'basic',
                secret_keys: ['password', 'username'],
                verify_tls: false,
            }),
        ]);
        await expect(admin.section).toContainText(name);
    });

    test('an edit that keeps the secrets does not change them', async ({
        api,
        cleanup,
    }) => {
        const proxy = await createProxy(api, cleanup);
        await reopenSection(admin);

        await admin.deviceProxyEditButton(proxy.name).click();
        await waitForModal(admin.dialog);
        await expect(admin.dialog).toContainText('The stored secrets stay');
        await admin.dialog.getByLabel('Description').fill('Edited by e2e');
        await admin.saveButton.click();
        await expect(admin.dialog).toBeHidden();

        const saved = await getProxy(api, proxy.id);
        expect(saved.description).toBe('Edited by e2e');
        expect(saved.secret_keys).toEqual(['password', 'username']);
    });

    test('replaced secrets are saved in place of the stored ones', async ({
        page,
        api,
        cleanup,
    }) => {
        const proxy = await createProxy(api, cleanup);
        await reopenSection(admin);

        await admin.deviceProxyEditButton(proxy.name).click();
        await waitForModal(admin.dialog);
        await choose(page, admin.dialog.locator('#proxy-auth'), 'Bearer token');
        await admin.dialog
            .getByRole('button', { name: 'Replace secrets' })
            .click();
        for (const key of ['username', 'password']) {
            await admin.dialog
                .getByRole('button', { name: `Remove secret: ${key}` })
                .click();
        }
        await admin.dialog.getByLabel('Value: token').fill('e2e-token');
        await admin.saveButton.click();
        await expect(admin.dialog).toBeHidden();

        const saved = await getProxy(api, proxy.id);
        expect(saved.auth_type).toBe('bearer');
        expect(saved.secret_keys).toEqual(['token']);
    });

    test('a test request shows the response of the device', async ({
        api,
        cleanup,
    }) => {
        const proxy = await createProxy(api, cleanup);
        await reopenSection(admin);

        await admin.page
            .getByRole('button', { name: `Test request: ${proxy.name}` })
            .click();
        await waitForModal(admin.dialog);
        await admin.dialog.getByLabel('Host').fill('nginx');
        await admin.dialog.getByLabel('Path').fill('login');
        await admin.dialog.getByRole('button', { name: 'Send' }).click();

        const result = admin.dialog.getByTestId('proxy-test-result');
        await expect(result).toContainText('200');
        await expect(result).toContainText('text/html');
        await expect(result).toContainText('<title>Login</title>');
    });

    test('a test request shows a redirect without following it', async ({
        page,
        api,
        cleanup,
    }) => {
        const proxy = await createProxy(api, cleanup);
        await reopenSection(admin);

        await page
            .getByRole('button', { name: `Test request: ${proxy.name}` })
            .click();
        await waitForModal(admin.dialog);
        await choose(page, admin.dialog.locator('#test-scheme'), 'http');
        await admin.dialog.getByLabel('Host').fill('nginx');
        await admin.dialog.getByLabel('Path').fill('login');
        await admin.dialog.getByRole('button', { name: 'Send' }).click();

        const result = admin.dialog.getByTestId('proxy-test-result');
        await expect(result).toContainText('3xx');
        await expect(result).toContainText('answered with a redirect');
    });

    test('a removed proxy is deleted', async ({ page, api, cleanup }) => {
        const proxy = await createProxy(api, cleanup);
        await reopenSection(admin);

        await page
            .getByRole('button', {
                name: `Remove device proxy: ${proxy.name}`,
            })
            .click();
        await confirm(page);

        const res = await api.get(`${ENGINE_API}/device_proxies/${proxy.id}`);
        expect(res.status()).toBe(404);
    });
});

/** Open the section again, so it lists a proxy that the API made */
async function reopenSection(admin: AdminPage): Promise<void> {
    await admin.page.reload();
    await admin.gotoSection('device-proxies');
}
