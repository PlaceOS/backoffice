import { Service, WritableSignal, signal, untracked } from '@angular/core';
import { domains as domains_v7, type Domain } from '@placeos/ts-client';
import { orThrowPage } from '@placeos/ts-client/compat';
import { asDomain, authority } from '../common/placeos';
import { TableSort } from '../ui/simple-table.component';

@Service()
export class AdminDataService {
    private readonly _domain_list = signal<readonly Domain[]>([]);
    private readonly _selected_domains = new Map<
        string,
        WritableSignal<Domain | null>
    >();
    private readonly _filters = new Map<string, WritableSignal<string>>();
    private readonly _sorts = new Map<string, WritableSignal<TableSort>>();
    private _domain_request: Promise<readonly Domain[]> | null = null;

    public readonly domain_list = this._domain_list.asReadonly();

    public selectedDomain(key: string): WritableSignal<Domain | null> {
        let selected = this._selected_domains.get(key);
        if (!selected) {
            selected = signal<Domain | null>(null);
            this._selected_domains.set(key, selected);
        }
        return selected;
    }

    public filter(key: string): WritableSignal<string> {
        let filter = this._filters.get(key);
        if (!filter) {
            filter = signal('');
            this._filters.set(key, filter);
        }
        return filter;
    }

    /** Table sort of an admin page, kept while the app is open */
    public sort(key: string): WritableSignal<TableSort> {
        let sort = this._sorts.get(key);
        if (!sort) {
            sort = signal<TableSort>(null);
            this._sorts.set(key, sort);
        }
        return sort;
    }

    /**
     * Load the domain list once and share it. Calls during a load share that
     * load. A failed load gives `[]` and does not change the list, so the next
     * call tries again. Safe to call in an effect: it does not make the effect
     * depend on the list, so a failure does not start a new load.
     */
    public async loadDomains(limit = 500): Promise<readonly Domain[]> {
        const loaded = untracked(this._domain_list);
        if (loaded.length) return loaded;
        if (this._domain_request) return this._domain_request;
        this._domain_request = domains_v7
            .query({ limit })
            .then(orThrowPage)
            .then((response) => {
                const domains = (response.data || []).map(asDomain);
                this._domain_list.set(domains);
                return domains;
            })
            .catch((): readonly Domain[] => [])
            .finally(() => {
                this._domain_request = null;
            });
        return this._domain_request;
    }

    public async selectDefaultDomain(
        key: string,
        options: { fallbackFirst?: boolean; limit?: number } = {},
    ): Promise<Domain | null> {
        const selected = this.selectedDomain(key);
        const domains = await this.loadDomains(options.limit);
        const active_selection = selected();
        if (
            active_selection &&
            domains.some((domain) => domain.id === active_selection.id)
        ) {
            return active_selection;
        }
        const current = authority();
        const match = domains.find((domain) => domain.id === current.id);
        const next = match || (options.fallbackFirst ? domains[0] : null);
        selected.set(next || null);
        return selected();
    }

    public setDomain(key: string, domain: Domain | null) {
        this.selectedDomain(key).set(domain);
    }

    public replaceDomain(domain: Domain) {
        this._domain_list.update((list) =>
            list.map((item) => (item.id === domain.id ? domain : item)),
        );
        for (const selected of this._selected_domains.values()) {
            if (selected()?.id === domain.id) selected.set(domain);
        }
    }
}
