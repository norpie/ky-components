/** Moving the focus by where things are on the screen, as a TV's arrow keys do. */

import { flushSync } from 'svelte';

export type Arrow = 'ArrowUp' | 'ArrowDown' | 'ArrowLeft' | 'ArrowRight';

export const isArrow = (key: string): key is Arrow =>
	key === 'ArrowUp' || key === 'ArrowDown' || key === 'ArrowLeft' || key === 'ArrowRight';

export const isBack = (key: string) =>
	key === 'Escape' || key === 'Backspace' || key === 'GoBack' || key === 'BrowserBack';

const focusable =
	'a[href], button, input, select, textarea, summary, [contenteditable="true"], [tabindex]';

/** Whether the focus can be put on `element`, inside `within`. */
function usable(within: Element, element: HTMLElement | undefined): element is HTMLElement {
	return (
		!!element &&
		within.contains(element) &&
		element.matches(focusable) &&
		element.tabIndex >= 0 &&
		!element.matches(':disabled') &&
		!element.closest('[inert]') &&
		element.checkVisibility({ visibilityProperty: true })
	);
}

function items(within: Element): HTMLElement[] {
	return [...within.querySelectorAll<HTMLElement>(focusable)].filter((element) =>
		usable(within, element)
	);
}

/** What the scrollers that `from` is outside of leave to see of `element`'s `rect`. */
function cut(element: Element, rect: DOMRect, from: Element): DOMRect | undefined {
	let { left, top, right, bottom } = rect;
	for (let node = element.parentElement; node && !node.contains(from); node = node.parentElement) {
		const { overflowX, overflowY } = getComputedStyle(node);
		if (overflowX === 'visible' && overflowY === 'visible') continue;
		const own = node.getBoundingClientRect();
		left = Math.max(left, own.left);
		right = Math.min(right, own.right);
		top = Math.max(top, own.top);
		bottom = Math.min(bottom, own.bottom);
	}
	if (right - left <= 1 || bottom - top <= 1) return undefined;
	return new DOMRect(left, top, right - left, bottom - top);
}

/** A row's or a bar's current item. */
function currentOf(row: Element): HTMLElement | undefined {
	return items(row).find((element) =>
		element.matches('[aria-current]:not([aria-current="false"]), [aria-pressed="true"]')
	);
}

// What has one Tab stop for the whole of it, such as a `JumpBar`, is as large as the whole.
const box = (element: Element) =>
	(element.closest('[data-tv-stretch]') ?? element).getBoundingClientRect();

interface Candidate {
	element: HTMLElement;
	rect: DOMRect;
	/** The room between the two, in the direction moved. */
	along: number;
	/** How far apart they are sideways to it. */
	across: number;
	centre: number;
}

const apart = (a0: number, a1: number, b0: number, b1: number) => Math.max(0, b0 - a1, a0 - b1);

function ahead(source: Element, elements: HTMLElement[], key: Arrow): Candidate[] {
	const vertical = key === 'ArrowUp' || key === 'ArrowDown';
	const forward = key === 'ArrowDown' || key === 'ArrowRight';
	const middle = (rect: DOMRect) =>
		vertical ? rect.left + rect.width / 2 : rect.top + rect.height / 2;
	const from = box(source);
	return elements.flatMap((element) => {
		const rect = cut(element, box(element), source);
		if (!rect) return [];
		let along: number;
		if (vertical) {
			along = forward ? rect.top - from.bottom : from.top - rect.bottom;
			// Wholly beyond: what lies on the item, such as a card's menu, is left and right of it.
			if (along < -4) return [];
		} else {
			const by = rect.left + rect.width / 2 - from.left - from.width / 2;
			if (forward ? by <= 1 : by >= -1) return [];
			along = forward ? rect.left - from.right : from.left - rect.right;
		}
		return {
			element,
			rect,
			along: Math.max(0, along),
			across: vertical
				? apart(from.left, from.right, rect.left, rect.right)
				: apart(from.top, from.bottom, rect.top, rect.bottom),
			centre: Math.abs(middle(from) - middle(rect))
		};
	});
}

/** Up and down: the nearest line of items, and on it the one most nearly overhead. */
function nextLine(candidates: Candidate[], key: Arrow): HTMLElement | undefined {
	if (!candidates.length) return undefined;
	const nearest = candidates.reduce((a, b) => (b.along < a.along ? b : a)).rect;
	return candidates
		.filter(({ rect }) =>
			key === 'ArrowDown' ? rect.top < nearest.bottom : rect.bottom > nearest.top
		)
		.sort((a, b) => a.across - b.across || a.centre - b.centre)[0].element;
}

/** Left and right: the nearest at the same height, and in a menu else the nearest at all. */
function beside(candidates: Candidate[], anywhere: boolean): HTMLElement | undefined {
	const level = candidates.filter(({ across }) => across === 0);
	if (level.length)
		return level.sort((a, b) => a.along - b.along || a.centre - b.centre)[0].element;
	if (!anywhere) return undefined;
	return candidates.sort((a, b) => a.along + 2 * a.across - (b.along + 2 * b.across))[0]?.element;
}

function scrollers(element: Element): Element[] {
	const found = [];
	for (let node = element.parentElement; node; node = node.parentElement) {
		if (node.scrollHeight > node.clientHeight || node.scrollWidth > node.clientWidth) {
			found.push(node);
		}
	}
	return found;
}

function inView(element: Element): boolean {
	const rect = element.getBoundingClientRect();
	return scrollers(element).every((node) => {
		if (node === document.documentElement || node === document.body) return true;
		const own = node.getBoundingClientRect();
		return (
			rect.top >= own.top - 1 &&
			rect.bottom <= own.bottom + 1 &&
			rect.left >= own.left - 1 &&
			rect.right <= own.right + 1
		);
	});
}

/**
 * Lets `Shelf` and `VirtualGrid` draw what is around the focused item now. A scroll is otherwise
 * heard a frame later, and a key that repeats can be faster.
 */
function draw(element: HTMLElement) {
	if (!inView(element)) {
		element.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' });
	}
	for (const node of scrollers(element)) node.dispatchEvent(new Event('scroll'));
	flushSync();
}

export function focusOn(element: HTMLElement, atOnce: boolean) {
	element.focus({ preventScroll: true });
	const still = atOnce || matchMedia('(prefers-reduced-motion: reduce)').matches;
	element.scrollIntoView({
		block: element.closest('[role="dialog"], [data-tv-bar]') ? 'nearest' : 'center',
		inline: 'nearest',
		behavior: still ? 'instant' : 'smooth'
	});
}

/** Where the focus starts: what is marked `data-tv-start`, else the first thing under the bar. */
export function startOf(screen: Element): HTMLElement | undefined {
	const all = items(screen);
	return (
		all.find((element) => element.hasAttribute('data-tv-start')) ??
		all.find((element) => !element.closest('[data-tv-bar]')) ??
		all[0]
	);
}

export function barItem(screen: Element): HTMLElement | undefined {
	const bar = screen.querySelector('[data-tv-bar]');
	return bar ? (currentOf(bar) ?? items(bar)[0]) : undefined;
}

/**
 * Where the focus goes back to under the bar: `last`, or, when that can't take it any more, what
 * is nearest to where it was.
 */
export function resume(screen: Element, last: HTMLElement | undefined): HTMLElement | undefined {
	if (usable(screen, last)) return last;
	if (!last || !screen.contains(last)) return startOf(screen);
	let boxed: Element = last;
	while (!boxed.getClientRects().length && boxed.parentElement) boxed = boxed.parentElement;
	const was = boxed.getBoundingClientRect();
	const distance = (rect: DOMRect) =>
		Math.hypot(
			apart(was.left, was.right, rect.left, rect.right),
			apart(was.top, was.bottom, rect.top, rect.bottom)
		);
	const centres = (rect: DOMRect) =>
		Math.hypot(
			rect.left + rect.width / 2 - was.left - was.width / 2,
			rect.top + rect.height / 2 - was.top - was.height / 2
		);
	const near = items(screen).flatMap((element) => {
		if (element.closest('[data-tv-bar]')) return [];
		const rect = cut(element, box(element), boxed);
		return rect ? { element, rect } : [];
	});
	near.sort((a, b) => distance(a.rect) - distance(b.rect) || centres(a.rect) - centres(b.rect));
	return near[0]?.element ?? startOf(screen);
}

/**
 * Where an arrow key takes the focus from `from`, if anywhere. `last` is where it was under the
 * bar.
 */
export function move(
	screen: HTMLElement,
	from: HTMLElement,
	key: Arrow,
	last: HTMLElement | undefined
): HTMLElement | undefined {
	const dialog = from.closest<HTMLElement>('[role="dialog"]');
	const bar = dialog ? null : from.closest('[data-tv-bar]');
	// The bar doesn't scroll, and what is under it stays as the reader left it.
	if (!bar) draw(from);

	const layer = dialog ?? screen;
	const all = items(layer).filter((element) => element !== from);
	const vertical = key === 'ArrowUp' || key === 'ArrowDown';
	const row = from.closest('[data-tv-row]');

	if (!vertical) {
		const within = row ?? bar;
		const pool = within ? all.filter((element) => within.contains(element)) : all;
		return beside(ahead(from, pool, key), !!dialog);
	}

	if (bar) return key === 'ArrowUp' ? undefined : resume(screen, last);

	// A grid's next row comes before whatever lies beyond the grid.
	const grid = from.closest('[data-tv-grid]');
	const inGrid = grid && all.filter((element) => grid.contains(element));
	let next = inGrid ? nextLine(ahead(from, inGrid, key), key) : undefined;

	next ??= nextLine(
		ahead(
			from,
			all.filter((element) => !row?.contains(element) && !element.closest('[data-tv-bar]')),
			key
		),
		key
	);
	if (!next) return key === 'ArrowUp' && !dialog ? barItem(screen) : undefined;

	const group = next.closest('[data-tv-first]');
	if (group && !group.contains(from)) return items(group)[0] ?? next;

	const entered = next.closest('[data-tv-row="current"]');
	return (entered && !entered.contains(from) && currentOf(entered)) || next;
}
