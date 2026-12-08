import { FocusTrap, FocusTrapFactory } from '@angular/cdk/a11y';
import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { CdkPortal, PortalModule } from '@angular/cdk/portal';
import { NgComponentOutlet, NgTemplateOutlet } from '@angular/common';
import {
    Component,
    computed,
    ElementRef,
    HostListener,
    inject,
    Injector,
    input,
    OnChanges,
    OnDestroy,
    signal,
    SimpleChanges,
    TemplateRef,
    Type,
    viewChild,
} from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { AsyncHandler } from '../common/async-handler.class';
import { PANEL_GAP, VIEWPORT_MARGIN } from './controls/overlay';

/** Time before a hover panel closes, so the pointer can move onto it */
const HOVER_CLOSE_DELAY = 100;

/** Injected into tooltip content so it can close its tooltip */
export abstract class CustomTooltipData {
    abstract close: () => void;
}

@Component({
    selector: '[customTooltip]',
    template: `
        <ng-content />

        <ng-template cdkPortal>
            <div custom-tooltip class="relative print:hidden">
                @switch (type()) {
                    @case ('component') {
                        <ng-container
                            *ngComponentOutlet="component(); injector: injector"
                        />
                    }
                    @default {
                        <ng-container *ngTemplateOutlet="template()" />
                    }
                }
            </div>
        </ng-template>
    `,
    imports: [PortalModule, NgComponentOutlet, NgTemplateOutlet],
    host: {
        // A click panel is a dialog. A hover panel is a tooltip
        '[attr.aria-haspopup]': "hover() ? null : 'dialog'",
        '[attr.aria-expanded]': 'hover() ? null : opened()',
    },
})
export class CustomTooltipComponent
    extends AsyncHandler
    implements OnChanges, OnDestroy
{
    private _element = inject<ElementRef<HTMLElement>>(ElementRef);
    private _overlay = inject(Overlay);
    private _injector = inject(Injector);
    private _router = inject(Router, { optional: true });
    private _focus_traps = inject(FocusTrapFactory);
    /** Keeps keyboard focus in a panel that opened on a click */
    private _focus_trap: FocusTrap | null = null;

    /** Horizontal position of the rendered overlay */
    public readonly xPosition = input<'start' | 'center' | 'end'>('end');
    /** Vertical position of the rendered overlay */
    public readonly yPosition = input<'top' | 'center' | 'bottom'>('top');
    /** Content to render in the tooltip */
    public readonly content = input<TemplateRef<unknown> | Type<unknown>>(
        undefined,
    );
    /** Whether tooltip has a backdrop */
    public readonly backdrop = input(true);
    /** Whether tooltip has a backdrop */
    public readonly hover = input(false);
    /** Delay time in milliseconds to close after hover */
    public readonly delay = input(0);
    /** Type of content to render */
    public readonly type = computed(() =>
        this.content() instanceof TemplateRef ? 'template' : 'component',
    );
    public readonly template = computed(
        () => this.content() as TemplateRef<unknown>,
    );
    public readonly component = computed(() => this.content() as Type<unknown>);

    public injector: Injector;
    /** Whether the panel is open */
    public readonly opened = signal(false);

    private _overlay_ref: OverlayRef = null;

    private readonly _portal = viewChild(CdkPortal);

    @HostListener('click') public readonly onClick = () => this.open();
    @HostListener('touchend') public readonly onTouch = () => this.open();
    @HostListener('mouseenter') public readonly onEnter = () =>
        this.hover() ? this.open() : '';
    @HostListener('mouseleave') public readonly onLeave = () =>
        this.hover() ? this._closeSoon() : '';
    /** A hover panel also opens for keyboard focus */
    @HostListener('focusin') public readonly onFocus = () =>
        this.hover() ? this.open() : '';
    @HostListener('focusout', ['$event'])
    public readonly onBlur = (event: FocusEvent) => {
        const panel = this._overlay_ref?.overlayElement;
        const next = event.relatedTarget;
        if (!this.hover() || (next instanceof Node && panel?.contains(next))) {
            return;
        }
        this.close();
    };

    public ngOnChanges(changes: SimpleChanges): void {
        this._updateInjector();
        if (
            this._overlay_ref &&
            (changes.xPosition || changes.yPosition || changes.content)
        ) {
            this.open();
        }
    }

    public ngOnDestroy() {
        super.ngOnDestroy();
        this.close();
    }

    public open() {
        if (!this.content()) return;
        this.clearTimeout('hover_close');
        this.timeout(
            'open',
            () => {
                const hover = this.hover();
                const delay = this.delay();
                if (hover && delay) {
                    this.timeout('onclose', () => this.close(), delay);
                }
                if (this._overlay_ref) this.close();
                const _portal = this._portal();
                if (!_portal) return;
                const default_x = 'end';
                const default_y = 'top';
                const y_position = this.yPosition();
                this._overlay_ref = this._overlay.create({
                    hasBackdrop: !!this.backdrop() && !hover,
                    positionStrategy: this._overlay
                        .position()
                        .flexibleConnectedTo(this._element)
                        .withPositions([
                            {
                                originX: this.xPosition() || default_x,
                                originY:
                                    (y_position === 'top'
                                        ? 'bottom'
                                        : y_position == 'bottom'
                                          ? 'top'
                                          : y_position) || default_y,
                                overlayX: this.xPosition() || default_x,
                                overlayY: this.yPosition() || default_y,
                                // A gap, so the edges of the panel and trigger do not merge
                                offsetY:
                                    y_position === 'top'
                                        ? PANEL_GAP
                                        : y_position === 'bottom'
                                          ? -PANEL_GAP
                                          : 0,
                            },
                        ])
                        .withViewportMargin(VIEWPORT_MARGIN),
                });
                this._overlay_ref.attach(_portal);
                this.opened.set(true);
                const panel = this._overlay_ref.overlayElement;
                if (hover) {
                    // The pointer can move from the trigger onto the panel
                    panel.addEventListener('mouseover', () =>
                        this.clearTimeout('hover_close'),
                    );
                    panel.addEventListener('mouseleave', () =>
                        this._closeSoon(),
                    );
                }
                // The panel is outside the page, and outside the focus trap
                // of a dialog. Move focus into it, so a keyboard can use it.
                if (!hover) {
                    const trigger = this._element.nativeElement;
                    panel.setAttribute('role', 'dialog');
                    panel.setAttribute(
                        'aria-label',
                        trigger.getAttribute('aria-label') ||
                            trigger.textContent.trim(),
                    );
                    this._focus_trap = this._focus_traps.create(panel);
                    // Content that is still loading, such as a spinner, has
                    // nothing to focus. Focus the panel itself then.
                    this._focus_trap
                        .focusInitialElementWhenReady()
                        .then((focused) => {
                            if (focused || !panel.isConnected) return;
                            panel.tabIndex = -1;
                            panel.focus();
                        });
                }
                // Close like a menu: on Escape and when the page changes
                this.subscription(
                    'escape',
                    this._overlay_ref
                        .keydownEvents()
                        .pipe(filter((e) => e.key === 'Escape'))
                        .subscribe(() => this.close()),
                );
                if (this._router) {
                    this.subscription(
                        'navigation',
                        this._router.events
                            .pipe(filter((e) => e instanceof NavigationEnd))
                            .subscribe(() => this.close()),
                    );
                }
                if (this.backdrop()) {
                    this.subscription(
                        'backdrop',
                        this._overlay_ref
                            .backdropClick()
                            .subscribe(() => this.close()),
                    );
                }
            },
            50,
        );
    }

    public close() {
        this.clearTimeout('open');
        this.clearTimeout('hover_close');
        this.opened.set(false);
        this.unsub('escape');
        this.unsub('navigation');
        if (this._overlay_ref) {
            const had_focus = this._overlay_ref.overlayElement.contains(
                document.activeElement,
            );
            this._focus_trap?.destroy();
            this._focus_trap = null;
            this._overlay_ref.dispose();
            this._overlay_ref = null;
            // Give focus back to the trigger, not to the page
            if (had_focus) this._element.nativeElement.focus();
        }
    }

    /** Close a hover panel after a short delay, which a pointer on it cancels */
    private _closeSoon() {
        this.timeout('hover_close', () => this.close(), HOVER_CLOSE_DELAY);
    }

    private _updateInjector() {
        this.injector = Injector.create({
            providers: [
                {
                    provide: CustomTooltipData,
                    useValue: { close: () => this.close() },
                },
            ],
            parent: this._injector,
        });
    }
}
