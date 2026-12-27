/** How the back stack reaches the browser's history. */
export interface BackStackOptions {
	/**
	 * Adds an entry for the current address that carries `state`. A SvelteKit app passes Kit's own
	 * `pushState`, since Kit loses its place after a raw `history.pushState`:
	 * `(state) => pushState('', { ...page.state, ...state })`.
	 */
	push?: (state: Record<string, unknown>) => void;
	/** Goes back one entry. */
	back?: () => void;
}

interface Layer {
	close: () => void;
}

interface Navigation extends EventTarget {
	currentEntry: { index: number } | null;
}

const KEY = 'ky-overlay';

const layers: Layer[] = [];
let options: BackStackOptions = {};
let listening = false;
// The overlay entry last stood on: its depth, its address and its place in the history.
let top = { depth: 0, href: '', index: -1 };
// The place of the entry just left, where the browser has the Navigation API.
let leaving = -1;

const navigation = () => (window as { navigation?: Navigation }).navigation;
const place = () => navigation()?.currentEntry?.index ?? -1;

/** How many overlays the current history entry stands for. Routers keep a page's own state one level down. */
function depthHere(): number {
	const state: unknown = history.state;
	if (!state || typeof state !== 'object') return 0;
	for (const holder of [state, ...Object.values(state)]) {
		const depth = (holder as Record<string, unknown> | null)?.[KEY];
		if (typeof depth === 'number') return depth;
	}
	return 0;
}

function remember() {
	const depth = depthHere();
	if (depth > 0) top = { depth, href: location.href, index: place() };
}

function push() {
	const state = { [KEY]: layers.length };
	if (options.push) options.push(state);
	else history.pushState({ ...history.state, ...state }, '');
	remember();
}

function onpopstate() {
	const depth = depthHere();
	const left = top;
	const index = place();
	const wentBack =
		index >= 0 ? leaving === left.index && index === left.index - 1 : location.href === left.href;
	top = { depth, href: location.href, index };
	if (depth >= left.depth) return;

	if (layers.length > depth) {
		const closing = layers.slice(depth).reverse();
		for (const layer of closing) layer.close();
		// One that refused, such as a dialog busy with its action, is still there and needs its entry again.
		setTimeout(() => {
			if (layers.length > depthHere() && closing.some((layer) => layers.includes(layer))) push();
		});
	} else if (wentBack) {
		// The entry of an overlay that was closed some other way. The reader asked for the page before.
		(options.back ?? (() => history.back()))();
	}
}

/** Follows the history from now on, so that an entry left from before a reload is skipped too. */
export function listen() {
	if (listening || typeof window === 'undefined') return;
	listening = true;
	remember();
	window.addEventListener('popstate', onpopstate);
	navigation()?.addEventListener('currententrychange', (event) => {
		leaving = (event as Event & { from?: { index: number } }).from?.index ?? -1;
	});
}

/**
 * Makes the browser's or the phone's Back close the overlay on top instead of leaving the page. Sheets
 * and the phone drawer use it by themselves; an app's own overlay calls `backStack.open` when it opens.
 *
 * An overlay that closes some other way leaves its history entry behind for the next one. Going back
 * from it at once could undo a navigation that the same press started. A later Back skips it.
 */
export const backStack = {
	/** Sets how entries are added. Call it once, in the browser, before an overlay opens. */
	configure(next: BackStackOptions) {
		options = { ...options, ...next };
		listen();
	},
	/** Adds an overlay that is now open. `close` runs on Back. Call what it returns once it has closed. */
	open(close: () => void): () => void {
		listen();
		const layer = { close };
		layers.push(layer);
		if (depthHere() < layers.length) push();
		return () => {
			const at = layers.indexOf(layer);
			if (at >= 0) layers.splice(at, 1);
		};
	}
};
