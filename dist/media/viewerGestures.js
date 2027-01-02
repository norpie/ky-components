import { on } from 'svelte/events';
const SLOP = 6;
/** A tap is shorter and stiller than this, and a second one follows as soon and as close. */
const TAP_TIME = 300;
const TAP_SLOP = 10;
const DOUBLE_TIME = 300;
const DOUBLE_SLOP = 30;
/** Speeds are in pixels per millisecond. */
const STEP_SPEED = 0.4;
const CLOSE_SPEED = 0.5;
const CLOSE_DISTANCE = 120;
const PAN = 80;
const ZOOM_STEP = 1.5;
const CONTROL = 'button, a, input, select, textarea, [data-viewer-own]';
const OPEN_POPUP = '[aria-haspopup][aria-expanded="true"]';
const between = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const midpoint = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
/** An attachment for the viewer's dialog: pointers, the wheel and the keys. */
export function viewerGestures(stage) {
    return (node) => {
        const pointers = new Map();
        let mode = 'none';
        let start = { x: 0, y: 0, time: 0 };
        /** The furthest the first pointer has been from where it went down. */
        let strayed = 0;
        let tapPossible = false;
        let pinch = { middle: { x: 0, y: 0 }, distance: 0 };
        let samples = [];
        let tapped = null;
        const at = (event) => {
            const box = node.getBoundingClientRect();
            return { x: event.clientX - box.left, y: event.clientY - box.top };
        };
        function forgetTap() {
            if (tapped)
                clearTimeout(tapped.timer);
            tapped = null;
        }
        /** Over the last tenth of a second, so that a finger that rests has none. */
        function speed(axis) {
            const now = performance.now();
            const recent = samples.filter((sample) => now - sample.time <= 100);
            if (recent.length < 2)
                return 0;
            const first = recent[0];
            const last = recent[recent.length - 1];
            return (last[axis] - first[axis]) / Math.max(1, last.time - first.time);
        }
        function sample(point) {
            samples.push({ ...point, time: performance.now() });
            if (samples.length > 8)
                samples.shift();
        }
        function capture(id) {
            try {
                node.setPointerCapture(id);
            }
            catch {
                // The pointer is already gone.
            }
        }
        /** Takes back a swipe or a drag down. */
        function undo() {
            if (mode === 'swipe')
                stage.swipe(null);
            const view = stage.view();
            if (mode === 'pull' && view) {
                view.smooth = true;
                view.pull = 0;
            }
        }
        function pair() {
            const [a, b] = [...pointers.values()];
            return { middle: midpoint(a, b), distance: between(a, b) };
        }
        function pointerdown(event) {
            if (event.pointerType === 'mouse' && event.button !== 0)
                return;
            if (event.target.closest(CONTROL))
                return forgetTap();
            // This press dismisses a menu or a popover of the caller's.
            if (node.querySelector(OPEN_POPUP))
                return forgetTap();
            // A pointer whose release never came would make the next press a pinch.
            if (event.isPrimary) {
                undo();
                pointers.clear();
            }
            const point = at(event);
            pointers.set(event.pointerId, { ...point, type: event.pointerType });
            if (pointers.size === 1) {
                mode = 'press';
                start = { ...point, time: performance.now() };
                strayed = 0;
                tapPossible = true;
                samples = [];
                sample(point);
                // The first tap waits for this one to end.
                if (tapped && between(tapped, point) <= DOUBLE_SLOP)
                    clearTimeout(tapped.timer);
            }
            else if (pointers.size === 2) {
                undo();
                tapPossible = false;
                forgetTap();
                if (!stage.modal()) {
                    mode = 'none';
                    return;
                }
                mode = 'pinch';
                for (const id of pointers.keys())
                    capture(id);
                pinch = pair();
            }
        }
        function begin(event, dx, dy) {
            const view = stage.view();
            if (event.pointerType !== 'mouse' && !stage.modal())
                mode = 'none';
            else if (view?.zoomed)
                mode = 'pan';
            else if (event.pointerType === 'mouse')
                mode = 'none';
            else if (Math.abs(dx) > Math.abs(dy))
                mode = 'swipe';
            else
                mode = dy > 0 && view ? 'pull' : 'none';
            if (mode !== 'none')
                capture(event.pointerId);
        }
        function pointermove(event) {
            const pointer = pointers.get(event.pointerId);
            if (!pointer)
                return;
            // The mouse button was let go somewhere that told nothing of it.
            if (event.pointerType === 'mouse' && !(event.buttons & 1))
                return cancel(event);
            const point = at(event);
            const dx = point.x - pointer.x;
            const dy = point.y - pointer.y;
            pointer.x = point.x;
            pointer.y = point.y;
            if (mode === 'pinch') {
                const next = pair();
                const view = stage.view();
                if (view && pinch.distance > 0) {
                    view.pan(next.middle.x - pinch.middle.x, next.middle.y - pinch.middle.y);
                    view.zoomAt(next.middle, (view.zoom * next.distance) / pinch.distance);
                }
                pinch = next;
                return;
            }
            strayed = Math.max(strayed, between(start, point));
            sample(point);
            const total = { x: point.x - start.x, y: point.y - start.y };
            let stepX = dx;
            let stepY = dy;
            if (mode === 'press') {
                if (strayed < SLOP)
                    return;
                begin(event, total.x, total.y);
                stepX = total.x;
                stepY = total.y;
            }
            const view = stage.view();
            if (mode === 'pan')
                view?.pan(stepX, stepY);
            else if (mode === 'swipe') {
                const index = stage.index();
                const past = total.x > 0 ? index === 0 : index >= stage.count() - 1;
                stage.swipe(past ? total.x / 3 : total.x);
            }
            else if (mode === 'pull' && view) {
                view.smooth = false;
                view.pull = Math.max(0, total.y);
            }
        }
        function release(point) {
            const view = stage.view();
            const dx = point.x - start.x;
            const dy = point.y - start.y;
            if (mode === 'swipe') {
                const velocity = speed('x');
                const far = Math.abs(dx) > node.clientWidth / 4;
                const flung = Math.abs(velocity) > STEP_SPEED && Math.sign(velocity) === Math.sign(dx);
                const next = stage.index() - Math.sign(dx);
                stage.swipe(null);
                if ((far || flung) && next >= 0 && next < stage.count())
                    stage.go(next);
            }
            else if (mode === 'pull' && view) {
                if (dy > CLOSE_DISTANCE || (dy > SLOP && speed('y') > CLOSE_SPEED))
                    stage.close();
                else
                    undo();
            }
            else if (mode === 'pan') {
                view?.settle();
            }
        }
        function tap(point, type) {
            if (tapped &&
                between(tapped, point) <= DOUBLE_SLOP &&
                start.time - tapped.time < DOUBLE_TIME) {
                forgetTap();
                const view = stage.view();
                if (!view || view.failed)
                    return;
                if (view.zoomed)
                    view.whole(true);
                else
                    view.zoomAt(point, view.double, true);
                return;
            }
            forgetTap();
            const beside = () => !stage.view()?.hit(point);
            if (type === 'mouse' && beside() && !stage.view()?.zoomed)
                return stage.close();
            const timer = window.setTimeout(() => {
                tapped = null;
                if (!stage.open())
                    return;
                if (!beside()) {
                    if (type !== 'mouse')
                        stage.toggleControls();
                }
                else if (!stage.view()?.zoomed)
                    stage.close();
            }, DOUBLE_TIME);
            tapped = { ...point, time: performance.now(), timer };
        }
        function pointerup(event) {
            const pointer = pointers.get(event.pointerId);
            if (!pointer)
                return;
            pointers.delete(event.pointerId);
            const point = at(event);
            if (mode === 'pinch') {
                if (pointers.size >= 2)
                    pinch = pair();
                else {
                    mode = 'pan';
                    const [left] = pointers.values();
                    start = { ...left, time: performance.now() };
                }
                stage.view()?.settle();
                return;
            }
            if (pointers.size > 0)
                return;
            release(point);
            mode = 'none';
            const still = Math.max(strayed, between(start, point)) < TAP_SLOP;
            if (tapPossible && still && performance.now() - start.time < TAP_TIME) {
                tap(point, pointer.type);
            }
            else
                forgetTap();
        }
        function cancel(event) {
            if (!pointers.delete(event.pointerId))
                return;
            undo();
            stage.view()?.settle();
            mode = pointers.size > 0 ? 'pan' : 'none';
            tapPossible = false;
            forgetTap();
        }
        function wheel(event) {
            if (!stage.modal())
                return;
            // A long caption scrolls. Ctrl would zoom the page.
            if (!event.ctrlKey && event.target.closest('[data-viewer-own="caption"]'))
                return;
            event.preventDefault();
            const view = stage.view();
            if (!view || view.failed)
                return;
            const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? node.clientHeight : 1;
            const factor = Math.exp(-event.deltaY * unit * (event.ctrlKey ? 0.01 : 0.0015));
            view.zoomAt(at(event), view.zoom * factor);
            view.settle();
        }
        function keydown(event) {
            stage.showControls();
            if (event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey)
                return;
            if (event.target.closest('input, textarea, select, [contenteditable]'))
                return;
            const view = stage.view();
            const usable = view && !view.failed ? view : undefined;
            const index = stage.index();
            const count = stage.count();
            const go = (next) => {
                if (next >= 0 && next < count && next !== index)
                    stage.go(next);
            };
            const move = (dx, dy, step) => {
                if (usable?.zoomed)
                    usable.pan(dx, dy, true);
                else if (step)
                    go(index + step);
                else
                    return false;
            };
            const keys = {
                ArrowLeft: () => move(PAN, 0, -1),
                ArrowRight: () => move(-PAN, 0, 1),
                ArrowUp: () => move(0, PAN, 0),
                ArrowDown: () => move(0, -PAN, 0),
                PageUp: () => go(index - 1),
                PageDown: () => go(index + 1),
                Home: () => go(0),
                End: () => go(count - 1),
                '+': () => usable?.zoomAt(undefined, usable.zoom * ZOOM_STEP, true),
                '=': () => usable?.zoomAt(undefined, usable.zoom * ZOOM_STEP, true),
                '-': () => {
                    usable?.zoomAt(undefined, usable.zoom / ZOOM_STEP, true);
                    usable?.settle();
                },
                '0': () => usable?.whole(true)
            };
            if (!Object.hasOwn(keys, event.key))
                return;
            if (keys[event.key]() !== false)
                event.preventDefault();
        }
        const off = [
            on(node, 'pointerdown', pointerdown),
            on(node, 'pointermove', pointermove),
            on(node, 'pointerup', pointerup),
            on(node, 'pointercancel', cancel),
            on(node, 'wheel', wheel, { passive: false }),
            on(node, 'keydown', keydown)
        ];
        return () => {
            forgetTap();
            for (const stop of off)
                stop();
        };
    };
}
