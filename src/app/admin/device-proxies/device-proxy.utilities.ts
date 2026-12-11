/**
 * A device proxy as the API sends it. The API never sends the secret values,
 * only their keys.
 */
export interface DeviceProxy {
    readonly id?: string | null;
    readonly authority_id: string;
    readonly slug: string;
    readonly name: string;
    readonly description: string;
    readonly auth_type: string;
    readonly secret_keys: readonly string[];
    readonly script?: string | null;
    readonly verify_tls: boolean;
    /** Unix time in seconds */
    readonly created_at: number;
    /** Unix time in seconds */
    readonly updated_at: number;
}

/** How the proxy authenticates the request to the device */
export type DeviceProxyAuthType =
    | 'none'
    | 'basic'
    | 'digest'
    | 'bearer'
    | 'header'
    | 'query_param';

/**
 * The auth types and the secrets each needs, as `AuthType#required_secrets`
 * in PlaceOS/models. A proxy with a script can leave them out, because the
 * script can return them.
 */
export const AUTH_TYPES: readonly {
    readonly id: DeviceProxyAuthType;
    readonly name: string;
    readonly secrets: readonly string[];
}[] = [
    { id: 'none', name: 'ADMIN.DEVICE_PROXIES_AUTH_NONE', secrets: [] },
    {
        id: 'basic',
        name: 'ADMIN.DEVICE_PROXIES_AUTH_BASIC',
        secrets: ['username', 'password'],
    },
    {
        id: 'digest',
        name: 'ADMIN.DEVICE_PROXIES_AUTH_DIGEST',
        secrets: ['username', 'password'],
    },
    {
        id: 'bearer',
        name: 'ADMIN.DEVICE_PROXIES_AUTH_BEARER',
        secrets: ['token'],
    },
    {
        id: 'header',
        name: 'ADMIN.DEVICE_PROXIES_AUTH_HEADER',
        secrets: ['header', 'value'],
    },
    {
        id: 'query_param',
        name: 'ADMIN.DEVICE_PROXIES_AUTH_QUERY_PARAM',
        secrets: ['param', 'value'],
    },
];

/** The secret keys that the auth type needs */
export function requiredSecrets(auth_type: string): readonly string[] {
    return AUTH_TYPES.find(({ id }) => id === auth_type)?.secrets ?? [];
}

/** Secret keys that name something, not a credential, so they can show */
const PLAIN_SECRET_KEYS = new Set(['header', 'param', 'username']);

/** Whether to hide the value of a secret as a password */
export function isHiddenSecret(key: string) {
    return !PLAIN_SECRET_KEYS.has(key.trim());
}

export const SLUG_MAX_LENGTH = 64;
/** As `DeviceProxy::SLUG_PATTERN` in PlaceOS/models */
export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** A slug made from a name, such as `rhombus-cameras` from "Rhombus cameras" */
export function slugFromName(name: string): string {
    return name
        .normalize('NFKD')
        .replace(/[̀-ͯ]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, SLUG_MAX_LENGTH)
        .replace(/-+$/, '');
}

/** One row of the secrets editor */
export interface SecretRow {
    key: string;
    value: string;
}

/** Problems with the secret rows, as translation keys with their values */
export interface SecretsProblem {
    readonly key: string;
    readonly params?: Record<string, string>;
}

/**
 * Problems with the secrets that a save would send. Keys must be unique and
 * not empty. Without a script, the secrets of the auth type need values, as
 * the API checks.
 */
export function secretsProblems(
    rows: readonly SecretRow[],
    auth_type: string,
    has_script: boolean,
): SecretsProblem[] {
    const problems: SecretsProblem[] = [];
    const keys = rows.map(({ key }) => key.trim());
    if (keys.some((key) => !key)) {
        problems.push({ key: 'ADMIN.DEVICE_PROXIES_SECRET_KEY_EMPTY' });
    }
    const repeated = keys.filter(
        (key, index) => key && keys.indexOf(key) !== index,
    );
    if (repeated.length) {
        problems.push({
            key: 'ADMIN.DEVICE_PROXIES_SECRET_KEY_REPEATED',
            params: { keys: [...new Set(repeated)].join(', ') },
        });
    }
    if (!has_script) {
        const missing = requiredSecrets(auth_type).filter(
            (needed) =>
                !rows.some(
                    ({ key, value }) => key.trim() === needed && value !== '',
                ),
        );
        if (missing.length) {
            problems.push({
                key: 'ADMIN.DEVICE_PROXIES_SECRET_REQUIRED',
                params: { keys: missing.join(', ') },
            });
        }
    }
    return problems;
}

/**
 * The `secrets` object of a save. Each value is a string: the API keeps the
 * object as sent, and the auth types need strings.
 */
export function secretsObject(rows: readonly SecretRow[]) {
    const secrets: Record<string, string> = {};
    for (const { key, value } of rows) {
        if (key.trim()) secrets[key.trim()] = value;
    }
    return secrets;
}

/**
 * The secret rows to start an edit with: the keys of the auth type first,
 * then the other keys. Values are empty, as the API does not send them.
 */
export function secretRows(
    auth_type: string,
    keys: readonly string[] = [],
): SecretRow[] {
    const ordered = [...new Set([...requiredSecrets(auth_type), ...keys])];
    return ordered.map((key) => ({ key, value: '' }));
}

/** The segment encoded, with its valid `%HH` escapes kept, so they are not encoded twice */
function encodeSegment(segment: string) {
    return segment
        .split(/(%[0-9a-f]{2})/i)
        .map((part, index) => (index % 2 ? part : encodeURIComponent(part)))
        .join('');
}

/**
 * The path of the device route, or the image route, through a proxy. A path
 * can be pasted encoded (`front%20door.jpg`) or not (`front door.jpg`).
 */
export function proxyPath(
    route: 'device' | 'image',
    slug: string,
    scheme: string,
    host: string,
    path = '',
    query = '',
): string {
    const segments = path
        .split('/')
        .filter((segment, index) => segment || index > 0)
        .map(encodeSegment)
        .join('/');
    const search = query.replace(/^\?/, '');
    return (
        `/api/engine/v2/proxy/${route}/${encodeURIComponent(slug)}/` +
        // A port stays readable, as in the URLs that people copy
        `${encodeURIComponent(scheme)}/${encodeURIComponent(host).replace(/%3A/gi, ':')}` +
        (segments ? `/${segments}` : '') +
        (search ? `?${search}` : '')
    );
}

/**
 * The URL path of a proxy route with placeholders for the device, such as
 * `/api/engine/v2/proxy/image/rhombus-cam/https/<host>/<path>`
 */
export function proxyPathTemplate(route: 'device' | 'image', slug: string) {
    return `/api/engine/v2/proxy/${route}/${encodeURIComponent(slug)}/https/<host>/<path>`;
}

/**
 * A starting script. It shows what the script gets and what it can return.
 * Each part of the output is optional.
 */
export const SCRIPT_TEMPLATE = `// Runs in Chrome (browserless) before a request through this proxy, when
// there is no cached output (see ttl).
// context.secrets: the secrets of this proxy
// context.request: { method, scheme, host, path, query } of the request
export default async ({ context }) => {
    const { secrets, request } = context;

    return {
        // seconds to reuse this output for every request through the proxy,
        // 0 when the output depends on the request
        ttl: 0,
        // added to the secrets, i.e. a token for bearer auth
        secrets: {},
        // replaces parts of the request to the device
        request: {
            // url: 'https://' + request.host + request.path,
            // method: 'GET',
            // headers: {},
        },
    };
};
`;

// Script checks
///////////////////////////////////////////////////////////////////////////////

/** A problem with a script. `key` is a translation key */
export interface ScriptIssue {
    readonly level: 'error' | 'warning' | 'info';
    readonly key: string;
    readonly params?: Record<string, string>;
}

/** Characters after which a `/` starts a regular expression, not a division */
const REGEX_AFTER = new Set([...'(,=:[!&|?{};+-*%<>~^']);
const REGEX_AFTER_WORDS = new Set([
    'return',
    'typeof',
    'case',
    'do',
    'else',
    'in',
    'of',
    'new',
    'delete',
    'void',
    'throw',
    'await',
    'yield',
]);

/**
 * The code with the text of comments, strings and regular expressions
 * replaced by spaces. Lines and offsets stay the same, so a match in the
 * result is at the same place in the code. The `${}` parts of a template
 * literal are code, so they stay.
 */
export function blankLiterals(code: string): string {
    const out = code.split('');
    /** Brace depth of each open `${`, so its `}` returns to the template */
    const templates: number[] = [];
    let depth = 0;
    let index = 0;
    const blank = (from: number, to: number) => {
        for (let i = from; i < to && i < out.length; i++) {
            if (out[i] !== '\n') out[i] = ' ';
        }
    };
    const previousToken = (before: number) => {
        let i = before - 1;
        while (i >= 0 && /\s/.test(out[i])) i--;
        if (i < 0) return '';
        if (!/[\w$]/.test(out[i])) return out[i];
        let start = i;
        while (start > 0 && /[\w$]/.test(out[start - 1])) start--;
        return out.slice(start, i + 1).join('');
    };
    /** Skip the template text from `index`, up to its end or a `${` */
    const templateText = () => {
        const start = index;
        while (index < code.length) {
            const char = code[index];
            if (char === '\\') {
                index += 2;
                continue;
            }
            if (char === '`') {
                blank(start, index);
                index++;
                return;
            }
            if (char === '$' && code[index + 1] === '{') {
                blank(start, index);
                templates.push(depth);
                depth++;
                index += 2;
                return;
            }
            index++;
        }
        blank(start, index);
    };

    while (index < code.length) {
        const char = code[index];
        const next = code[index + 1];
        if (char === '/' && next === '/') {
            const end = code.indexOf('\n', index);
            const stop = end < 0 ? code.length : end;
            blank(index, stop);
            index = stop;
        } else if (char === '/' && next === '*') {
            const end = code.indexOf('*/', index + 2);
            const stop = end < 0 ? code.length : end + 2;
            blank(index, stop);
            index = stop;
        } else if (char === '"' || char === "'") {
            let i = index + 1;
            while (i < code.length && code[i] !== char && code[i] !== '\n') {
                i += code[i] === '\\' ? 2 : 1;
            }
            blank(index + 1, i);
            index = i + 1;
        } else if (char === '`') {
            index++;
            templateText();
        } else if (char === '{') {
            depth++;
            index++;
        } else if (char === '}') {
            depth--;
            index++;
            if (templates.length && templates[templates.length - 1] === depth) {
                templates.pop();
                templateText();
            }
        } else if (char === '/') {
            const token = previousToken(index);
            const regex =
                token === '' ||
                REGEX_AFTER.has(token) ||
                REGEX_AFTER_WORDS.has(token);
            if (!regex) {
                index++;
                continue;
            }
            let i = index + 1;
            let in_class = false;
            while (i < code.length && code[i] !== '\n') {
                if (code[i] === '\\') {
                    i += 2;
                    continue;
                }
                if (code[i] === '[') in_class = true;
                else if (code[i] === ']') in_class = false;
                else if (code[i] === '/' && !in_class) break;
                i++;
            }
            blank(index + 1, i);
            index = i + 1;
        } else {
            index++;
        }
    }
    return out.join('');
}

/** The constructor of async functions. It compiles a body without running it */
const AsyncFunction = Object.getPrototypeOf(async () => undefined)
    .constructor as new (...args: string[]) => unknown;

/**
 * Compiles the script, without running it, and gives the syntax error or
 * `null`. The script is a module, so its imports are left out and its
 * default export becomes the value the body returns. `undefined` when the
 * browser cannot compile code, such as under a content security policy.
 */
function syntaxError(code: string, blanked: string): string | null | undefined {
    const body = code.split('');
    const replace = (from: number, length: number, text = '') => {
        for (let i = 0; i < length; i++) {
            if (body[from + i] !== '\n') body[from + i] = text[i] ?? ' ';
        }
    };
    for (const match of blanked.matchAll(/\bexport\s+default\b/g)) {
        replace(match.index, match[0].length, 'return');
    }
    for (const match of blanked.matchAll(EXPORT_CLAUSE)) {
        replace(match.index, match[0].length);
    }
    for (const match of blanked.matchAll(/\bexport\b(?!\s+default\b)/g)) {
        replace(match.index, match[0].length);
    }
    for (const match of blanked.matchAll(IMPORT_STATEMENT)) {
        replace(match.index, match[0].length);
    }
    // `import.meta` is only valid in a module. `({})` keeps it an expression.
    // Not a property named import (`a.import.meta`), but a spread is
    for (const match of blanked.matchAll(
        /(?<!(?:^|[^.])\.\s*)(?<!\$)\bimport\s*\.\s*meta\b/g,
    )) {
        replace(match.index, match[0].length, '({})');
    }
    try {
        new AsyncFunction(body.join(''));
        return null;
    } catch (error) {
        if (error instanceof SyntaxError) return error.message;
        return undefined;
    }
}

/**
 * A static import, in the code with blank literals: `import x from '...'`,
 * `import { a } from '...'` or `import '...'`. The specifier is blank, so the
 * match ends at the quote that closes it.
 */
const IMPORT_STATEMENT =
    /(?:^|(?<=[;\n]))[ \t]*import\b(?!\s*[(.])[^;'"`]*?(['"])[ ]*\1;?/gm;

/**
 * An export list, in the code with blank literals: `export { a, b as default }`
 * or `export * as x`, with an optional `from '...'`. Group 1 is the list.
 */
const EXPORT_CLAUSE =
    /\bexport\s*(?:\{([^}]*)\}|\*(?:\s*as\s+[\w$]+)?)(?:\s*from\s*(['"])[ ]*\2)?/g;

/** How many default exports the script has, and whether it has other exports */
function scriptExports(blanked: string) {
    let defaults = [...blanked.matchAll(/\bexport\s+default\b/g)].length;
    // `export const`, `export function`, `export class` and the like
    let named = /\bexport\s+(?!default\b)[\w$]/.test(blanked);
    for (const match of blanked.matchAll(EXPORT_CLAUSE)) {
        const items = (match[1] ?? '*').split(',').map((item) => item.trim());
        for (const item of items.filter(Boolean)) {
            if (/(?:^|\bas\s+)default$/.test(item)) defaults++;
            else named = true;
        }
    }
    return { defaults, named };
}

/** Parts of the request that make a script output differ per request */
const REQUEST_FIELDS =
    /\brequest\s*(?:\.\s*|\[\s*['"`])(host|path|query|scheme|method)\b/;
const REQUEST_DESTRUCTURE = /\{([^{}]*)\}\s*=\s*(?:context\s*\.\s*)?request\b/;

/**
 * Checks a device proxy script without running it. Errors stop the script
 * from running. Warnings and notes are likely mistakes.
 *
 * - The script is an ES module with a default export, which browserless runs
 *   with `{ page, context }`.
 * - It runs in Chrome: there is no `require` and no Node modules. Imports
 *   must be URLs.
 * - It returns an object. A `ttl` above 0 caches it for every request through
 *   the proxy, so a script that reads the request should return `ttl: 0`.
 * - It reads secrets that the proxy has, or has a default for them.
 */
export function checkProxyScript(
    code: string,
    secret_keys: readonly string[] = [],
): ScriptIssue[] {
    if (!code.trim()) return [];
    const issues: ScriptIssue[] = [];
    const blanked = blankLiterals(code);

    const syntax = syntaxError(code, blanked);
    if (syntax) {
        issues.push({
            level: 'error',
            key: 'ADMIN.DEVICE_PROXIES_SCRIPT_SYNTAX',
            params: { error: syntax },
        });
    }

    const { defaults, named } = scriptExports(blanked);
    if (defaults === 0) {
        issues.push({
            level: 'error',
            key: 'ADMIN.DEVICE_PROXIES_SCRIPT_NO_DEFAULT',
        });
    } else if (defaults > 1) {
        issues.push({
            level: 'error',
            key: 'ADMIN.DEVICE_PROXIES_SCRIPT_MANY_DEFAULTS',
        });
    }
    if (named) {
        issues.push({
            level: 'warning',
            key: 'ADMIN.DEVICE_PROXIES_SCRIPT_NAMED_EXPORT',
        });
    }

    if (/(?<![.\w$])require\s*\(/.test(blanked)) {
        issues.push({
            level: 'error',
            key: 'ADMIN.DEVICE_PROXIES_SCRIPT_REQUIRE',
        });
    }
    const bare = new Set<string>();
    for (const match of blanked.matchAll(IMPORT_STATEMENT)) {
        // The text before the specifier has no quote, so the first is its own
        const open = match.index + match[0].indexOf(match[1]);
        const specifier = code
            .slice(open + 1, code.indexOf(match[1], open + 1))
            .trim();
        if (!/^(https?:)?\/\//.test(specifier)) bare.add(specifier);
    }
    if (bare.size) {
        issues.push({
            level: 'error',
            key: 'ADMIN.DEVICE_PROXIES_SCRIPT_IMPORT',
            params: { modules: [...bare].join(', ') },
        });
    }

    const returns = /\breturn\b/.test(blanked) || /=>\s*\(\s*\{/.test(blanked);
    if (!returns) {
        issues.push({
            level: 'warning',
            key: 'ADMIN.DEVICE_PROXIES_SCRIPT_NO_RETURN',
        });
    }

    const ttl = [...blanked.matchAll(/\bttl\s*:\s*(\d+(?:\.\d+)?)/g)].some(
        (match) => Number(match[1]) > 0,
    );
    if (
        ttl &&
        (REQUEST_FIELDS.test(blanked) || REQUEST_DESTRUCTURE.test(blanked))
    ) {
        issues.push({
            level: 'warning',
            key: 'ADMIN.DEVICE_PROXIES_SCRIPT_TTL_REQUEST',
        });
    }

    const unset = secretsRead(code, blanked).filter(
        (key) => !secret_keys.includes(key),
    );
    if (unset.length) {
        issues.push({
            level: 'info',
            key: 'ADMIN.DEVICE_PROXIES_SCRIPT_SECRETS_UNSET',
            params: { keys: unset.join(', ') },
        });
    }
    return issues;
}

/** Object methods, not secrets, that a script may call on `secrets` */
const OBJECT_METHODS = new Set([
    'hasOwnProperty',
    'toString',
    'valueOf',
    'propertyIsEnumerable',
]);

/**
 * The secret keys that the script reads: `secrets.key`, `secrets['key']` and
 * `const { key } = secrets`, each key once.
 */
export function secretsRead(code: string, blanked = blankLiterals(code)) {
    const keys: string[] = [];
    const add = (key: string) => {
        if (key && !OBJECT_METHODS.has(key) && !keys.includes(key)) {
            keys.push(key);
        }
    };
    for (const match of blanked.matchAll(
        /(?<![\w$])secrets\s*(?:\?\.|\.)\s*([A-Za-z_$][\w$]*)/g,
    )) {
        add(match[1]);
    }
    for (const match of blanked.matchAll(
        /(?<![\w$])secrets\s*(?:\?\.)?\[\s*(['"])/g,
    )) {
        const start = match.index + match[0].length;
        const end = code.indexOf(match[1], start);
        if (end > start) add(code.slice(start, end));
    }
    for (const match of blanked.matchAll(
        /\{([^{}]*)\}\s*=\s*(?:context\s*\.\s*)?secrets\b/g,
    )) {
        for (const part of match[1].split(',')) {
            const name = part.trim().split(/\s*[:=]\s*/)[0];
            if (/^[A-Za-z_$][\w$]*$/.test(name)) add(name);
        }
    }
    return keys;
}
