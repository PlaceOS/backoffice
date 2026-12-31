import { Dialog } from '@angular/cdk/dialog';
import { inject, Service, signal } from '@angular/core';
import type { Zone } from '@placeos/ts-client';
import { reportLoadError } from './load-error';
import { i18n } from './locale.service';
import type { HashMap } from './types';

/** Only the active record has a draft. Never put settings in browser storage. */
class ItemDraft {
    public readonly form = signal<HashMap>({});
    public readonly dirty = signal<HashMap<boolean>>({});
    public readonly saving = signal([false, false, false, false]);
    public readonly pending_zones = signal<Zone[]>([]);
    public readonly zone_order = signal<string[]>([]);
    public moved: Record<string, boolean> = {};

    public confirmation?: Promise<boolean>;

    public hasChanges() {
        return !!(
            Object.values(this.dirty()).some(Boolean) ||
            this.pending_zones().length ||
            this.zone_order().length
        );
    }
}

@Service()
export class ItemDrafts {
    private readonly _dialog = inject(Dialog);
    private _key = '';
    private readonly _current = signal(new ItemDraft());

    public get current() {
        return this._current();
    }

    /** Replace the draft only after navigation succeeds. A late save keeps its old draft. */
    public select(section: string, id: string) {
        const key = JSON.stringify([section, id]);
        if (this._key === key) return;
        this._key = key;
        this._current.set(new ItemDraft());
    }

    public async confirmDiscard() {
        if (!this.current.hasChanges()) return true;
        const draft = this.current;
        return (draft.confirmation ??= this._confirmDiscard()
            .catch(reportLoadError(false))
            .finally(() => delete draft.confirmation));
    }

    private async _confirmDiscard() {
        const { openConfirmModal } = await import(
            '../overlays/confirm-modal.component'
        );
        const result = await openConfirmModal(
            {
                title: i18n('COMMON.DISCARD_CHANGES'),
                content: i18n('COMMON.DISCARD_CHANGES_MSG'),
                icon: { type: 'icon', content: 'edit_off' },
                confirm_text: i18n('COMMON.DISCARD'),
                destructive: true,
            },
            this._dialog,
        );
        if (result.reason !== 'done') return false;
        result.close();
        return true;
    }
}

/** The parent :id route stays active for tab changes. */
export const confirmItemChange = () => inject(ItemDrafts).confirmDiscard();
