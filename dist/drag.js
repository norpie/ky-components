/** The first few pixels decide between a drag and a scroll. */
const SLOP = 6;
/** A finger that rested this long before letting go has no speed left. */
const RESTED = 100;
/**
 * Whether anything from `target` up to `root` can still scroll up. Without a `root` that is up to the
 * document, or to a fixed layer, which the page behind does not scroll.
 */
export function scrolled(target, root) {
    for (let node = target; node; node = node.parentElement) {
        if (node.scrollTop > 0)
            return true;
        const { display, flexDirection, overflowY, position } = getComputedStyle(node);
        // Its `scrollTop` is 0 at the bottom and negative above it.
        const reversed = flexDirection === 'column-reverse' && display.endsWith('flex');
        if (reversed && /auto|scroll/.test(overflowY)) {
            if (node.scrollHeight - node.clientHeight + node.scrollTop > 1)
                return true;
        }
        if (node === root || (!root && position === 'fixed'))
            return false;
    }
    return false;
}
/**
 * Follows a finger that drags something in `node`. A mouse drags through `begin`, `move` and `end`.
 * What needs the drag itself has `data-no-drag`.
 */
export function trackDrag(node, options) {
    let start = null;
    let dragging = false;
    let last = { x: 0, y: 0, time: 0 };
    let speed = { x: 0, y: 0 };
    let watching;
    function begin(x, y) {
        start = { x, y };
        dragging = false;
        last = { x, y, time: performance.now() };
        speed = { x: 0, y: 0 };
    }
    /** Whether the move belongs to the drag. */
    function move(x, y) {
        if (!start)
            return false;
        const dx = x - start.x;
        const dy = y - start.y;
        if (!dragging) {
            if (Math.hypot(dx, dy) < SLOP)
                return false;
            if (!options.mine(dx, dy)) {
                start = null;
                return false;
            }
            dragging = true;
            options.onstart?.();
        }
        const now = performance.now();
        if (now > last.time) {
            const time = now - last.time;
            speed = { x: (x - last.x) / time, y: (y - last.y) / time };
        }
        last = { x, y, time: now };
        options.onmove(dx, dy);
        return true;
    }
    function end(cancelled = false) {
        watching?.abort();
        const from = start;
        start = null;
        if (!dragging || !from)
            return;
        dragging = false;
        const resting = performance.now() - last.time > RESTED;
        options.onend({
            cancelled,
            dx: last.x - from.x,
            dy: last.y - from.y,
            vx: resting ? 0 : speed.x,
            vy: resting ? 0 : speed.y
        });
    }
    // The events of a touch go on to the element it began on, and no longer reach `node` once that
    // element has been taken out of it.
    function watch(target) {
        watching?.abort();
        watching = new AbortController();
        const options = { passive: true, signal: watching.signal };
        const check = () => {
            if (!node.contains(target))
                end(true);
        };
        for (const type of ['touchmove', 'touchend', 'touchcancel']) {
            target.addEventListener(type, check, options);
        }
    }
    const touchstart = (event) => {
        if (event.touches.length > 1)
            return end(true);
        const target = event.target;
        if (target.closest('input[type=range], [data-no-drag]') || options.starts?.(target) === false) {
            start = null;
            return;
        }
        watch(target);
        begin(event.touches[0].clientX, event.touches[0].clientY);
    };
    const touchmove = (event) => {
        // The second finger may be outside `node`, where its `touchstart` is not heard.
        if (event.touches.length > 1)
            return end(true);
        // Something inside has taken the move, or the browser is already scrolling with it.
        if (!dragging && (event.defaultPrevented || !event.cancelable)) {
            start = null;
            return;
        }
        if (move(event.touches[0].clientX, event.touches[0].clientY) && event.cancelable) {
            event.preventDefault();
        }
    };
    const touchend = () => end();
    const touchcancel = () => end(true);
    node.addEventListener('touchstart', touchstart, { passive: true });
    node.addEventListener('touchmove', touchmove, { passive: false });
    node.addEventListener('touchend', touchend);
    node.addEventListener('touchcancel', touchcancel);
    return {
        begin,
        move,
        end,
        stop() {
            end(true);
            node.removeEventListener('touchstart', touchstart);
            node.removeEventListener('touchmove', touchmove);
            node.removeEventListener('touchend', touchend);
            node.removeEventListener('touchcancel', touchcancel);
        }
    };
}
