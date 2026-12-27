import { untrack } from 'svelte';

/** How the back stack reaches the browser's history. */
export interface BackStackOptions {
	/**
	 * Adds an entry for the current address that carries `state`, and may take a moment to. A SvelteKit
	 * app passes Kit's own function, since Kit loses its place after a raw `history.pushState`:
	 * `(state) => goto('', { shallow: true, state: { ...page.state, ...state } })`, or before Kit 3
	 * `(state) => pushState('', { ...page.state, ...state })`.
	 */
	push?: (state: Record<string, unknown>) => unknown;
	/** Goes back one entry. */
	back?: () => void;
}

interface Layer {
	close: () => void;
	/** Where the page was scrolled to when it opened. */
	x: number;
	y: number;
	/** How often it has stayed open when Back asked it to close. */
	refused: number;
}

interface Navigation extends EventTarget {
	currentEntry: { index: number; key: string } | null;
}

/**
 * How long Back waits for an overlay to close before it gives it its entry back. An app may answer
 * `close` with a `history.back()` of its own, which takes a few frames to arrive, and an entry added
 * before it has would send it to the wrong place.
 */
const PATIENCE = 300;
/** An overlay that never closes lets the reader leave the page after this many. */
const REFUSALS = 3;

const layers: Layer[] = [];
let options: BackStackOptions = {};
let listening = false;
// The depth of an entry asked for and not there yet.
let coming = 0;
// The overlay entry last stood on: its depth, its address and its place in the history.
let top = { depth: 0, href: '', path: '', index: -1 };
// The place of the entry just left, where the browser has the Navigation API.
let leaving = -1;

const navigation = () => (window as { navigation?: Navigation }).navigation;
const place = () => navigation()?.currentEntry?.index ?? -1;

// The depth of the entries seen, by the browser's own key for them. An app that replaces the state of
// an overlay's entry, as to keep a filter in the address, takes our mark away and leaves the key.
const seen = new Map<string, { depth: number; path: string }>();

function seenHere(): number {
	const entry = seen.get(navigation()?.currentEntry?.key ?? '');
	return entry?.path === location.pathname ? entry.depth : 0;
}

/**
 * How many overlays the current history entry stands for. The number is in the key, and the key is
 * looked for in the state as text, because routers nest a page's own state or store it as a string.
 */
function depthHere(): number {
	let text: string;
	try {
		text = JSON.stringify(history.state) ?? '';
	} catch {
		return seenHere();
	}
	return Math.max(
		seenHere(),
		...[...text.matchAll(/ky-overlay-(\d+)/g)].map((match) => Number(match[1]))
	);
}

function remember() {
	const depth = depthHere();
	if (depth === 0) return;
	top = { depth, href: location.href, path: location.pathname, index: place() };
	const key = navigation()?.currentEntry?.key;
	if (key) seen.set(key, { depth, path: location.pathname });
}

function push() {
	const depth = layers.length;
	const state = { [`ky-overlay-${depth}`]: true };
	coming = depth;
	const arrived = () => {
		if (coming === depth) coming = 0;
		remember();
	};
	// The host's function may read reactive state, which the effect that opens an overlay must not follow.
	const add = () => history.pushState({ ...history.state, ...state }, '');
	let pushed: unknown;
	try {
		pushed = untrack(() => (options.push ? options.push(state) : add()));
	} catch {
		// Kit 2's `pushState` throws while the page is starting, after it has added the entry.
		if (depthHere() < depth) add();
	}
	if (pushed instanceof Promise) pushed.then(arrived, arrived);
	else arrived();
}

function onpopstate() {
	const depth = depthHere();
	const left = top;
	const index = place();
	const wentBack =
		index >= 0 ? leaving === left.index && index === left.index - 1 : location.href === left.href;
	top = { depth, href: location.href, path: location.pathname, index };
	if (depth >= left.depth) return;

	if (layers.length > depth) {
		const closing = layers.slice(depth).reverse();
		const { x, y } = closing[closing.length - 1];
		for (const layer of closing) layer.close();
		// The entry may be from an overlay that was opened elsewhere on the page, and the browser restores
		// the place it was left at.
		if (wentBack && location.pathname === left.path) {
			requestAnimationFrame(() => scrollTo({ left: x, top: y, behavior: 'instant' }));
		}
		// One that refused, such as a dialog busy with its action, is still there and needs its entry again.
		setTimeout(() => {
			const open = closing.filter((layer) => layers.includes(layer));
			if (open.length === 0 || layers.length <= Math.max(depthHere(), coming)) return;
			for (const layer of open) layer.refused++;
			if (open.every((layer) => layer.refused <= REFUSALS)) push();
		}, PATIENCE);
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
 *
 * An overlay that is open because of an entry the app added itself, as with SvelteKit's shallow routing,
 * already closes on Back: pass it `history={false}`.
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
		const layer = { close, x: scrollX, y: scrollY, refused: 0 };
		layers.push(layer);
		if (Math.max(depthHere(), coming) < layers.length) push();
		return () => {
			const at = layers.indexOf(layer);
			if (at >= 0) layers.splice(at, 1);
		};
	}
};
