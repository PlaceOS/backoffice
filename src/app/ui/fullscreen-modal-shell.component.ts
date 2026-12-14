import { Dialog, DialogRef } from '@angular/cdk/dialog';
import {
    Component,
    DestroyRef,
    ElementRef,
    inject,
    input,
    model,
    output,
    signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter, merge } from 'rxjs';
import { i18n } from '../common/locale.service';
import { openConfirmModal } from '../overlays/confirm-modal.component';
import { SpinnerComponent } from './controls/spinner.component';
import { DialogTitleDirective } from './dialog-title.directive';
import { IconComponent } from './icon.component';
import { TranslatePipe } from './translate.pipe';

/** Events in the form that may change a value */
const EDIT_EVENTS = ['input', 'change', 'click', 'keydown'];
/** Keys that move around the form without changing it */
const NAVIGATION_KEYS = new Set([
    'Tab',
    'Escape',
    'Shift',
    'Control',
    'Alt',
    'Meta',
]);

@Component({
    selector: 'fullscreen-modal-shell,[fs-modal-shell]',
    host: { class: 'block h-dvh w-screen overflow-hidden' },
    template: `
        <div
            class="bg-base-200 relative flex h-dvh w-screen flex-col items-center overflow-hidden"
            [style.height.px]="viewport()?.height"
            [style.width.px]="viewport()?.width"
            [style.top.px]="viewport()?.offsetTop"
            [style.left.px]="viewport()?.offsetLeft"
        >
            <div
                class="border-base-300 bg-base-100 absolute top-0 mx-auto h-full w-160 max-w-full border-x"
            ></div>
            <header
                class="border-base-300 bg-base-100 z-10 mx-auto flex w-160 max-w-full shrink-0 items-center justify-between border-x border-b"
            >
                <h2 appDialogTitle class="text-xl font-medium">
                    {{ heading() }}
                </h2>
                @if (!loading()) {
                    <button
                        icon
                        ripple
                        [attr.aria-label]="'COMMON.CLOSE' | translate"
                        (click)="close()"
                    >
                        <icon>close</icon>
                    </button>
                }
            </header>
            <main
                class="z-0 mx-auto min-h-0 w-156 max-w-full flex-1 overflow-auto p-2"
            >
                <ng-content />
            </main>
            @if (!loading() && !hide_confirm()) {
                <footer
                    class="border-base-300 bg-base-100 z-10 mx-auto flex w-160 max-w-full shrink-0 items-center justify-end gap-3 border-x border-t"
                >
                    @if (validation()) {
                        <p
                            role="alert"
                            tabindex="0"
                            class="min-w-0 flex-1 overflow-auto text-sm wrap-anywhere text-(--error-text)"
                        >
                            {{ validation() }}
                        </p>
                    }
                    <button
                        btn
                        ripple
                        class="shrink-0"
                        [disabled]="disable_confirm()"
                        [attr.aria-keyshortcuts]="
                            confirm_text() ? null : 'Alt+Shift+S'
                        "
                        (click)="save.emit()"
                    >
                        <div class="flex items-center space-x-2">
                            <div>
                                {{
                                    confirm_text() ||
                                        ('COMMON.SAVE' | translate)
                                }}
                            </div>
                            <div class="flex-1"></div>
                            @if (!confirm_text()) {
                                <div
                                    class="keycap"
                                    aria-hidden="true"
                                >
                                    Alt ⇧ S
                                </div>
                            }
                        </div>
                    </button>
                </footer>
            }
            @if (loading()) {
                <div
                    class="bg-base-100/80 absolute inset-0 z-20 flex flex-col items-center justify-center space-y-2 p-12"
                >
                    <app-spinner [diameter]="32" />
                    <p class="text-center">{{ loading() }}</p>
                </div>
            }
        </div>
    `,
    styles: [
        `
            :host > div {
                container-type: size;
            }
            header,
            footer {
                padding: 1rem 1.5rem;
            }
            footer p {
                max-height: 20cqh;
            }
            @container (width >= 40rem) {
                footer button {
                    min-width: 8rem;
                    padding-right: 0.5rem;
                }
            }
            @container (width < 40rem) {
                footer {
                    padding: 0.75rem;
                }
                footer .keycap {
                    display: none;
                }
            }
            @container (height < 24rem) {
                header,
                footer {
                    padding: 0.25rem 0.5rem;
                }
                header h2 {
                    overflow: hidden;
                    white-space: nowrap;
                    text-overflow: ellipsis;
                }
                footer p {
                    max-height: min(3rem, 32cqh);
                }
            }
        `,
    ],
    imports: [
        SpinnerComponent,
        DialogTitleDirective,
        TranslatePipe,
        IconComponent,
    ],
})
export class FullscreenModalShellComponent {
    private _dialog_ref = inject(DialogRef, { optional: true });
    private _dialog = inject(Dialog);
    private _confirming = false;

    /** Set once the user edits a field, so closing asks before it drops them */
    public touched = false;

    /**
     * Whether a form event may have changed a value. Selects, chips and +/-
     * counters change values without input events, so clicks on buttons or
     * selects and non-navigation keys count as edits too.
     */
    private _isEdit(event: Event) {
        const target = event.target as Element | null;
        if (!target?.closest?.('main') || target.closest('[select-search]'))
            return false;
        if (event instanceof KeyboardEvent) {
            return !NAVIGATION_KEYS.has(event.key);
        }
        if (event.type === 'click') {
            return !!target.closest('button, [role="combobox"]');
        }
        return true;
    }

    public readonly validation = model('');
    protected readonly viewport = signal<Pick<
        VisualViewport,
        'height' | 'width' | 'offsetTop' | 'offsetLeft'
    > | null>(null);
    /** Text shown over the form while it saves. Closing is blocked meanwhile */
    public readonly loading = input('');
    public readonly heading = input('Fullscreen Modal');
    public readonly confirm_text = input('');
    public readonly hide_confirm = input(false);
    /** Disable the save button, e.g. until required choices are made */
    public readonly disable_confirm = input(false);
    public readonly save = output();

    constructor() {
        // Capture phase, so handlers that stop an event still count as edits
        const host: HTMLElement = inject(ElementRef).nativeElement;
        const mark = (event: Event) => {
            if (!this._isEdit(event)) return;
            this.touched = true;
            if (event.type === 'input' || event.type === 'change')
                this.validation.set('');
        };
        for (const type of EDIT_EVENTS) {
            host.addEventListener(type, mark, true);
        }
        // A phone keyboard can cover the bottom of a 100dvh dialog.
        const viewport = window.visualViewport;
        const resize = () => {
            if (!viewport) return;
            const { height, width, offsetTop, offsetLeft } = viewport;
            this.viewport.set({ height, width, offsetTop, offsetLeft });
        };
        resize();
        viewport?.addEventListener('resize', resize);
        viewport?.addEventListener('scroll', resize);
        inject(DestroyRef).onDestroy(() => {
            viewport?.removeEventListener('resize', resize);
            viewport?.removeEventListener('scroll', resize);
            for (const type of EDIT_EVENTS) {
                host.removeEventListener(type, mark, true);
            }
        });
        const ref = this._dialog_ref;
        if (!ref) return;
        // The shell owns closing so Escape and backdrop clicks can be guarded
        ref.disableClose = true;
        merge(
            ref.backdropClick,
            ref.keydownEvents.pipe(filter((e) => e.key === 'Escape')),
        )
            .pipe(takeUntilDestroyed())
            .subscribe(() => this.close());
    }

    /**
     * Close the modal, asking first if there are unsaved changes. A modal
     * without a save button has nothing to save, so it does not ask.
     */
    public async close() {
        if (!this._dialog_ref || this.loading() || this._confirming) return;
        if (this.touched && !this.hide_confirm()) {
            this._confirming = true;
            const details = await openConfirmModal(
                {
                    title: i18n('COMMON.DISCARD_CHANGES'),
                    content: i18n('COMMON.DISCARD_CHANGES_MSG'),
                    icon: { type: 'icon', content: 'edit_off' },
                    confirm_text: i18n('COMMON.DISCARD'),
                },
                this._dialog,
            );
            this._confirming = false;
            if (details.reason !== 'done') return;
            details.close();
        }
        this._dialog_ref.close();
    }
}
