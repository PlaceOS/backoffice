import { AriaDescriber, FocusMonitor } from '@angular/cdk/a11y';
import {
    ConnectedPosition,
    FlexibleConnectedPositionStrategy,
    Overlay,
    OverlayRef,
} from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { ViewportRuler } from '@angular/cdk/scrolling';
import {
    Component,
    ComponentRef,
    Directive,
    effect,
    ElementRef,
    inject,
    input,
    OnDestroy,
} from '@angular/core';
import { Subscription } from 'rxjs';
import {
    PANEL_GAP,
    PANEL_SHADOW,
    TOOLTIP_ARROW,
    VIEWPORT_MARGIN,
} from './overlay';

export type TooltipPosition =
    | 'above'
    | 'below'
    | 'left'
    | 'right'
    | 'before'
    | 'after';

/** Least space between the arrow and the ends of the tooltip */
const ARROW_INSET = 12;
/** Time in ms that the tooltip stays after the pointer leaves, so the pointer can move onto it */
const HIDE_DELAY = 100;

/** Where each position puts the tooltip, without its offset */
const PLACES: Record<TooltipPosition, ConnectedPosition> = {
    above: {
        originX: 'center',
        originY: 'top',
        overlayX: 'center',
        overlayY: 'bottom',
    },
    below: {
        originX: 'center',
        originY: 'bottom',
        overlayX: 'center',
        overlayY: 'top',
    },
    left: {
        originX: 'start',
        originY: 'center',
        overlayX: 'end',
        overlayY: 'center',
    },
    right: {
        originX: 'end',
        originY: 'center',
        overlayX: 'start',
        overlayY: 'center',
    },
    before: {
        originX: 'start',
        originY: 'center',
        overlayX: 'end',
        overlayY: 'center',
    },
    after: {
        originX: 'end',
        originY: 'center',
        overlayX: 'start',
        overlayY: 'center',
    },
};

/**
 * Space between the tooltip and the trigger on this side: the arrow, then a
 * gap to its tip. Above the trigger, the shadow under the tip needs room.
 */
function gapOf(side: string): number {
    const gap = TOOLTIP_ARROW + PANEL_GAP;
    return side === 'above' ? gap + PANEL_SHADOW : gap;
}

/**
 * The position with its offset from the trigger. Above the trigger, `raise`,
 * how far the trigger's top edge rises on hover, also needs room.
 */
function positionOf(
    position: TooltipPosition,
    raise: number,
): ConnectedPosition {
    const place = PLACES[position];
    const side = sideOf(place);
    const gap = gapOf(side);
    switch (side) {
        case 'above':
            return { ...place, offsetY: -(gap + raise) };
        case 'below':
            return { ...place, offsetY: gap };
        case 'left':
            return { ...place, offsetX: -gap };
        default:
            return { ...place, offsetX: gap };
    }
}

/** Opposite side, used when the preferred side has no space */
const FALLBACK: Record<TooltipPosition, TooltipPosition> = {
    above: 'below',
    below: 'above',
    left: 'right',
    right: 'left',
    before: 'after',
    after: 'before',
};

/** Vertical move of a computed CSS transform, e.g. `matrix(1, 0, 0, 1, 0, -1)` */
function translateY(transform: string): number {
    const values = /matrix\(([^)]+)\)/.exec(transform)?.[1].split(',');
    return values ? parseFloat(values[5]) || 0 : 0;
}

/** Side of the trigger that a tooltip in this position is on */
function sideOf(
    position: ConnectedPosition,
): 'above' | 'below' | 'left' | 'right' {
    if (position.overlayY === 'bottom' && position.originY === 'top') {
        return 'above';
    }
    if (position.overlayY === 'top' && position.originY === 'bottom') {
        return 'below';
    }
    return position.overlayX === 'end' ? 'left' : 'right';
}

@Component({
    selector: 'app-tooltip-panel',
    // The bridge is a clear area over the gap to the trigger, so a pointer
    // that moves slowly onto the tooltip is on it all the way
    template: `{{ text }}<span class="tooltip-bridge"></span>`,
    host: {
        class: 'tooltip-panel',
        'aria-hidden': 'true',
        '[attr.data-side]': 'side',
    },
})
export class TooltipPanelComponent {
    public text = '';
    /** Side of the trigger the tooltip is on, which places its arrow */
    public side = 'below';
}

/**
 * Show a short text next to the element on mouse hover and keyboard focus.
 * The tooltip stays while the pointer is on the element or on the tooltip.
 * Escape closes it, before it closes a dialog under it.
 * Screen readers get the text as the description of the element.
 * For rich content use `customTooltip` instead.
 */
@Directive({
    selector: '[appTooltip]',
    host: {
        class: 'tooltip-trigger',
        '(mouseenter)': 'show()',
        '(mouseleave)': 'hideSoon()',
        '(pointerdown)': 'hide()',
        '(keydown.escape)': 'dismissTooltip($event)',
    },
})
export class TooltipDirective implements OnDestroy {
    private readonly _element = inject<ElementRef<HTMLElement>>(ElementRef);
    private readonly _overlay = inject(Overlay);
    private readonly _describer = inject(AriaDescriber);
    private readonly _focus = inject(FocusMonitor);
    private readonly _viewport = inject(ViewportRuler);
    private _resize: Subscription;
    private _overlay_ref: OverlayRef;
    private _panel: ComponentRef<TooltipPanelComponent>;
    private _strategy: FlexibleConnectedPositionStrategy;
    /** Box of the trigger at rest, when the tooltip was shown */
    private _origin: { x: number; y: number; width: number; height: number };
    private _side = 'below';
    /** How far the trigger rose on hover, when the tooltip was shown */
    private _raise = 0;
    private _described = '';
    private _hide_timer: ReturnType<typeof setTimeout> | undefined;
    private _exit?: Animation;
    /** Whether the trigger has keyboard focus, which keeps the tooltip */
    private _keyboard_focus = false;

    /** Text of the tooltip. Nothing shows when it is empty */
    public readonly text = input<string | null | undefined>('', {
        alias: 'appTooltip',
    });
    public readonly position = input<TooltipPosition>('below', {
        alias: 'appTooltipPosition',
    });

    constructor() {
        effect(() => {
            const text = this.text() || '';
            const element = this._element.nativeElement;
            if (this._described) {
                this._describer.removeDescription(element, this._described);
            }
            if (text) this._describer.describe(element, text);
            this._described = text;
            if (this._panel && text) this._setText(text);
            else if (this._panel) this.hide();
        });
        // Show for keyboard focus only, so a click does not leave it open
        this._focus.monitor(this._element).subscribe((origin) => {
            this._keyboard_focus = origin === 'keyboard';
            if (origin === 'keyboard') this.show();
            else if (!origin) this.hide();
        });
    }

    /** A picker can handle Escape before it reaches the CDK overlay. */
    public dismissTooltip(event: Event) {
        if (!this._panel || this._exit) return;
        event.preventDefault();
        event.stopPropagation();
        this.hide();
    }

    public show() {
        clearTimeout(this._hide_timer);
        const text = this.text();
        if (!text) return;
        if (this._panel) {
            if (this._exit) {
                this._exit = undefined;
                this._overlay_ref.overlayElement.style.pointerEvents = 'auto';
                this._panel.location.nativeElement.classList.remove('closing');
            }
            return;
        }
        const position = this.position();
        if (!this._overlay_ref) {
            const strategy = (this._strategy = this._overlay
                .position()
                .flexibleConnectedTo(this._element)
                .withViewportMargin(VIEWPORT_MARGIN)
                // Keep its size and push it inside the viewport margin
                .withFlexibleDimensions(false)
                .withPush(true));
            // Point the arrow at the trigger from the side used
            strategy.positionChanges.subscribe(({ connectionPair }) => {
                this._side = sideOf(connectionPair);
                if (!this._panel) return;
                this._setText(this._panel.instance.text);
                this._placeArrow();
            });
            this._overlay_ref = this._overlay.create({
                positionStrategy: strategy,
                scrollStrategy: this._overlay.scrollStrategies.close(),
                panelClass: 'tooltip-pane',
                // Take only Escape, so other keys go to overlays below
                eventPredicate: (event) =>
                    !this._exit && (event as KeyboardEvent).key === 'Escape',
            });
            this._overlay_ref.keydownEvents().subscribe((event) => {
                event.preventDefault();
                this.hide();
            });
            // The scroll strategy detaches the tooltip without a call to hide
            this._overlay_ref.detachments().subscribe(() => {
                this._exit = undefined;
                this._panel = undefined;
                this._resize?.unsubscribe();
            });
        }
        // A hovered raised button moves while its transition runs, so place
        // the tooltip from its box at rest. Only a hovered one has risen.
        const element = this._element.nativeElement;
        const style = getComputedStyle(element);
        const box = element.getBoundingClientRect();
        this._origin = {
            x: box.left,
            y: box.top - translateY(style.transform),
            width: box.width,
            height: box.height,
        };
        const raise = (this._raise = element.matches(':hover')
            ? parseFloat(style.getPropertyValue('--hover-raise')) || 0
            : 0);
        this._strategy
            .setOrigin(this._origin)
            .withPositions([
                positionOf(position, raise),
                positionOf(FALLBACK[position], raise),
            ]);
        this._side = sideOf(PLACES[position]);
        this._panel = this._overlay_ref.attach(
            new ComponentPortal(TooltipPanelComponent),
        );
        // The pointer can move onto the tooltip without it closing. A pointer
        // on the bridge is on the tooltip
        const panel: HTMLElement = this._panel.location.nativeElement;
        panel.addEventListener('mouseover', () =>
            clearTimeout(this._hide_timer),
        );
        panel.addEventListener('mouseleave', () => this.hideSoon());
        this._setText(text);
        this._overlay_ref.updatePosition();
        this._placeArrow();
        // The tooltip is placed from the trigger's box when it showed, which
        // a resize can move, so close it like a scroll does
        this._resize = this._viewport.change().subscribe(() => this.hide());
    }

    /** Hide after a short delay, which a pointer on the trigger or tooltip cancels */
    public hideSoon() {
        clearTimeout(this._hide_timer);
        // A pointer that leaves does not close the tooltip of a focused trigger
        if (this._keyboard_focus) return;
        this._hide_timer = setTimeout(() => this.hide(), HIDE_DELAY);
    }

    public hide() {
        clearTimeout(this._hide_timer);
        if (!this._panel || this._exit) return;
        const panel: HTMLElement = this._panel.location.nativeElement;
        this._overlay_ref.overlayElement.style.pointerEvents = 'none';
        panel.classList.add('closing');
        const exit = panel.getAnimations?.()[0];
        // Reduced motion and panels dismissed before first paint have no transition.
        if (!exit) {
            this._overlay_ref.detach();
            return;
        }
        this._exit = exit;
        const finish = () => {
            // A quick return to the trigger cancels this exit.
            if (this._exit === exit) this._overlay_ref.detach();
        };
        exit.finished.then(finish, finish);
    }

    public ngOnDestroy() {
        clearTimeout(this._hide_timer);
        this._resize?.unsubscribe();
        this._focus.stopMonitoring(this._element);
        if (this._described) {
            this._describer.removeDescription(
                this._element.nativeElement,
                this._described,
            );
        }
        this._overlay_ref?.dispose();
    }

    /**
     * Point the arrow at the centre of the trigger. The tooltip is pushed
     * inside the viewport near its edges, so its own centre may be off the
     * trigger. The arrow stays clear of the rounded corners. The bridge
     * fills the gap to the trigger. Below a raised trigger, the gap is larger
     * by the raise, because the tooltip is placed from the box at rest.
     */
    private _placeArrow() {
        const panel: HTMLElement = this._panel?.location.nativeElement;
        const trigger = this._origin;
        if (!panel || !trigger) return;
        const box = panel.getBoundingClientRect();
        const vertical = this._side === 'above' || this._side === 'below';
        const centre = vertical
            ? trigger.x + trigger.width / 2 - box.left
            : trigger.y + trigger.height / 2 - box.top;
        const size = vertical ? box.width : box.height;
        const at = Math.min(Math.max(centre, ARROW_INSET), size - ARROW_INSET);
        panel.style.setProperty('--arrow-at', `${at}px`);
        const raise = this._side === 'below' ? this._raise : 0;
        panel.style.setProperty('--bridge', `${gapOf(this._side) + raise}px`);
    }

    private _setText(text: string) {
        this._panel.instance.text = text;
        this._panel.instance.side = this._side;
        this._panel.changeDetectorRef.detectChanges();
    }
}
