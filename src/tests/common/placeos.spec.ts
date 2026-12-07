import {
    Domain,
    Settings,
    Zone,
    type AuthStatus,
    type Credential,
} from '@placeos/ts-client';
import { mockFetch, mockReply } from '@placeos/ts-client/compat';
import { beforeEach, describe, expect, it, onTestFinished, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
    configure: vi.fn(),
    createAuthSession: vi.fn(),
    createRealtime: vi.fn((): unknown => ({ stop: vi.fn() })),
    metadata: { show: vi.fn() },
}));
vi.mock('@placeos/ts-client', async (importOriginal) => ({
    ...(await importOriginal<typeof import('@placeos/ts-client')>()),
    ...mocks,
}));
const console_log = vi.hoisted(() => vi.fn());
vi.mock('@placeos/ts-client/compat', async (importOriginal) => ({
    ...(await importOriginal<typeof import('@placeos/ts-client/compat')>()),
    consoleLog: console_log,
}));

import {
    asDomain,
    authority,
    getLoadingMessage,
    isMock,
    loadMetadataBlocks,
    newItem,
    online,
    organisationParams,
    PlaceSettings,
    realtime,
    setAuthCookie,
    setLoadingMessage,
    setOrganisation,
    settingsLevels,
    setupPlace,
    toBody,
    validCredential,
    withEmptyLists,
    withOrganisation,
} from '../../app/common/placeos';

const SETTINGS: PlaceSettings = {
    protocol: 'https:',
    domain: 'api.example.com',
    port: 8443,
    use_domain: true,
    local_login: false,
    mock: false,
};

const AUTHORITY = { id: 'authority-1', name: 'Example' };

/** A session double. `status` calls the listeners of the session */
function fakeSession(
    result: unknown = { ok: true },
    credential: Credential | null = null,
    renewed: Credential | null = credential,
) {
    const listeners: ((status: AuthStatus) => void)[] = [];
    return {
        client_id: 'client-1',
        client_auth: { kind: 'none' as const },
        start: vi.fn(async () => result),
        stop: vi.fn(),
        subscribe: (listener: (status: AuthStatus) => void) => {
            listeners.push(listener);
            return () => undefined;
        },
        authority: () => AUTHORITY,
        credential: () => credential,
        authorize: vi.fn(async () => ({ ok: true, value: renewed })),
        status: (status: AuthStatus) => listeners.forEach((_) => _(status)),
    };
}

beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
});

describe('loading message', () => {
    it('starts as Loading... and changes with setLoadingMessage', () => {
        expect(getLoadingMessage()()).toBe('Loading...');
        setLoadingMessage('Connecting...');
        expect(getLoadingMessage()()).toBe('Connecting...');
    });
});

describe('setupPlace', () => {
    it('logs in on the domain of the settings and configures the client with the session', async () => {
        const session = fakeSession();
        mocks.createAuthSession.mockReturnValue(session);
        await setupPlace(SETTINGS);
        expect(mocks.createAuthSession).toHaveBeenCalledWith(
            expect.objectContaining({
                base_url: 'https://api.example.com:8443',
                redirect_uri: `${location.origin}/oauth-resp.html`,
                grant: { kind: 'code' },
                use_frame: true,
                handle_login: true,
            }),
        );
        expect(mocks.configure).toHaveBeenCalledWith(
            expect.objectContaining({
                base_url: 'https://api.example.com:8443',
                auth: session.client_auth,
                headers: { 'X-App-Id': 'client-1' },
                missing_fields: 'zero',
            }),
        );
        expect(mocks.createRealtime).toHaveBeenCalledWith(
            expect.objectContaining({ auth: session.client_auth }),
        );
        expect(authority()).toBe(AUTHORITY);
        expect(isMock()).toBe(false);
    });

    it('uses the oauth-resp.html next to the app', async () => {
        // A 6.x backoffice at /backoffice/ must not get the redirect of a 7.x build at /backoffice2/
        const base = document.createElement('base');
        base.href = '/backoffice2/';
        document.head.append(base);
        onTestFinished(() => base.remove());
        mocks.createAuthSession.mockReturnValue(fakeSession());
        await setupPlace(SETTINGS);
        expect(mocks.createAuthSession).toHaveBeenCalledWith(
            expect.objectContaining({
                redirect_uri: `${location.origin}/backoffice2/oauth-resp.html`,
            }),
        );
    });

    it('uses the page origin on a local dev server', async () => {
        mocks.createAuthSession.mockReturnValue(fakeSession());
        await setupPlace({
            ...SETTINGS,
            domain: '',
            use_domain: false,
            local_login: true,
        });
        expect(mocks.createAuthSession).toHaveBeenCalledWith(
            expect.objectContaining({
                base_url: '',
                redirect_uri: `${location.origin}/oauth-resp.html`,
                handle_login: false,
            }),
        );
    });

    it('is online only while the session is signed in', async () => {
        const session = fakeSession();
        mocks.createAuthSession.mockReturnValue(session);
        await setupPlace(SETTINGS);
        session.status({ kind: 'signed_in', credential: 'bearer' });
        expect(online()).toBe(true);
        session.status({ kind: 'signed_out', error: null });
        expect(online()).toBe(false);
    });

    it('fails when the login fails, but not when the page goes to the login page', async () => {
        mocks.createAuthSession.mockReturnValue(
            fakeSession({ ok: false, error: { kind: 'redirecting' } }),
        );
        await expect(setupPlace(SETTINGS)).resolves.toBeUndefined();
        mocks.createAuthSession.mockReturnValue(
            fakeSession({ ok: false, error: { kind: 'login_required' } }),
        );
        await expect(setupPlace(SETTINGS)).rejects.toThrow('login_required');
    });

    it('sets the auth cookie from the credential that authorize() gives', async () => {
        mocks.createAuthSession.mockReturnValue(
            fakeSession(
                undefined,
                { kind: 'bearer', token: 'stale' },
                { kind: 'bearer', token: 'renewed' },
            ),
        );
        await setupPlace(SETTINGS);
        expect(await setAuthCookie('/')).toBe(true);
        expect(document.cookie).toContain('bearer_token=renewed');
        mocks.createAuthSession.mockReturnValue(
            fakeSession(undefined, { kind: 'api_key', key: 'key-1' }),
        );
        await setupPlace(SETTINGS);
        await setAuthCookie('/');
        expect(document.cookie).toContain('api-key=key-1');
    });

    it('logs a failed call with its status, without the text of the server', async () => {
        mocks.createAuthSession.mockReturnValue(fakeSession());
        await setupPlace(SETTINGS);
        Reflect.set(globalThis, 'debug', true);
        onTestFinished(() => {
            Reflect.deleteProperty(globalThis, 'debug');
        });
        const { log } = mocks.configure.mock.calls[0][0];
        log({
            scope: 'http',
            level: 'warn',
            args: [
                'users.show: http 422',
                {
                    name: 'users.show',
                    message: 'refused for person@example.com',
                    error: {
                        kind: 'http',
                        status: 422,
                        message: 'person@example.com taken',
                        body: { email: 'person@example.com' },
                        text: 'no account for person@example.com',
                    },
                },
            ],
        });
        const [entry] = console_log.mock.calls[0];
        expect(entry.args[1]).toEqual({
            name: 'users.show',
            error: { kind: 'http', status: 422 },
        });
        expect(JSON.stringify(entry)).not.toContain('person@example.com');
    });

    it('starts a failed realtime client again on use and when the browser is online', async () => {
        const client = {
            stop: vi.fn(),
            start: vi.fn(),
            status: vi.fn(() => ({ kind: 'failed' })),
        };
        mocks.createRealtime.mockReturnValue(client);
        mocks.createAuthSession.mockReturnValue(fakeSession());
        await setupPlace(SETTINGS);
        realtime();
        expect(client.start).toHaveBeenCalledOnce();
        window.dispatchEvent(new Event('online'));
        expect(client.start).toHaveBeenCalledTimes(2);
        client.status.mockReturnValue({ kind: 'open' });
        realtime();
        expect(client.start).toHaveBeenCalledTimes(2);
    });

    it('uses the mock endpoints in mock mode, without a login', async () => {
        await setupPlace({ ...SETTINGS, mock: true });
        expect(mocks.createAuthSession).not.toHaveBeenCalled();
        expect(mocks.configure).toHaveBeenCalledWith(
            expect.objectContaining({
                auth: { kind: 'none' },
                fetch: mockFetch,
                missing_fields: 'zero',
            }),
        );
        expect(isMock()).toBe(true);
        expect(online()).toBe(true);
        expect(authority()?.id).toBe('mock-authority');
        expect(await validCredential()).toEqual({
            kind: 'bearer',
            token: 'mock-token',
        });
        expect(localStorage.getItem('BACKOFFICE.mock')).toBe('true');
    });
});

describe('organisation selection', () => {
    beforeEach(() => setOrganisation(''));

    it('gives the selection to the client and the realtime client', async () => {
        mocks.createAuthSession.mockReturnValue(fakeSession());
        await setupPlace(SETTINGS);
        const { organisation_id } = mocks.configure.mock.lastCall![0];
        const realtime_config = mocks.createRealtime.mock
            .lastCall as unknown as [{ organisation_id: () => string | null }];
        expect(organisation_id()).toBeNull();
        setOrganisation('org-acme');
        expect(organisation_id()).toBe('org-acme');
        expect(realtime_config[0].organisation_id()).toBe('org-acme');
    });

    it('adds the selection to a fetch URL', () => {
        expect(withOrganisation('/api/engine/v2/uploads/1')).toBe(
            '/api/engine/v2/uploads/1',
        );
        setOrganisation('org a&b');
        expect(withOrganisation('/api/engine/v2/uploads/1')).toBe(
            '/api/engine/v2/uploads/1?organisation_id=org%20a%26b',
        );
        expect(withOrganisation('/file?x=1')).toBe(
            '/file?x=1&organisation_id=org%20a%26b',
        );
        // Before a fragment, or the server does not get it
        expect(withOrganisation('/file.pdf#page=2')).toBe(
            '/file.pdf?organisation_id=org%20a%26b#page=2',
        );
    });

    it('gives the selection as query parameters for the upload service', () => {
        expect(organisationParams()).toEqual({});
        setOrganisation('org-acme');
        expect(organisationParams()).toEqual({ organisation_id: 'org-acme' });
    });
});

describe('asDomain', () => {
    it('gives a read-only domain empty internals, and keeps a full domain', () => {
        const domain = newItem(Domain, { id: 'auth-1', internals: {} });
        expect(asDomain(domain)).toBe(domain);
        const { internals: _, ...read_only } = domain;
        expect(asDomain(read_only)).toEqual({ ...read_only, internals: null });
    });
});

describe('newItem', () => {
    it('gives missing required fields their empty value, and other fields null', () => {
        const zone = newItem(Zone, { id: 'zone-1', name: 'Level 1' });
        expect(zone).toMatchObject({ id: 'zone-1', name: 'Level 1' });
        expect(zone.update_systems).toBe(false);
        expect(zone.tags).toBeNull();
    });

    it('throws for data of the wrong type', () => {
        expect(() => newItem(Zone, { name: 1 })).toThrow('$.name');
    });
});

describe('toBody', () => {
    it('keeps only the fields of the schema', () => {
        const zone = { id: 'zone-1', name: 'Level 1', settings: [] };
        expect(toBody(Zone, zone)).toEqual({ id: 'zone-1', name: 'Level 1' });
    });
});

describe('withEmptyLists', () => {
    it('gives [] for null lists of values, and keeps lists of objects null', () => {
        const zone = newItem(Zone, { id: 'zone-1', images: ['a.png'] });
        const filled = withEmptyLists(Zone, zone);
        expect(filled).toMatchObject({
            id: 'zone-1',
            tags: [],
            triggers: [],
            images: ['a.png'],
        });
        expect(filled.trigger_data).toBeNull();
    });

    it('gives the same item when no list is null', () => {
        const filled = withEmptyLists(Zone, newItem(Zone, {}));
        expect(withEmptyLists(Zone, filled)).toBe(filled);
    });

    it('gives each settings level a list of keys', () => {
        const levels = settingsLevels([
            newItem(Settings, { id: 'set-1', encryption_level: 0 }),
        ]);
        expect(levels.map((level) => level.keys)).toEqual([[], [], [], []]);
    });
});

describe('loadMetadataBlocks', () => {
    beforeEach(() => {
        mocks.metadata.show.mockResolvedValue(
            mockReply({
                b: { name: 'b', details: {} },
                a: { name: 'a', details: {} },
            }),
        );
    });

    it('shares a running load of a parent, sorted by name', async () => {
        const [first, second] = await Promise.all([
            loadMetadataBlocks('sys-1'),
            loadMetadataBlocks('sys-1'),
        ]);
        expect(first.map((block) => block.name)).toEqual(['a', 'b']);
        expect(second).toEqual(first);
        expect(second[0]).not.toBe(first[0]);
        expect(mocks.metadata.show).toHaveBeenCalledTimes(1);
    });

    it('loads the blocks again after a load finishes, so a change is seen', async () => {
        await loadMetadataBlocks('sys-1');
        await loadMetadataBlocks('sys-1');
        expect(mocks.metadata.show).toHaveBeenCalledTimes(2);
    });
});
