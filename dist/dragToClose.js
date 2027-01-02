import { scrolled, trackDrag } from './drag.js';
/** A touch this soon after the content scrolled is still about scrolling. */
const SETTLED = 500;
/**
 * Lets a sheet be dragged down and off the screen: with a finger anywhere on it, unless what is under
 * the finger can still scroll up or has only just stopped, and with a mouse by its
 * `[data-sheet-handle]`. What needs the drag itself has `data-no-drag`.
 */
export function dragToClose(close) {
    return (sheet) => {
        let scrolledAt = -SETTLED;
        const onscroll = () => (scrolledAt = performance.now());
        const drag = trackDrag(sheet, {
            starts: (target) => target.closest('[data-sheet-handle]') !== null ||
                (!scrolled(target, sheet) && performance.now() - scrolledAt > SETTLED),
            mine: (dx, dy) => dy > Math.abs(dx),
            onstart: () => (sheet.dataset.dragging = ''),
            onmove: (dx, dy) => (sheet.style.translate = `0 ${Math.max(0, dy)}px`),
            onend({ cancelled, dy, vy }) {
                delete sheet.dataset.dragging;
                const far = dy > sheet.offsetHeight / 3;
                const flung = vy > 0.5;
                if (!cancelled && dy > 0 && (far || flung))
                    close();
                // The sheet's own transition takes it from where it was let go, back up or off the screen.
                requestAnimationFrame(() => {
                    // Under reduced motion it has none, and fades where it is.
                    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
                    if (!still || sheet.dataset.state !== 'closed')
                        sheet.style.translate = '';
                });
            }
        });
        const mousemove = (event) => void drag.move(event.clientX, event.clientY);
        const release = (event) => {
            removeEventListener('pointermove', mousemove);
            removeEventListener('pointerup', release);
            removeEventListener('pointercancel', release);
            drag.end(event?.type !== 'pointerup');
        };
        const pointerdown = (event) => {
            if (event.pointerType === 'touch' || event.button !== 0)
                return;
            if (!event.target.closest('[data-sheet-handle]'))
                return;
            event.preventDefault();
            drag.begin(event.clientX, event.clientY);
            addEventListener('pointermove', mousemove);
            addEventListener('pointerup', release);
            addEventListener('pointercancel', release);
        };
        sheet.addEventListener('scroll', onscroll, { capture: true, passive: true });
        sheet.addEventListener('pointerdown', pointerdown);
        return () => {
            sheet.removeEventListener('scroll', onscroll, { capture: true });
            sheet.removeEventListener('pointerdown', pointerdown);
            release();
            drag.stop();
        };
    };
}
