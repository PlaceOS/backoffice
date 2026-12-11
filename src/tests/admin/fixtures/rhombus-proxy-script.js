// Device proxy script for Rhombus cameras.
//
// The requested host names the camera: its cameraUuid (22 base64url
// characters) or its LAN address. The script resolves the camera, asks
// Rhombus for a frame URL, and hands that back as the request to proxy. The
// proxy then adds the x-auth-apikey header (auth_type "header") and fetches it.
export default async ({ context }) => {
    const { secrets, request } = context;
    const apiBase = String(
        secrets.apiBase || 'https://api2.rhombussystems.com',
    ).replace(/\/+$/, '');
    const scheme = secrets.authScheme || 'api-token';
    const headers = {
        'x-auth-scheme': scheme,
        'x-auth-apikey': secrets.value,
        'Content-Type': 'application/json',
    };

    const post = async (path, body) => {
        const response = await fetch(apiBase + path, {
            method: 'POST',
            headers,
            body: JSON.stringify(body),
        });
        if (!response.ok)
            throw new Error(`rhombus ${path} returned HTTP ${response.status}`);
        return response.json();
    };

    // integer setting, from the query or the secrets, within lo..hi
    const int = (value, fallback, lo, hi, name) => {
        if (value === undefined || value === null || value === '')
            return fallback;
        const number = Number(value);
        if (!Number.isInteger(number) || number < lo || number > hi) {
            throw new Error(
                `${name} must be an integer ${lo}..${hi}, got ${value}`,
            );
        }
        return number;
    };

    // A LAN address can be written 10.193.14.7, 10-193-14-7.lan.rhombus.com or
    // 10-193-14-7.lan.rhombussystems.com:8000: fold them to compare. Matching
    // on the leading IPv4 keeps 10.193.14.7 from matching 10.193.14.70.
    const fold = (host) =>
        host.trim().toLowerCase().split(':')[0].replace(/[-.]+/g, '.');
    const leadingIp = (host) =>
        (fold(host).match(/^\d{1,3}(?:\.\d{1,3}){3}/) || [null])[0];
    const sameHost = (a, b) => {
        const ipA = leadingIp(a);
        const ipB = leadingIp(b);
        return ipA && ipB ? ipA === ipB : fold(a) === fold(b);
    };

    let cameraUuid = request.host;
    if (!/^[A-Za-z0-9_-]{22}$/.test(cameraUuid)) {
        const list = await post('/api/camera/getMinimalCameraStateList', {});
        if (list.error)
            throw new Error(
                `rhombus camera list failed: ${list.errorMsg || list.errorCode}`,
            );
        const camera = (list.cameraStates || []).find((state) =>
            (state.lanAddresses || []).some((address) =>
                sameHost(address, request.host),
            ),
        );
        if (!camera)
            throw new Error(`no rhombus camera at host ${request.host}`);
        cameraUuid = camera.uuid;
    }

    const lagSeconds = int(secrets.lagSeconds, 0, 0, 86400, 'lagSeconds');
    const downscaleFactor = int(
        request.query.downscale,
        int(secrets.downscaleFactor, 1, 1, 4, 'downscaleFactor'),
        1,
        4,
        'downscale',
    );

    const frame = await post('/api/video/getExactFrameUri', {
        cameraUuid,
        timestampMs: Date.now() - lagSeconds * 1000,
        downscaleFactor,
    });
    // Rhombus answers HTTP 200 for every outcome, status says what happened
    if (frame.status !== 'AVAILABLE' || !frame.frameUri) {
        throw new Error(
            `no rhombus frame for ${cameraUuid}: ${frame.status} ${frame.errorMsg || ''}`.trim(),
        );
    }

    return {
        // the frame URL is only good for this request: never cache it
        ttl: 0,
        request: {
            url: frame.frameUri,
            method: 'GET',
            headers: { 'x-auth-scheme': scheme },
        },
    };
};
