import { computed, Service, signal } from '@angular/core';

export type DisplayDensity = 'compact' | 'standard' | 'touch';

// Match --control-height in tokens.css. Virtual viewports need pixels before render.
const CONTROL_HEIGHT = { compact: 32, standard: 40, touch: 48 };

@Service()
export class DisplayDensityService {
    private readonly _density = signal<DisplayDensity>('standard');
    public readonly density = this._density.asReadonly();
    public readonly control_height = computed(
        () => CONTROL_HEIGHT[this.density()],
    );
    public readonly row_height = computed(() => this.control_height() + 16);
    private _key: string;

    /** A user can use a different density on a tablet and on a desktop. */
    public restore(user_id: string) {
        this._key = `BACKOFFICE.density.${user_id}`;
        const saved = localStorage.getItem(this._key);
        this._apply(
            saved === 'compact' || saved === 'touch' ? saved : 'standard',
        );
    }

    public select(value: DisplayDensity) {
        this._apply(value);
        if (this._key) localStorage.setItem(this._key, value);
    }

    private _apply(value: DisplayDensity) {
        document.body.dataset.density = value;
        this._density.set(value);
    }
}
