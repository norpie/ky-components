export interface ToastOptions {
	/** A bold line above the message, such as "Order refused" above the API's error. */
	title?: string;
	/** Milliseconds before the toast dismisses itself. Success defaults to 5000; an error has no timeout. */
	duration?: number;
	/**
	 * A button after the message, such as "Undo", which also dismisses the toast. The toast still times
	 * out, and a reader with a screen reader or a keyboard may not reach it before that, so it can't be
	 * the only way to do this. A longer `duration` gives more time.
	 */
	action?: { label: string; onclick: () => void };
}

export type ToastKind = 'success' | 'error';

export interface ToastItem {
	id: number;
	kind: ToastKind;
	message: string;
	title?: string;
	action?: ToastOptions['action'];
}

const SUCCESS_DURATION = 5000;

// `setTimeout` fires at once for anything longer, so such a toast gets no timer and stays.
const LONGEST_TIMEOUT = 2 ** 31 - 1;

let nextId = 1;
let items = $state<ToastItem[]>([]);

interface Timer {
	handle: ReturnType<typeof setTimeout> | undefined;
	remaining: number;
	startedAt: number;
}

const timers: Record<number, Timer | undefined> = {};

function start(id: number, timer: Timer) {
	timer.startedAt = Date.now();
	timer.handle = setTimeout(() => toast.dismiss(id), timer.remaining);
}

function add(kind: ToastKind, message: string, options: ToastOptions = {}): number {
	// Module state on a server is shared by every request, so a toast pushed during one
	// render would appear in the next one.
	if (typeof window === 'undefined') return -1;
	const id = nextId++;
	items.push({ id, kind, message, title: options.title, action: options.action });
	const duration = options.duration ?? (kind === 'success' ? SUCCESS_DURATION : undefined);
	if (duration !== undefined && duration > 0 && duration <= LONGEST_TIMEOUT) {
		const timer: Timer = { handle: undefined, remaining: duration, startedAt: 0 };
		timers[id] = timer;
		start(id, timer);
	}
	return id;
}

/**
 * Shows a toast in the app's `Toaster`. `success` dismisses itself after five seconds, paused while
 * the pointer or focus is on it; `error` stays until dismissed. Both return the toast's id for
 * `dismiss`. On the server they do nothing and return -1.
 */
export const toast = {
	success: (message: string, options?: ToastOptions) => add('success', message, options),
	error: (message: string, options?: ToastOptions) => add('error', message, options),
	dismiss(id: number) {
		const timer = timers[id];
		if (timer) clearTimeout(timer.handle);
		delete timers[id];
		items = items.filter((item) => item.id !== id);
	}
};

/** Read by `Toaster`; not part of the package's public API. */
export function toasts(): readonly ToastItem[] {
	return items;
}

/** Stops a toast's countdown, keeping the time it has left. */
export function pauseToast(id: number) {
	const timer = timers[id];
	if (!timer || timer.handle === undefined) return;
	clearTimeout(timer.handle);
	timer.handle = undefined;
	timer.remaining = Math.max(0, timer.remaining - (Date.now() - timer.startedAt));
}

export function resumeToast(id: number) {
	const timer = timers[id];
	if (!timer || timer.handle !== undefined) return;
	start(id, timer);
}
