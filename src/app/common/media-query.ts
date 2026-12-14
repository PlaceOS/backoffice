import { DestroyRef, inject, signal } from '@angular/core';

/** Signal of whether a CSS media query matches. Call in an injection context. */
export function mediaQuery(query: string) {
    // jsdom has no matchMedia
    const media = window.matchMedia?.(query);
    const matches = signal(!!media?.matches);
    const update = () => matches.set(!!media?.matches);
    media?.addEventListener('change', update);
    inject(DestroyRef).onDestroy(() =>
        media?.removeEventListener('change', update),
    );
    return matches.asReadonly();
}
