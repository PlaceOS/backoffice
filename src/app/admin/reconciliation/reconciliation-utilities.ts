import { organisationName } from '../../common/organisation-access';

/** Backoffice route of a resource that has an owner */
export function resourceRoute(type: string | null, id: string | null) {
    if (!type || !id) return null;
    const section: Record<string, string> = {
        authority: 'domains',
        zone: 'zones',
        sys: 'systems',
        mod: 'modules',
        trigger: 'triggers',
    };
    if (section[type]) return ['/', section[type], id];
    if (type === 'edge') return ['/admin', 'edge', id];
    if (type === 'broker') return ['/admin', 'brokers'];
    return null;
}

/** Translation key of a resource type */
export function resourceTypeKey(type: string | null) {
    return `RECONCILIATION.TYPE_${(type || 'unknown').toUpperCase()}`;
}

/** Name of an organisation, or its ID when it is out of reach */
export function ownerName(id: string | null | undefined) {
    if (!id) return '';
    return organisationName(id) || id;
}
