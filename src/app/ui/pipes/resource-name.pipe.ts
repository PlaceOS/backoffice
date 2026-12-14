import { Pipe, PipeTransform } from '@angular/core';
import {
    brokers,
    domains,
    edges,
    modules,
    repositories,
    systems,
    triggers,
    users,
    zones,
} from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';

/** Name requests that run at the same time. A long list queues the rest */
const MAX_REQUESTS = 6;
/** Name requests in flight, by type, ID and organisation. None are kept, so a rename shows */
const NAMES = new Map<string, Promise<string>>();
/** One promise for no name, so that `async` does not subscribe again on each render */
const NO_NAME = Promise.resolve('');
/** Requests that run now */
let active = 0;
/**
 * Requests that wait for a free slot. The newest runs first, so the rows on
 * screen do not wait behind rows the user has left
 */
const waiting: (() => void)[] = [];

/** Runs `request` when fewer than `MAX_REQUESTS` run */
async function limit<T>(request: () => Promise<T>): Promise<T> {
    // A request that ends gives its slot to the next one, so `active` stays the same
    if (active >= MAX_REQUESTS) await new Promise<void>((r) => waiting.push(r));
    else active++;
    try {
        return await request();
    } finally {
        const next = waiting.pop();
        if (next) next();
        else active--;
    }
}

/**
 * Gets the name of a resource. The owner organisation is sent with the
 * request, so the lookup works when another organisation is selected.
 * `null` sends no organisation. `undefined` sends the selected organisation.
 */
function fetchName(
    id: string,
    type: string,
    organisation_id: string | null | undefined,
): Promise<string> {
    const scope = { organisation_id };
    switch (type) {
        case 'authority':
            return domains
                .show({ id, ...scope })
                .then(orThrow)
                .then((item) => item.name || '');
        case 'zone':
            return zones
                .show({ id, ...scope })
                .then(orThrow)
                .then((item) => item.display_name || item.name || '');
        case 'sys':
            return systems
                .show({ sys_id: id, ...scope })
                .then(orThrow)
                .then((item) => item.name || '');
        case 'mod':
            return modules
                .show({ id, ...scope })
                .then(orThrow)
                .then((item) => item.custom_name || item.name || '');
        case 'trigger':
            return triggers
                .show({ id, ...scope })
                .then(orThrow)
                .then((item) => item.name || '');
        case 'edge':
            return edges
                .show({ id, ...scope })
                .then(orThrow)
                .then((item) => item.name || '');
        case 'repository':
            return repositories
                .show({ id, ...scope })
                .then(orThrow)
                .then((item) => item.name || '');
        case 'user':
            return users
                .show({ id, ...scope })
                .then(orThrow)
                .then((item) => item.name || '');
        case 'broker':
            return brokers
                .show({ id, ...scope })
                .then(orThrow)
                .then((item) => item.name || '');
        default:
            return Promise.resolve('');
    }
}

/**
 * Name of a resource, or `''` when it has none or the lookup fails. Use with
 * `async`, and show the ID in place of `''`:
 * `id | resourceName: type : organisation_id | async`.
 * Types are the reconciliation resource types (`authority`, `zone`, `sys`,
 * `mod`, `trigger`, `edge`, `broker`), `repository` and `user`. Leave out
 * the organisation to use the selected one
 */
@Pipe({
    name: 'resourceName',
})
export class ResourceNamePipe implements PipeTransform {
    public transform(
        id: string | null,
        type: string | null,
        organisation_id?: string | null,
    ): Promise<string> {
        if (!id || !type) return NO_NAME;
        const key = `${type}|${id}|${organisation_id}`;
        let name = NAMES.get(key);
        if (!name) {
            name = limit(() => fetchName(id, type, organisation_id))
                .catch(() => '')
                .finally(() => NAMES.delete(key));
            NAMES.set(key, name);
        }
        return name;
    }
}
