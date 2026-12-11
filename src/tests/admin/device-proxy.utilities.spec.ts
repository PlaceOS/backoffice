import { describe, expect, it } from 'vitest';
import {
    blankLiterals,
    checkProxyScript,
    proxyPath,
    SCRIPT_TEMPLATE,
    secretRows,
    secretsObject,
    secretsProblems,
    secretsRead,
    slugFromName,
} from '../../app/admin/device-proxies/device-proxy.utilities';
import RHOMBUS_SCRIPT from './fixtures/rhombus-proxy-script.js?raw';

const keys = (code: string, secret_keys: string[] = []) =>
    checkProxyScript(code, secret_keys).map(({ key }) => key);

describe('device-proxy.utilities', () => {
    describe('checkProxyScript', () => {
        it('accepts the Rhombus script, noting the secrets with defaults', () => {
            const issues = checkProxyScript(RHOMBUS_SCRIPT, [
                'downscaleFactor',
                'header',
                'lagSeconds',
                'value',
            ]);
            expect(issues).toEqual([
                {
                    level: 'info',
                    key: 'ADMIN.DEVICE_PROXIES_SCRIPT_SECRETS_UNSET',
                    params: { keys: 'apiBase, authScheme' },
                },
            ]);
        });

        it('accepts the template', () => {
            expect(keys(SCRIPT_TEMPLATE)).toEqual([]);
        });

        it('has nothing to say about an empty script', () => {
            expect(checkProxyScript('  \n')).toEqual([]);
        });

        it('reports a syntax error', () => {
            const issues = checkProxyScript(
                'export default async ({ context }) => {\n  return { ttl: 0 ;\n};',
            );
            expect(issues[0].key).toBe('ADMIN.DEVICE_PROXIES_SCRIPT_SYNTAX');
            expect(issues[0].level).toBe('error');
            expect(issues[0].params.error).toBeTruthy();
        });

        it('needs one default export', () => {
            expect(keys('const run = () => ({ ttl: 0 });')).toEqual([
                'ADMIN.DEVICE_PROXIES_SCRIPT_NO_DEFAULT',
            ]);
            expect(
                keys('export default () => ({});\nexport default () => ({});'),
            ).toContain('ADMIN.DEVICE_PROXIES_SCRIPT_MANY_DEFAULTS');
        });

        it('ignores export default in comments and strings', () => {
            const code =
                '// export default nothing\nconst text = "export default";\n' +
                'export default () => ({ text });';
            expect(keys(code)).toEqual([]);
        });

        it('warns about a named export', () => {
            expect(
                keys(
                    'export const helper = 1;\nexport default () => ({ ttl: helper });',
                ),
            ).toEqual(['ADMIN.DEVICE_PROXIES_SCRIPT_NAMED_EXPORT']);
        });

        it('accepts export lists, with as default for the default export', () => {
            const run = 'const run = async () => ({ ttl: 0 });\n';
            expect(keys(run + 'export { run as default };')).toEqual([]);
            expect(
                keys(run + 'export { run as helper };\nexport default run;'),
            ).toEqual(['ADMIN.DEVICE_PROXIES_SCRIPT_NAMED_EXPORT']);
        });

        it('accepts import.meta', () => {
            expect(
                keys(
                    'export default () => ({ ttl: 0, url: import.meta.url });',
                ),
            ).toEqual([]);
            // A property named import is not import.meta
            expect(
                keys(
                    'export default ({ context }) => ({ ttl: context.import.meta });',
                ),
            ).toEqual([]);
            expect(
                keys('export default () => ({ ttl: 0, ...import.meta });'),
            ).toEqual([]);
        });

        it('compiles the script without running it', () => {
            const code =
                'globalThis.__proxy_script_ran = true;\n' +
                'export default () => ({ ttl: 0 });';
            expect(keys(code)).toEqual([]);
            expect('__proxy_script_ran' in globalThis).toBe(false);
        });

        it('rejects require and imports of Node modules', () => {
            expect(
                keys(
                    "const http = require('http');\nexport default () => ({});",
                ),
            ).toEqual(['ADMIN.DEVICE_PROXIES_SCRIPT_REQUIRE']);
            const issues = checkProxyScript(
                'import crypto from \'node:crypto\';\nimport { a } from "lodash";\n' +
                    "import b from 'https://esm.sh/b';\nexport default () => ({ a, b, crypto });",
            );
            expect(issues).toEqual([
                {
                    level: 'error',
                    key: 'ADMIN.DEVICE_PROXIES_SCRIPT_IMPORT',
                    params: { modules: 'node:crypto, lodash' },
                },
            ]);
        });

        it('allows dynamic imports and imports from URLs', () => {
            const code =
                "import b from 'https://esm.sh/b';\n" +
                "export default async () => { const m = await import('https://esm.sh/m'); return { m, b }; };";
            expect(keys(code)).toEqual([]);
        });

        it('warns when the script returns nothing', () => {
            expect(
                keys('export default async () => { await fetch("/x"); };'),
            ).toEqual(['ADMIN.DEVICE_PROXIES_SCRIPT_NO_RETURN']);
        });

        it('warns about a cached output that depends on the request', () => {
            const per_request =
                'export default ({ context }) => ({ ttl: 60, request: { url: "https://" + context.request.host } });';
            expect(keys(per_request)).toEqual([
                'ADMIN.DEVICE_PROXIES_SCRIPT_TTL_REQUEST',
            ]);
            const destructured =
                'export default ({ context }) => { const { host } = context.request; return { ttl: 5, request: { url: host } }; };';
            expect(keys(destructured)).toEqual([
                'ADMIN.DEVICE_PROXIES_SCRIPT_TTL_REQUEST',
            ]);
            const token_only =
                'export default async ({ context }) => ({ ttl: 3600, secrets: { token: context.secrets.key } });';
            expect(keys(token_only, ['key'])).toEqual([]);
        });
    });

    describe('blankLiterals', () => {
        it('keeps the length and the lines', () => {
            const code =
                'a = "x\\"y"; // c\nb = `t ${ c + "}" } u`;\nd = /re[/]x/g;';
            const blanked = blankLiterals(code);
            expect(blanked).toHaveLength(code.length);
            expect(blanked.split('\n')).toHaveLength(3);
        });

        it('keeps the code in a template literal', () => {
            const blanked = blankLiterals('`a ${ secrets.key } b`');
            expect(blanked).toContain('secrets.key');
            expect(blanked).not.toContain('a ');
        });

        it('tells a division from a regular expression', () => {
            expect(blankLiterals('x = a / b / c;')).toBe('x = a / b / c;');
            expect(blankLiterals('x = /ab/.test(y);')).toBe(
                'x = /  /.test(y);',
            );
        });
    });

    describe('secretsRead', () => {
        it('finds dotted, indexed and destructured secrets', () => {
            const code =
                'const { user, pass: password = "" } = context.secrets;\n' +
                'const a = secrets.token; const b = secrets?.["api-key"];\n' +
                'secrets.hasOwnProperty("x"); other.secrets_list;';
            expect(secretsRead(code)).toEqual([
                'token',
                'api-key',
                'user',
                'pass',
            ]);
        });
    });

    describe('secrets', () => {
        it('starts with the keys of the auth type, then the others', () => {
            expect(secretRows('header', ['lagSeconds', 'value'])).toEqual([
                { key: 'header', value: '' },
                { key: 'value', value: '' },
                { key: 'lagSeconds', value: '' },
            ]);
        });

        it('needs the secrets of the auth type, unless there is a script', () => {
            const rows = [
                { key: 'header', value: 'x-auth-apikey' },
                { key: 'value', value: '' },
            ];
            expect(secretsProblems(rows, 'header', false)).toEqual([
                {
                    key: 'ADMIN.DEVICE_PROXIES_SECRET_REQUIRED',
                    params: { keys: 'value' },
                },
            ]);
            expect(secretsProblems(rows, 'header', true)).toEqual([]);
        });

        it('rejects empty and repeated keys', () => {
            const rows = [
                { key: ' ', value: 'a' },
                { key: 'a', value: '1' },
                { key: 'a ', value: '2' },
            ];
            expect(
                secretsProblems(rows, 'none', false).map(({ key }) => key),
            ).toEqual([
                'ADMIN.DEVICE_PROXIES_SECRET_KEY_EMPTY',
                'ADMIN.DEVICE_PROXIES_SECRET_KEY_REPEATED',
            ]);
        });

        it('sends trimmed keys with their values as text', () => {
            expect(
                secretsObject([
                    { key: ' header ', value: 'x-api-key' },
                    { key: '', value: 'ignored' },
                    { key: 'lagSeconds', value: '0' },
                ]),
            ).toEqual({ header: 'x-api-key', lagSeconds: '0' });
        });
    });

    describe('slugFromName', () => {
        it('makes a valid slug', () => {
            expect(slugFromName('  Rhombus Cameras (EU) ')).toBe(
                'rhombus-cameras-eu',
            );
            expect(slugFromName('Café — Lobby')).toBe('cafe-lobby');
            expect(slugFromName('x'.repeat(70) + ' y')).toHaveLength(64);
        });
    });

    describe('proxyPath', () => {
        it('encodes each part and keeps the slashes of the path', () => {
            expect(
                proxyPath(
                    'image',
                    'rhombus-cam',
                    'https',
                    '10-193-14-7.lan.rhombussystems.com:8000',
                    '/axis-cgi/jpg/image file.cgi',
                    '?downscale=2',
                ),
            ).toBe(
                '/api/engine/v2/proxy/image/rhombus-cam/https/10-193-14-7.lan.rhombussystems.com:8000/axis-cgi/jpg/image%20file.cgi?downscale=2',
            );
            expect(
                proxyPath('device', 'cam', 'https', 'B-kPtXIbRuGhIpVceo8thA'),
            ).toBe(
                '/api/engine/v2/proxy/device/cam/https/B-kPtXIbRuGhIpVceo8thA',
            );
        });

        it('does not encode a pasted escape twice', () => {
            expect(
                proxyPath('device', 'cam', 'https', 'cam.lan', 'a%20b/100%'),
            ).toBe(
                '/api/engine/v2/proxy/device/cam/https/cam.lan/a%20b/100%25',
            );
            expect(
                proxyPath('device', 'cam', 'https', 'cam.lan', 'A%20B%'),
            ).toBe('/api/engine/v2/proxy/device/cam/https/cam.lan/A%20B%25');
        });
    });
});
