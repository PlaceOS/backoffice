import { Pipe, PipeTransform } from '@angular/core';
import {
    brokers,
    domains,
    edges,
    modules,
    type ReconciliationFinding,
    systems,
    triggers,
    zones,
} from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';

type NamedResource = Pick<
    ReconciliationFinding,
    'resource_type' | 'resource_id' | 'organisation_id'
>;

/** Name lookups kept, oldest dropped first. Ten pages of findings */
const MAX_NAMES = 1000;
/** Name lookups by type, ID and organisation. Requests in flight are shared */
const NAMES = new Map<string, Promise<string>>();

/**
 * Gets the name of a resource. The owner organisation is sent with the
 * request, so the lookup works when another organisation is selected.
 * `null` sends no organisation.
 */
function fetchName({
    resource_type,
    resource_id: id,
    organisation_id,
}: NamedResource): Promise<string> {
    const scope = { organisation_id };
    switch (resource_type) {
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
 * fails. Use with `async`, and show the ID in place of `''`
 */
@Pipe({
    name: 'resourceName',
})
export class ResourceNamePipe implements PipeTransform {
    public transform(item: NamedResource): Promise<string> {
        const key = `${item.resource_type}|${item.resource_id}|${item.organisation_id}`;
        let name = NAMES.get(key);
        if (!name) {
            // Drop a failed lookup so that a later render can try again
            name = fetchName(item).catch(() => {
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
