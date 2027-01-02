// What `Tr` and `RowItem` share: the states of a row, pressing it and linking to it. A `Panel` that
// is a link is pressed and ringed the same way. A row without a link can have a button in its place.
import { untrack } from 'svelte';
import type { Attachment } from 'svelte/attachments';
import { prefersReducedMotion } from 'svelte/motion';
import { cn } from './cn.js';

/** How long a linked row stays tinted, and how long the tint takes to go. */
const LIT = 3000;
const FADE = 240;

const CONTROLS =
	'a, button, input, select, textarea, label, summary, [contenteditable], [role="button"], ' +
	'[role="checkbox"], [role="switch"], [role="menuitem"], [tabindex]:not([data-focus-for-now])';

export function rowClass(state: { selected: boolean; pressable: boolean; hover: boolean }): string {
	return cn(
		// `data-linked` is set by `linkedRow`, and wins over the two below.
		'data-[linked=fading]:transition-[background-color] data-[linked=fading]:duration-slow data-[linked=lit]:bg-row-linked',
		state.selected ? 'bg-row-selected' : state.hover && 'hover:bg-chrome',
		state.pressable && 'cursor-pointer',
		'focus-visible:rounded-control focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus',
		// The ring of the pressed link or button, drawn round the row in place of its own.
		'data-ringed:rounded-control data-ringed:outline-2 data-ringed:-outline-offset-2 data-ringed:outline-focus data-ringed:outline-solid [&_[data-row-link]]:outline-hidden!'
	);
}

/** Scrolls the row to the middle, focuses it and tints it for a while. It needs a `tabindex`. */
export function linkedRow(linked: boolean): Attachment<HTMLElement> {
	return (row) => {
		if (!linked) return;
		row.scrollIntoView({
			block: 'center',
			behavior: untrack(() => prefersReducedMotion.current) ? 'instant' : 'smooth'
		});
		row.focus({ preventScroll: true });
		row.dataset.linked = 'lit';

		let timer = setTimeout(() => {
			row.dataset.linked = 'fading';
			timer = setTimeout(() => delete row.dataset.linked, FADE);
		}, LIT);

		return () => {
			clearTimeout(timer);
			delete row.dataset.linked;
		};
	};
}

/** The clicks `pressRow` makes, so that a row doesn't report them to its caller a second time. */
const passedOn = new WeakSet<Event>();

export function isPassedOn(event: Event): boolean {
	return passedOn.has(event);
}

/** The presses that a row inside has passed on, which the ones around it leave to it. */
const taken = new WeakSet<Event>();

/** Where the last pointer press on a row began. */
const began = new WeakMap<Element, Element>();

/**
 * For a row that `pressRow` is called for. A press that began on a control and was released
 * elsewhere in the row gives a click on an element around both.
 */
export const trackPress: Attachment<HTMLElement> = (row) => {
	const note = (event: Event) => void began.set(row, event.target as Element);
	row.addEventListener('pointerdown', note, true);
	return () => row.removeEventListener('pointerdown', note, true);
};

function inControl(row: Element, element: Element): boolean {
	const control = element.closest(CONTROLS);
	return !!control && control !== row && row.contains(control);
}

/** Firefox selects a table cell on Ctrl-click, as one range around the cell. */
function isCellSelection(selection: Selection, target: Element): boolean {
	const cell = target.closest('td, th');
	if (!cell || selection.rangeCount !== 1) return false;
	const { startContainer, startOffset, endContainer, endOffset } = selection.getRangeAt(0);
	return (
		startContainer === cell.parentNode &&
		endContainer === cell.parentNode &&
		endOffset === startOffset + 1 &&
		startContainer.childNodes[startOffset] === cell
	);
}

/**
 * The link or button that a press on `target` is passed on to: none from a control or over selected
 * text.
 */
function pressedLinkOrButton(row: Element, target: Element, selector: string): HTMLElement | null {
	if (inControl(row, target)) return null;
	const selection = getSelection();
	if (selection && !selection.isCollapsed && selection.containsNode(row, true)) {
		if (!isCellSelection(selection, target)) return null;
		selection.removeAllRanges();
	}
	return row.querySelector<HTMLElement>(selector);
}

/**
 * For `onmousedown`: a middle press for `pressRow` doesn't start autoscroll. Text selected in the
 * row doesn't count here: the press would clear it, and `pressRow` would then not see it.
 */
export function holdMiddle(event: MouseEvent, selector = 'a[href]'): void {
	const row = event.currentTarget as HTMLElement;
	if (event.button !== 1 || inControl(row, event.target as Element)) return;
	if (row.querySelector(selector)) event.preventDefault();
}

/**
 * Passes a press on the row, away from its controls, on to its link or button with the modifiers:
 * the first one that `selector` matches. For `onclick` and `onauxclick`, where a middle-click on a
 * link is passed on as one that opens a new tab.
 */
export function pressRow(event: MouseEvent, selector = 'a[href]'): void {
	const row = event.currentTarget as HTMLElement;
	const target = event.target as Element;
	const middle = event.type === 'auxclick';
	if (event.defaultPrevented || event.button !== (middle ? 1 : 0)) return;
	if (passedOn.has(event) || taken.has(event)) return;
	// A click from a key or a script has no `detail`, and whatever press is noted is an earlier one.
	const start = event.detail > 0 ? began.get(row) : undefined;
	if (start && inControl(row, start)) return;

	const pressed = pressedLinkOrButton(row, target, selector);
	// A dispatched click runs a disabled button's handlers.
	if (!pressed || pressed.matches(':disabled')) return;

	const click = new MouseEvent('click', {
		bubbles: true,
		cancelable: true,
		composed: true,
		view: window,
		ctrlKey: middle || event.ctrlKey,
		metaKey: middle || event.metaKey,
		shiftKey: event.shiftKey,
		altKey: event.altKey
	});
	passedOn.add(click);
	taken.add(event);
	// As its own press would, so that a dialog it opens gives the focus back to it.
	if (pressed instanceof HTMLButtonElement) {
		pressed.focus({ preventScroll: true, focusVisible: false });
	}
	pressed.dispatchEvent(click);
}

/** For `onfocusin` of a pressable row: a ring on its link or button is drawn round the row. */
export function ringRow(event: FocusEvent, selector = 'a[href]'): void {
	const row = event.currentTarget as HTMLElement;
	const pressed = row.querySelector(selector);
	if (!pressed || event.target !== pressed || !pressed.matches(':focus-visible')) return;
	pressed.setAttribute('data-row-link', '');
	row.dataset.ringed = '';

	// Firefox reports no `focusout` for a focused element that is taken out of the page.
	const removal = new MutationObserver(() => {
		if (!row.contains(pressed)) delete row.dataset.ringed;
	});
	removal.observe(row, { childList: true, subtree: true });
	row.addEventListener('focusin', () => removal.disconnect(), { once: true });
	row.addEventListener('focusout', () => removal.disconnect(), { once: true });
}

/** For its `onfocusout`. */
export function unringRow(event: FocusEvent): void {
	delete (event.currentTarget as HTMLElement).dataset.ringed;
}
