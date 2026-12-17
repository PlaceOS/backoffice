/** Time a ripple stays in the DOM. It matches the `ripple` animation in styles.css */
const RIPPLE_MS = 500;

const CONTROL = [
    'button',
    'a[href]',
    'summary',
    'app-select',
    '[role="button"]',
    '[role="tab"]',
    '[role="option"]',
    '[role="menuitem"]',
    'label:has(input:is([type="checkbox"], [type="radio"]))',
    '[ripple]',
].join(',');

/** Flat controls ripple by default. Use `ripple` for custom press targets. */
export function installRipple(doc: Document) {
    const reduce_motion = doc.defaultView?.matchMedia?.(
        '(prefers-reduced-motion: reduce)',
    );

    function press(event: MouseEvent) {
        if (reduce_motion?.matches || event.button !== 0) return;
        // Pointer clicks already have a wave. Keyboard clicks start at the centre.
        const keyboard = event.type === 'click';
        if (keyboard && event.detail !== 0) return;

        const target = event.target;
        if (!(target instanceof Element)) return;
        const host = target.closest<HTMLElement>(CONTROL);
        if (
            !host ||
            target.closest(':disabled, [aria-disabled="true"], [inert]')
        ) {
            return;
        }
        if (
            host instanceof HTMLLabelElement &&
            host.control?.matches(':disabled')
        ) {
            return;
        }
        const style = getComputedStyle(host);
        if (style.getPropertyValue('--press-effect') === 'raise') return;

        // A label also forwards a click with no pointer details to its input.
        if (keyboard && host.querySelector(':scope > .ripple-wave')) return;

        const wave = doc.createElement('span');
        wave.className = 'ripple-wave';
        if (!keyboard) {
            const rect = host.getBoundingClientRect();
            wave.style.setProperty(
                '--x',
                `${event.clientX - rect.left - host.clientLeft}px`,
            );
            wave.style.setProperty(
                '--y',
                `${event.clientY - rect.top - host.clientTop}px`,
            );
        }
        host.appendChild(wave);
        setTimeout(() => wave.remove(), RIPPLE_MS);
    }

    const options = { capture: true, passive: true };
    doc.addEventListener('pointerdown', press, options);
    doc.addEventListener('click', press, options);
}
