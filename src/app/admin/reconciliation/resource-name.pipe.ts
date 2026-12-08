import { Pipe, PipeTransform } from '@angular/core';
import {
    brokers,
    domains,
    edges,
    modules,
    systems,
    triggers,
    zones,
} from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';

/** Name lookups kept, oldest dropped first. Ten pages of findings */
const MAX_NAMES = 1000;
/** Name lookups by type, ID and organisation. Requests in flight are shared */
const NAMES = new Map<string, Promise<string>>();
/** One promise for no name, so that `async` does not subscribe again on each render */
const NO_NAME = Promise.resolve('');

/**
 * Gets the name of a resource. The owner organisation is sent with the
 * request, so the lookup works when another organisation is selected.
 * `null` sends no organisation.
 */
function fetchName(
    id: string,
    type: string,
    organisation_id: string | null,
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
                .then((item) => item.name || '');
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
 * Name of a reconciliation resource, or `''` when it has none or the lookup
 * fails. Use with `async`, and show the ID in place of `''`:
 * `id | resourceName: type : organisation_id | async`
 */
@Pipe({
    name: 'resourceName',
})
export class ResourceNamePipe implements PipeTransform {
    public transform(
        id: string | null,
        type: string | null,
        organisation_id: string | null,
    ): Promise<string> {
        if (!id || !type) return NO_NAME;
        const key = `${type}|${id}|${organisation_id}`;
        let name = NAMES.get(key);
        if (!name) {
            // Drop a failed lookup so that a later render can try again
            name = fetchName(id, type, organisation_id).catch(() => {
                NAMES.delete(key);
                return '';
            });
            if (NAMES.size >= MAX_NAMES) {
                NAMES.delete(NAMES.keys().next().value as string);
            }
            NAMES.set(key, name);
        }
        return name;
    }
}
