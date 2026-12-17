import { registerMockEndpoint } from '@placeos/ts-client/compat';
import { HashMap } from '../../common/types';
import {
    API,
    createMockStore,
    endpointToStorageKey,
    generateBasicHandlers,
    generateID,
    mockResponse,
    nameFilter,
    notFound,
    now,
} from '../common.mock';
import { AUTHORITY_ID } from './domains.mock';

/** Matches `q` against the name and `authority_id` against the item */
const AUTHORITY_FILTER = (item: Record<string, unknown>, q: HashMap) =>
    nameFilter(item, q) &&
    (!q.authority_id || item.authority_id === q.authority_id);

// ============ API KEYS ============

registerMockEndpoint({
    path: `${API}/scopes`,
    method: 'GET',
    callback: () => [
        'public',
        'read',
        'write',
        'systems',
        'zones',
        'users',
        'admin',
    ],
});

generateBasicHandlers(`${API}/api_keys`, [], {
    filter: AUTHORITY_FILTER,
    id_prefix: 'api_key-',
    prepare: (item) => ({ x_api_key: `sk_${generateID(32)}`, ...item }),
});

// ============ DEVICE PROXIES ============

/** A stored device proxy. The API never sends `secrets`, only their keys */
interface MockDeviceProxy {
    id: string;
    authority_id: string;
    slug: string;
    name: string;
    description: string;
    auth_type: string;
    secrets: Record<string, unknown>;
    script: string | null;
    verify_tls: boolean;
    created_at: number;
    updated_at: number;
}

const DEVICE_PROXIES = createMockStore<MockDeviceProxy[]>(
    endpointToStorageKey(`${API}/device_proxies`),
    [
        {
            id: '0192f1c4-7a6b-7c4d-9f3e-1a2b3c4d5e6f',
            authority_id: AUTHORITY_ID,
            slug: 'lobby-camera',
            name: 'Lobby camera',
            description: 'Axis camera in the lobby',
            auth_type: 'digest',
            secrets: { username: 'root', password: 'mock' },
            script: null,
            verify_tls: false,
            created_at: 1765400000,
            updated_at: 1765400000,
        },
    ],
);

function deviceProxyJson({ secrets, ...proxy }: MockDeviceProxy) {
    return { ...proxy, secret_keys: Object.keys(secrets).sort() };
}

function findDeviceProxy(id: string) {
    return (
        DEVICE_PROXIES().find((item) => item.id === id) ??
        notFound('device proxy')
    );
}

/** The fields of a save, as the API applies them */
function applyDeviceProxy(
    proxy: MockDeviceProxy,
    body: Record<string, unknown>,
): MockDeviceProxy {
    const next = { ...proxy, updated_at: now() };
    for (const key of ['slug', 'name', 'description', 'auth_type'] as const) {
        if (typeof body[key] === 'string') next[key] = body[key] as string;
    }
    if (typeof body.verify_tls === 'boolean') next.verify_tls = body.verify_tls;
    if (typeof body.script === 'string') next.script = body.script || null;
    if (body.secrets && typeof body.secrets === 'object') {
        next.secrets = body.secrets as Record<string, unknown>;
    }
    next.slug = next.slug.trim().toLowerCase();
    const taken = DEVICE_PROXIES().some(
        (item) =>
            item.id !== next.id &&
            item.authority_id === next.authority_id &&
            item.slug === next.slug,
    );
    if (!next.name || !next.slug || taken) {
        throw { status: 422, message: 'slug must be unique and name present' };
    }
    return next;
}

registerMockEndpoint({
    path: `${API}/device_proxies`,
    method: 'GET',
    callback: (event) => {
        const authority_id = event.query_params.authority_id || AUTHORITY_ID;
        return DEVICE_PROXIES()
            .filter((item) => item.authority_id === authority_id)
            .sort((a, b) => a.slug.localeCompare(b.slug))
            .map(deviceProxyJson);
    },
});

registerMockEndpoint({
    path: `${API}/device_proxies/:id`,
    method: 'GET',
    callback: (event) =>
        deviceProxyJson(findDeviceProxy(event.route_params.id)),
});

registerMockEndpoint({
    path: `${API}/device_proxies`,
    method: 'POST',
    callback: (event) => {
        const created = applyDeviceProxy(
            {
                id: crypto.randomUUID(),
                authority_id: event.query_params.authority_id || AUTHORITY_ID,
                slug: '',
                name: '',
                description: '',
                auth_type: 'none',
                secrets: {},
                script: null,
                verify_tls: true,
                created_at: now(),
                updated_at: now(),
            },
            (event.body || {}) as Record<string, unknown>,
        );
        DEVICE_PROXIES.set([...DEVICE_PROXIES(), created]);
        return deviceProxyJson(created);
    },
});

for (const method of ['PATCH', 'PUT'] as const) {
    registerMockEndpoint({
        path: `${API}/device_proxies/:id`,
        method,
        callback: (event) => {
            const updated = applyDeviceProxy(
                findDeviceProxy(event.route_params.id),
                (event.body || {}) as Record<string, unknown>,
            );
            DEVICE_PROXIES.set(
                DEVICE_PROXIES().map((item) =>
                    item.id === updated.id ? updated : item,
                ),
            );
            return deviceProxyJson(updated);
        },
    });
}

registerMockEndpoint({
    path: `${API}/device_proxies/:id`,
    method: 'DELETE',
    callback: (event) => {
        const proxy = findDeviceProxy(event.route_params.id);
        DEVICE_PROXIES.set(
            DEVICE_PROXIES().filter((item) => item.id !== proxy.id),
        );
        return '';
    },
});

// ============ BROKERS ============

generateBasicHandlers(`${API}/brokers`, [], {
    filter: AUTHORITY_FILTER,
    id_prefix: 'broker-',
});

// ============ EDGES ============

/** Modules in `../data/modules` run on this edge */
const EDGE_DATA = [
    {
        id: 'edge-KiBexw2DWK',
        name: 'Master Node',
        description: 'Edge in the server room',
        created_at: 1551149982,
        updated_at: 1551149982,
    },
];

generateBasicHandlers(`${API}/edges`, EDGE_DATA, {
    filter: nameFilter,
    id_prefix: 'edge-',
});

registerMockEndpoint({
    path: `${API}/edges/:id/token`,
    method: 'GET',
    callback: () => ({ token: `edge_token_${generateID(32)}` }),
});

// ============ APPLICATIONS (OAuth/OIDC) ============

generateBasicHandlers(`${API}/oauth_apps`, [], {
    filter: AUTHORITY_FILTER,
    id_prefix: 'app-',
    prepare: (item) => ({
        uid: generateID(32),
        secret: generateID(64),
        ...item,
    }),
});

// ============ UPLOADS ============

generateBasicHandlers(`${API}/uploads`, [], {
    filter: AUTHORITY_FILTER,
    id_prefix: 'upload-',
    prepare: (item) => ({ file_path: `/uploads/${generateID()}.bin`, ...item }),
});

// ============ STORAGE PROVIDERS ============

generateBasicHandlers(`${API}/storages`, [], {
    filter: AUTHORITY_FILTER,
    id_prefix: 'storage-',
});

// ============ SIGNAGE ============

generateBasicHandlers(`${API}/signage/plugins`, [], {
    filter: AUTHORITY_FILTER,
    id_prefix: 'plugin-',
});

const PLAYLIST_DATA = ['Lobby', 'Cafe Specials', 'Safety Notices'].map(
    (name) => ({
        id: `playlist-${name.toLowerCase().replace(/\W+/g, '-')}`,
        name,
        description: '',
        authority_id: AUTHORITY_ID,
        default_animation: 'cut',
        orientation: 'landscape',
        play_count: 0,
        play_through_count: 0,
        created_at: 1709283600,
        updated_at: 1709283600,
    }),
);

generateBasicHandlers(`${API}/signage/playlists`, PLAYLIST_DATA, {
    filter: AUTHORITY_FILTER,
    id_prefix: 'playlist-',
});

/** Prove the credentials work. The mock always succeeds */
registerMockEndpoint({
    path: `${API}/signage/ai/providers/:id/test`,
    method: 'POST',
    callback: () => ({ ok: true, latency_ms: 420, model: 'mock-image-1' }),
});

generateBasicHandlers(`${API}/signage/ai/providers`, [], {
    filter: AUTHORITY_FILTER,
    id_prefix: 'ai-provider-',
});

registerMockEndpoint({
    path: `${API}/signage/ai/usage`,
    method: 'GET',
    callback: () => [],
});

// ============ BUILD JOBS ============

/** The REST API passes these to the build service */
const BUILD_API = `${API}/build`;

/** Build jobs of the build service. Cancelled jobs stay in the list */
const build_jobs = createMockStore('build_jobs', [
    {
        id: `job-${generateID()}`,
        state: 'running',
        message: 'Compiling',
        driver: 'drivers/place/meet.cr',
        repo: 'https://github.com/PlaceOS/drivers',
        branch: 'master',
        commit: 'HEAD',
        timestamp: new Date().toISOString(),
    },
    {
        id: `job-${generateID()}`,
        state: 'done',
        message: 'Compiled',
        driver: 'drivers/place/bookings.cr',
        repo: 'https://github.com/PlaceOS/drivers',
        branch: 'master',
        commit: 'HEAD',
        timestamp: new Date(Date.now() - 3_600_000).toISOString(),
    },
    {
        id: `job-${generateID()}`,
        state: 'error',
        message: [
            'Error: undefined constant Lighting::Interface',
            '',
            'In drivers/place/lutron.cr:12:13',
            '',
            ' 12 | include Lighting::Interface',
            '                ^------------------',
        ].join('\n'),
        driver: 'drivers/place/lutron.cr',
        repo: 'https://github.com/PlaceOS/drivers',
        branch: 'feature/lighting',
        commit: '4f2a9c1e8b7d6a5f4e3d2c1b0a9f8e7d6c5b4a39',
        timestamp: new Date(Date.now() - 600_000).toISOString(),
    },
]);

registerMockEndpoint({
    path: `${BUILD_API}/monitor`,
    method: 'GET',
    callback: (event) =>
        mockResponse(
            'build_jobs',
            build_jobs().filter(
                (job) =>
                    !event.query_params.state ||
                    job.state === event.query_params.state,
            ),
        ),
});

registerMockEndpoint({
    path: `${BUILD_API}/cancel/:id`,
    method: 'DELETE',
    callback: (event) => {
        const job = build_jobs().find(({ id }) => id === event.route_params.id);
        if (!job) return notFound('Build job');
        build_jobs.set(
            build_jobs().map((item) =>
                item === job
                    ? { ...item, state: 'cancelled', message: 'Cancelled' }
                    : item,
            ),
        );
        return { status: 'cancelled', message: 'Cancelled' };
    },
});
