import { LiveAnnouncer } from '@angular/cdk/a11y';
import { Overlay } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';
import {
    Component,
    DestroyRef,
    effect,
    inject,
    TemplateRef,
    untracked,
    viewChild,
    ViewContainerRef,
} from '@angular/core';
import {
    dismissToast,
    pauseToast,
    resumeToast,
    Toast,
    toasts,
} from '../../common/notifications';
import { ApplicationIcon } from '../../common/types';
import { IconComponent } from '../icon.component';
import { TranslatePipe } from '../translate.pipe';

/** Icon for each toast type. Other types use the info icon */
const TOAST_ICONS: Readonly<Record<string, ApplicationIcon>> = {
    success: { content: 'done' },
    info: { content: 'info' },
    error: { content: 'error' },
    warn: { content: 'warning' },
    warning: { content: 'warning' },
    pending: { content: 'pending' },
};

/**
 * Shows the toasts made with `notify()` and its variants.
 * Put it once in the root component.
 *
 * The toasts are in a CDK overlay pane, so they show above open dialogs and
 * are not hidden from assistive tech while a modal is open. Screen readers
 * get each message from the live announcer; errors interrupt at once.
 */
@Component({
    selector: 'app-toast-outlet',
    template: `
        <ng-template #panel>
            <div
                class="toast-stack"
                role="region"
                [attr.aria-label]="'COMMON.NOTIFICATIONS' | translate"
            >
                @for (toast of list(); track toast.id) {
                    <div
                        class="toast-slot"
                        animate.enter="toast-enter"
                        animate.leave="toast-leave"
                    >
                        <div class="toast-clip">
                            <div
                                #toast_el
                                class="toast"
                                [class]="toast.type"
                                (mouseenter)="pause(toast)"
                                (focusin)="pause(toast)"
                                (mouseleave)="resume(toast, toast_el)"
                                (focusout)="
                                    resume(
                                        toast,
                                        toast_el,
                                        $event.relatedTarget
                                    )
                                "
                            >
                                <div class="toast-icon">
                                    <icon [icon]="iconFor(toast.type)" />
                                </div>
                                <span class="toast-message">{{
                                    toast.message
                                }}</span>
                                @if (toast.action) {
                                    <button type="button" (click)="act(toast)">
                                        {{ toast.action }}
                                    </button>
                                }
                            </div>
                        </div>
                    </div>
                }
            </div>
        </ng-template>
    `,
    imports: [IconComponent, TranslatePipe],
})
export class ToastOutletComponent {
    private readonly _overlay = inject(Overlay);
    private readonly _announcer = inject(LiveAnnouncer);
    private readonly _panel = viewChild.required('panel', {
        read: TemplateRef,
    });
    private readonly _overlay_ref = this._overlay.create({
        positionStrategy: this._overlay
            .position()
            .global()
            .centerHorizontally()
            .bottom('0'),
        panelClass: 'toast-pane',
    });
    /** Id of the newest toast shown so far */
    private _last_id = -1;

    public readonly list = toasts;

    constructor() {
        const view_container = inject(ViewContainerRef);
        effect(() => {
            const list = this.list();
            const newest = list[list.length - 1];
            if (!newest || newest.id === this._last_id) return;
            this._last_id = newest.id;
            // The pane stays attached. A detach would destroy the toasts on
            // screen and stop their leave animations.
            if (!this._overlay_ref.hasAttached()) {
                this._overlay_ref.attach(
                    new TemplatePortal(this._panel(), view_container),
                );
            } else {
                this._moveToTop();
            }
            untracked(() =>
                this._announcer.announce(
                    newest.message,
                    newest.type === 'error' ? 'assertive' : 'polite',
                ),
            );
        });
        inject(DestroyRef).onDestroy(() => this._overlay_ref.dispose());
    }

    /** Move the pane above the dialogs opened after it */
    private _moveToTop() {
        const host = this._overlay_ref.hostElement;
        const parent = host.parentElement;
        if (!parent || !host.nextSibling) return;
        // moveBefore keeps the running animations. appendChild restarts them
        if (typeof parent.moveBefore === 'function') {
            parent.moveBefore(host, null);
        } else {
            parent.appendChild(host);
        }
    }

    /** Icon to show at the start of a toast of the given type */
    public iconFor(type: string) {
        return TOAST_ICONS[type] ?? TOAST_ICONS['info'];
    }

    public pause(toast: Toast) {
        pauseToast(toast.id);
    }

    /**
     * Start the toast timer again once neither the pointer nor the focus is
     * on the toast. `next_focus` is the element that gets focus next, if any.
     */
    public resume(
        toast: Toast,
        element: HTMLElement,
        next_focus?: EventTarget,
    ) {
        const focused =
            next_focus instanceof Node
                ? element.contains(next_focus)
                : element.contains(document.activeElement);
        if (focused || element.matches(':hover')) return;
        resumeToast(toast.id);
    }

    public act(toast: Toast) {
        toast.on_action();
        dismissToast(toast.id);
    }
}
