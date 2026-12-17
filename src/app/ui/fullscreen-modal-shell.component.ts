import { Dialog, DialogRef } from '@angular/cdk/dialog';
import {
    afterNextRender,
    Component,
    DestroyRef,
    effect,
    ElementRef,
    inject,
    Injector,
    input,
    model,
    output,
    viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter, merge } from 'rxjs';
import { refocusIfLost } from '../common/focus';
import { i18n } from '../common/locale.service';
import { openConfirmModal } from '../overlays/confirm-modal.component';
import { fitDialogToViewport } from './controls/dialog';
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
    host: { class: 'relative block h-full w-full overflow-hidden' },
    template: `
        <div class="bg-surface flex h-full w-full flex-col overflow-auto">
            <header
                class="border-divider flex shrink-0 items-center justify-between gap-3 border-b"
            >
                <h2 appDialogTitle>
                    {{ heading() }}
                </h2>
                <button
                    icon
                    ripple
                    [inert]="!!loading()"
                    [attr.aria-label]="'COMMON.CLOSE' | translate"
                    (click)="close()"
                >
                    <icon>close</icon>
                </button>
            </header>
            <main class="min-h-0 p-4 sm:p-6" [inert]="!!loading()">
                <ng-content />
            </main>
            @if (!hide_confirm()) {
                <footer
                    [inert]="!!loading()"
                    class="border-divider flex shrink-0 flex-wrap items-center justify-end gap-3 border-t"
                >
                    @if (validation()) {
                        <p
                            role="alert"
                            tabindex="0"
                            class="min-w-0 overflow-auto text-sm wrap-anywhere text-(--error-text)"
                        >
                            {{ validation() }}
                        </p>
                    }
                    <button btn ripple class="inverse" (click)="close()">
                        {{ 'COMMON.CANCEL' | translate }}
                    </button>
                    <button
                        btn
                        ripple
                        class="shrink-0"
                        #confirm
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
                                <div class="keycap" aria-hidden="true">
                                    Alt ⇧ S
                                </div>
                            }
                        </div>
                    </button>
                </footer>
            }
        </div>
        <!-- Keep progress centered in the drawer when the form scrolls to Save. -->
        @if (loading()) {
            <div
                #progress
                role="status"
                tabindex="0"
                (keydown.tab)="$event.preventDefault()"
                (keydown.shift.tab)="$event.preventDefault()"
                class="bg-base-100/80 absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 p-2"
            >
                <app-spinner [diameter]="32" />
                <p class="max-w-full overflow-auto text-center wrap-anywhere">
                    {{ loading() }}
                </p>
            </div>
        }
    `,
    styles: [
        `
            :host {
                container: editor / size;
            }
            header,
            footer {
                padding: 1rem 1.5rem;
            }
            main {
                flex: 1;
                overflow: auto;
            }
            footer p {
                flex: 1;
                max-height: 20cqh;
            }
            @container (width >= 40rem) {
                footer button:not(.inverse) {
                    min-width: 8rem;
                    padding-right: 0.5rem;
                }
            }
            @container (width < 40rem) {
                header,
                footer {
                    padding: 0.75rem;
                }
                footer .keycap {
                    display: none;
                }
            }
            @container (width < 30rem) {
                footer p {
                    flex-basis: 100%;
                }
            }
            /* Scroll the whole form if the actions leave no space for fields. */
            @container (height < 15rem) {
                main {
                    flex: none;
                    overflow: visible;
                }
            }
            @container (height < 24rem) {
                header,
                footer {
                    padding: 0.25rem 0.5rem;
                }
                footer {
                    row-gap: 4px;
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
    private readonly _progress = viewChild<ElementRef<HTMLElement>>('progress');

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
    /** Text shown over the form while it saves. Closing is blocked meanwhile */
    public readonly loading = input('');
    public readonly heading = input('Fullscreen Modal');
    public readonly confirm_text = input('');
    public readonly hide_confirm = input(false);
    /** Disable the save button, e.g. until required choices are made */
    public readonly disable_confirm = input(false);
    public readonly save = output();
    private readonly _confirm =
        viewChild<ElementRef<HTMLButtonElement>>('confirm');

    constructor() {
        const host: HTMLElement = inject(ElementRef).nativeElement;
        const injector = inject(Injector);
        let previous: HTMLElement | null = null;
        effect(() => {
            if (this.loading()) {
                if (previous) return;
                const active = document.activeElement;
                // WebKit can leave focus outside the button on a pointer click.
                previous =
                    active instanceof HTMLElement && host.contains(active)
                        ? active
                        : (this._confirm()?.nativeElement ?? null);
                afterNextRender(() => this._progress()?.nativeElement.focus(), {
                    injector,
                });
            } else if (previous) {
                const target = previous;
                previous = null;
                refocusIfLost(injector, () => target);
            }
        });
        // Capture phase, so handlers that stop an event still count as edits
        const mark = (event: Event) => {
            if (!this._isEdit(event)) return;
            this.touched = true;
            if (event.type === 'input' || event.type === 'change')
                this.validation.set('');
        };
        for (const type of EDIT_EVENTS) {
            host.addEventListener(type, mark, true);
        }
        fitDialogToViewport();
        inject(DestroyRef).onDestroy(() => {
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
                    destructive: true,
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
