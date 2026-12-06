import { Organisation, User } from '@placeos/ts-client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
    app_location,
    canReconcile,
    canSelectAll,
    hasOrganisationPicker,
    isClusterOnlySectionHidden,
    loadOrganisationAccess,
    organisationName,
    organisations,
    resetOrganisationAccess,
    selected_organisation,
    selected_organisation_id,
    selectionRequired,
    switchOrganisation,
    switchTarget,
    tenancyAvailable,
    tenancyEnforced,
} from '../../app/common/organisation-access';
import { newItem } from '../../app/common/placeos';
import { setCurrentUser } from '../../app/common/user-state';

const api = vi.hoisted(() => ({
    /** Gives the reach, or the HTTP status of a failure */
    currentReach: vi.fn(),
    queryOrganisations: vi.fn(),
    setOrganisation: vi.fn(),
}));
// The doubles give plain values. `mockReply` and `mockPage` make the results
vi.mock('@placeos/ts-client', async (importOriginal) => {
    const actual = await importOriginal<typeof import('@placeos/ts-client')>();
    const { mockPage, mockReply } = await import('@placeos/ts-client/compat');
    return {
        ...actual,
        organisations: {
            ...actual.organisations,
            current: async () => {
                const value = await api.currentReach();
                return typeof value === 'number'
                    ? {
                          ok: false,
                          error: {
                              kind: 'http',
                              status: value,
                              message: null,
                              body: null,
                              text: null,
                          },
                      }
                    : mockReply(value);
            },
            query: async (input: unknown) =>
                mockPage(await api.queryOrganisations(input)),
        },
    };
});
vi.mock('../../app/common/placeos', async (importOriginal) => ({
    ...(await importOriginal<typeof import('../../app/common/placeos')>()),
    setOrganisation: api.setOrganisation,
}));

const org = (id: string, name: string) => newItem(Organisation, { id, name });
const HOME = org('org-home', 'Home');
const ACME = org('org-acme', 'Acme');
const GLOBEX = org('org-globex', 'Globex');
const USER = { id: 'user-1', authority_id: 'auth-1' };
const STORAGE_KEY = 'BACKOFFICE.organisation.auth-1.user-1';

function reach(details: Record<string, unknown> = {}) {
    return {
        reach: 'cluster',
        enforcing: false,
        organisation: HOME,
        partner: null,
        organisations: null,
        selection_required: false,
        selected_organisation_id: HOME.id,
        ...details,
    };
}

function page(data: Organisation[]) {
    return Promise.resolve({ data, total: data.length });
}

beforeEach(() => {
    vi.resetAllMocks();
    localStorage.clear();
    resetOrganisationAccess();
    setCurrentUser(newItem(User, { sys_admin: true }));
    api.queryOrganisations.mockImplementation(() => page([GLOBEX, HOME, ACME]));
});

describe('organisation access', () => {
    it('stays hidden on an API without organisation routes', async () => {
        api.currentReach.mockResolvedValue(404);
        await loadOrganisationAccess(USER);
        expect(tenancyAvailable()).toBe(false);
        expect(hasOrganisationPicker()).toBe(false);
        expect(canReconcile()).toBe(false);
        expect(api.setOrganisation).toHaveBeenLastCalledWith('');
    });

    it('keeps the last answer when the request fails for another reason', async () => {
        api.currentReach.mockResolvedValue(reach());
        await loadOrganisationAccess(USER);
        api.currentReach.mockResolvedValue(502);
        await loadOrganisationAccess(USER);
        expect(tenancyAvailable()).toBe(true);
    });

    it('lists every organisation for cluster reach, sorted by name', async () => {
        api.currentReach.mockResolvedValue(reach());
        await loadOrganisationAccess(USER);
        expect(organisations().map(({ name }) => name)).toEqual([
            'Acme',
            'Globex',
            'Home',
        ]);
        expect(organisationName(ACME.id)).toBe('Acme');
        expect(hasOrganisationPicker()).toBe(true);
    });

    it('uses the organisations in reach for partner staff', async () => {
        api.currentReach.mockResolvedValue(
            reach({ reach: 'partner', organisations: [HOME, ACME] }),
        );
        await loadOrganisationAccess(USER);
        expect(api.queryOrganisations).not.toHaveBeenCalled();
        expect(organisations()).toHaveLength(2);
        expect(canReconcile()).toBe(false);
    });

    it('hides the switcher with a single organisation', async () => {
        api.currentReach.mockResolvedValue(
            reach({ reach: 'organisation', organisations: [HOME] }),
        );
        await loadOrganisationAccess(USER);
        expect(tenancyAvailable()).toBe(true);
        expect(hasOrganisationPicker()).toBe(false);
    });

    it('defaults to all organisations without enforcement', async () => {
        api.currentReach.mockResolvedValue(reach());
        await loadOrganisationAccess(USER);
        expect(canSelectAll()).toBe(true);
        expect(selected_organisation()).toBeNull();
        expect(api.setOrganisation).toHaveBeenLastCalledWith('');
    });

    it('defaults to the home organisation with enforcement', async () => {
        api.currentReach.mockResolvedValue(reach({ enforcing: true }));
        await loadOrganisationAccess(USER);
        expect(tenancyEnforced()).toBe(true);
        expect(canSelectAll()).toBe(false);
        expect(selected_organisation()?.id).toBe(HOME.id);
    });

    it('restores a saved organisation and sends it with every request', async () => {
        localStorage.setItem(STORAGE_KEY, ACME.id);
        api.currentReach.mockResolvedValue(reach({ enforcing: true }));
        await loadOrganisationAccess(USER);
        expect(selected_organisation_id()).toBe(ACME.id);
        expect(api.setOrganisation).toHaveBeenLastCalledWith(ACME.id);
    });

    it('ignores a saved organisation that is out of reach', async () => {
        localStorage.setItem(STORAGE_KEY, 'org-gone');
        api.currentReach.mockResolvedValue(reach());
        await loadOrganisationAccess(USER);
        expect(selected_organisation_id()).toBe('');
        expect(api.setOrganisation).toHaveBeenLastCalledWith('');
    });

    it('asks for a selection when the domain has no organisation', async () => {
        api.currentReach.mockResolvedValue(
            reach({
                enforcing: true,
                organisation: null,
                selection_required: true,
            }),
        );
        await loadOrganisationAccess(USER);
        expect(selectionRequired()).toBe(true);
        localStorage.setItem(STORAGE_KEY, ACME.id);
        await loadOrganisationAccess(USER);
        expect(selectionRequired()).toBe(false);
    });

    it('lets cluster administrators reconcile, even without enforcement', async () => {
        api.currentReach.mockResolvedValue(reach());
        await loadOrganisationAccess(USER);
        expect(canReconcile()).toBe(true);
        setCurrentUser(newItem(User, { support: true }));
        expect(canReconcile()).toBe(false);
    });

    it('hides cluster sections only for other reach under enforcement', async () => {
        api.currentReach.mockResolvedValue(reach({ enforcing: true }));
        await loadOrganisationAccess(USER);
        expect(isClusterOnlySectionHidden('brokers')).toBe(false);
        api.currentReach.mockResolvedValue(
            reach({
                enforcing: true,
                reach: 'organisation',
                organisations: [HOME],
            }),
        );
        await loadOrganisationAccess(USER);
        expect(isClusterOnlySectionHidden('brokers')).toBe(true);
        expect(isClusterOnlySectionHidden('clusters')).toBe(true);
        expect(isClusterOnlySectionHidden('about')).toBe(false);
        api.currentReach.mockResolvedValue(
            reach({ reach: 'organisation', organisations: [HOME] }),
        );
        await loadOrganisationAccess(USER);
        expect(isClusterOnlySectionHidden('brokers')).toBe(false);
    });
});

describe('switching organisation', () => {
    beforeEach(async () => {
        api.currentReach.mockResolvedValue(reach());
        await loadOrganisationAccess(USER);
        vi.spyOn(app_location, 'hash').mockReturnValue('#/systems/sys-1/about');
        vi.spyOn(app_location, 'reload').mockImplementation(() => undefined);
    });

    it('saves the organisation and reloads the list of the section', () => {
        expect(switchOrganisation(ACME.id)).toBe(true);
        expect(localStorage.getItem(STORAGE_KEY)).toBe(ACME.id);
        expect(app_location.reload).toHaveBeenCalledWith('#/systems/-');
    });

    it('does nothing for the current or an unknown organisation', () => {
        expect(switchOrganisation('')).toBe(false);
        expect(switchOrganisation('org-gone')).toBe(false);
        expect(app_location.reload).not.toHaveBeenCalled();
    });

    it('opens the same place for admin pages and the root', () => {
        expect(switchTarget('#/admin/reconciliation')).toBe(
            '#/admin/reconciliation',
        );
        expect(switchTarget('#/zones/zone-1?tab=a')).toBe('#/zones/-');
        expect(switchTarget('')).toBe('#/');
    });
});
