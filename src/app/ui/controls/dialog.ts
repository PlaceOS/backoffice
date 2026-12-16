import { DialogRef } from '@angular/cdk/dialog';
import { DestroyRef, Directive, inject, input } from '@angular/core';

/**
 * Close the dialog that the element is in on click.
 * The value of `appDialogClose` is the result of the dialog.
 * A bare attribute closes it with an empty string.
 */
@Directive({
    selector: '[appDialogClose]',
    host: {
        '[attr.type]': 'type()',
        '(click)': 'close()',
    },
})
export class DialogCloseDirective<R = unknown> {
    private readonly _ref = inject<DialogRef<R>>(DialogRef, {
        optional: true,
    });

    /** Result of the dialog */
    public readonly result = input<R>(undefined, {
        alias: 'appDialogClose',
    });
    public readonly type = input<'button' | 'submit' | 'reset'>('button');

    public close() {
        this._ref?.close(this.result());
    }
}

/** Keep CDK's positioning area inside the visible screen during zoom and keyboard resize. */
export function fitDialogToViewport() {
    const host = inject(DialogRef, { optional: true })?.overlayRef?.hostElement;
    const viewport = window.visualViewport;
    if (!host || !viewport) return;
    const resize = () => {
        host.style.top = `${viewport.offsetTop}px`;
        host.style.left = `${viewport.offsetLeft}px`;
        host.style.width = `${viewport.width}px`;
        host.style.setProperty('--dialog-height', `${viewport.height}px`);
        host.style.height = 'var(--dialog-height)';
        host.classList.toggle('short-dialog', viewport.height < 384);
    };
    resize();
    viewport.addEventListener('resize', resize);
    viewport.addEventListener('scroll', resize);
    inject(DestroyRef).onDestroy(() => {
        viewport.removeEventListener('resize', resize);
        viewport.removeEventListener('scroll', resize);
    });
}
