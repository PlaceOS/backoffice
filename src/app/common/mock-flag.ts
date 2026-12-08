/**
 * Value of the `mock` query parameter, before or after the `#` of a hash
 * route, e.g. `/?mock=true#/systems` or `/#/systems?mock=true`.
 * Null when the URL does not set it
 */
export function urlMockFlag(
    url: Pick<Location, 'search' | 'hash'> = location,
): boolean | null {
    const hash_query = url.hash.split('?')[1] ?? '';
    for (const query of [url.search, hash_query]) {
        const value = new URLSearchParams(query).get('mock');
        if (value !== null) return value === 'true';
    }
    return null;
}

/** Whether to use the mock backend. The URL wins over the saved choice */
export function mockEnabled() {
    return urlMockFlag() ?? localStorage.getItem('BACKOFFICE.mock') === 'true';
}
