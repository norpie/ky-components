/** Of a success and an info. */
const PASSING_DURATION = 5000;
// `setTimeout` fires at once for anything longer, so such a toast gets no timer and stays.
const LONGEST_TIMEOUT = 2 ** 31 - 1;
let nextId = 1;
// The list is changed from `list` and only assigned to `items`: reading state would make an effect that
// shows a toast run again for it, and returns the old value in an effect's cleanup. `items` is assigned
// first, so that in a `$derived`, where that throws, `list` is left alone.
let list = [];
let items = $state.raw([]);
const timers = {};
function start(id, timer) {
    timer.startedAt = Date.now();
    timer.handle = setTimeout(() => toast.dismiss(id), timer.remaining);
}
function add(kind, message, options = {}) {
    // Module state on a server is shared by every request, so a toast pushed during one
    // render would appear in the next one.
    if (typeof window === 'undefined')
        return -1;
    const id = nextId++;
    const item = { id, kind, message, title: options.title, action: options.action };
    list = items = [...list, item];
    const duration = options.duration ?? (kind === 'error' ? undefined : PASSING_DURATION);
    if (duration !== undefined && duration > 0 && duration <= LONGEST_TIMEOUT) {
        const timer = { handle: undefined, remaining: duration, startedAt: 0 };
        timers[id] = timer;
        start(id, timer);
    }
    return id;
}
/**
 * Shows a toast in the app's `Toaster`. `success` and `info`, which is for what is neither a success
 * nor a failure, dismiss themselves after five seconds, paused while the pointer or focus is on
 * them; `error` stays until dismissed. All three return the toast's id for `dismiss`. On the server
 * they do nothing and return -1.
 */
export const toast = {
    success: (message, options) => add('success', message, options),
    info: (message, options) => add('info', message, options),
    error: (message, options) => add('error', message, options),
    dismiss(id) {
        const timer = timers[id];
        if (timer)
            clearTimeout(timer.handle);
        delete timers[id];
        list = items = list.filter((item) => item.id !== id);
    }
};
/** Read by `Toaster`; not part of the package's public API. */
export function toasts() {
    return items;
}
/** Stops a toast's countdown, keeping the time it has left. */
export function pauseToast(id) {
    const timer = timers[id];
    if (!timer || timer.handle === undefined)
        return;
    clearTimeout(timer.handle);
    timer.handle = undefined;
    timer.remaining = Math.max(0, timer.remaining - (Date.now() - timer.startedAt));
}
export function resumeToast(id) {
    const timer = timers[id];
    if (!timer || timer.handle !== undefined)
        return;
    start(id, timer);
}
