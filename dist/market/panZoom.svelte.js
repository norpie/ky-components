const HOLD_MS = 300;
/** How far a pointer moves before a press is a drag. */
const SLACK = 5;
/** What a px of the wheel zooms by, as an exponent. */
const WHEEL = 0.0015;
/** The same for a trackpad's pinch, which browsers send as a wheel with Ctrl: one to one. */
const PINCH = 0.01;
/** A mouse's wheel turns further than this at each step, a pinch less. */
const PINCH_MOST = 50;
/**
 * The gestures of a plot that pans and zooms. Spread `events` on it, attach `attach` and give it
 * `touch-pan-y`, so that a vertical drag still scrolls the page.
 */
export function panZoom(host) {
    // Plain, since only `pressed` is drawn from.
    // eslint-disable-next-line svelte/prefer-svelte-reactivity
    const pointers = new Map();
    /** The plot under the finger or mouse button. */
    let pressed = $state.raw();
    /** One pointer's press. `x` and `y` are where it began, `last` where it was at the last step. */
    let press;
    let pinch;
    let timer;
    let touched = false;
    let element;
    const local = (event) => {
        const box = element.getBoundingClientRect();
        return { x: event.clientX - box.left, y: event.clientY - box.top };
    };
    function spread() {
        const [a, b] = [...pointers.values()];
        return { distance: Math.hypot(a.x - b.x, a.y - b.y), middle: (a.x + b.x) / 2 };
    }
    function release(id) {
        pointers.delete(id);
        clearTimeout(timer);
        pinch = pointers.size === 2 ? spread() : undefined;
        if (!pointers.size)
            pressed = undefined;
    }
    const events = {
        onpointerdown(event) {
            if (event.pointerType === 'mouse' && event.button !== 0)
                return;
            element = event.currentTarget;
            element.setPointerCapture(event.pointerId);
            touched = event.pointerType !== 'mouse';
            const point = local(event);
            pointers.set(event.pointerId, point);
            pressed = element;
            clearTimeout(timer);
            if (pointers.size > 1) {
                press = undefined;
                if (pointers.size === 2)
                    pinch = spread();
                host.hide();
                return;
            }
            press = { ...point, last: point.x, mode: 'press' };
            if (!touched)
                return;
            const held = event;
            timer = setTimeout(() => {
                if (press?.mode !== 'press')
                    return;
                press.mode = 'hold';
                host.read(held);
            }, HOLD_MS);
        },
        onpointermove(event) {
            element = event.currentTarget;
            if (!pointers.has(event.pointerId)) {
                if (event.pointerType === 'mouse')
                    host.read(event);
                return;
            }
            const point = local(event);
            pointers.set(event.pointerId, point);
            if (pinch) {
                if (pointers.size !== 2)
                    return;
                const next = spread();
                if (next.distance > 0 && pinch.distance > 0) {
                    host.zoom(pinch.distance / next.distance, pinch.middle);
                    host.pan(next.middle - pinch.middle);
                    pinch = next;
                }
                return;
            }
            if (!press || press.mode === 'done')
                return;
            if (press.mode === 'hold') {
                host.read(event);
                return;
            }
            if (press.mode === 'press') {
                const dx = Math.abs(point.x - press.x);
                const dy = Math.abs(point.y - press.y);
                if (Math.hypot(dx, dy) < SLACK)
                    return;
                clearTimeout(timer);
                // Up or down under a finger is the page's to scroll.
                if (event.pointerType !== 'mouse' && dy > dx) {
                    press.mode = 'done';
                    return;
                }
                press.mode = 'drag';
                host.leave();
            }
            host.pan(point.x - press.last);
            press.last = point.x;
        },
        onpointerup(event) {
            if (!pointers.has(event.pointerId))
                return;
            const mode = pinch ? 'done' : press?.mode;
            release(event.pointerId);
            press = undefined;
            if (event.pointerType !== 'mouse') {
                if (mode === 'press')
                    host.tap(event);
            }
            else if (mode === 'drag') {
                const { x, y } = local(event);
                const box = element.getBoundingClientRect();
                if (x >= 0 && y >= 0 && x <= box.width && y <= box.height)
                    host.read(event);
            }
        },
        onpointercancel(event) {
            release(event.pointerId);
            press = undefined;
        },
        onlostpointercapture(event) {
            if (!pointers.has(event.pointerId))
                return;
            release(event.pointerId);
            press = undefined;
        },
        onpointerleave(event) {
            if (event.pointerType === 'mouse' && !pointers.size)
                host.leave();
        },
        oncontextmenu(event) {
            if (touched && pointers.size)
                event.preventDefault();
        }
    };
    /** The listeners that may prevent a scroll, which can't be passive. */
    function attach(node) {
        element = node;
        function wheel(event) {
            const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 400 : 1;
            const zooming = event.ctrlKey || event.metaKey;
            if (!zooming && Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
                event.preventDefault();
                host.pan(-event.deltaX * unit);
            }
            else if (zooming || host.wheelZoom()) {
                event.preventDefault();
                const pinching = zooming && event.deltaMode === 0 && Math.abs(event.deltaY) < PINCH_MOST;
                const speed = pinching ? PINCH : WHEEL;
                host.zoom(Math.exp(event.deltaY * unit * speed), local(event).x);
            }
            else
                return;
            host.wheeled(event);
        }
        // `touch-action` would otherwise let a held reading or a vertical pinch scroll the page.
        function touch(event) {
            if (press?.mode === 'hold' || event.touches.length > 1)
                event.preventDefault();
        }
        node.addEventListener('wheel', wheel, { passive: false });
        node.addEventListener('touchmove', touch, { passive: false });
        return () => {
            node.removeEventListener('wheel', wheel);
            node.removeEventListener('touchmove', touch);
            clearTimeout(timer);
            // `pressed` stays: Svelte may be updating what leaves with the plot, and a write breaks that.
            pointers.clear();
            press = pinch = undefined;
        };
    }
    return {
        events,
        attach,
        /** Whether a finger or the mouse button is on this plot. */
        pressing: (plot) => plot !== undefined && pressed === plot
    };
}
