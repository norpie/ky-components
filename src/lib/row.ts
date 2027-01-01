// What `Tr` and `RowItem` share: the states of a row, pressing it and linking to it. A `Panel` that
// is a link is pressed and ringed the same way.
import { untrack } from 'svelte';
import type { Attachment } from 'svelte/attachments';
import { prefersReducedMotion } from 'svelte/motion';
import { cn } from './cn.js';

/** How long a linked row stays tinted, and how long the tint takes to go. */
const LIT = 3000;
const FADE = 240;

const CONTROLS =
	'a, button, input, select, textarea, label, summary, [contenteditable], [role="button"], ' +
	'[role="checkbox"], [role="switch"], [role="menuitem"], [tabindex]';

export function rowClass(state: { selected: boolean; pressable: boolean; hover: boolean }): string {
	return cn(
		// `data-linked` is set by `linkedRow`, and wins over the two below.
		'data-[linked=fading]:transition-[background-color] data-[linked=fading]:duration-slow data-[linked=lit]:bg-row-linked',
		state.selected ? 'bg-row-selected' : state.hover && 'hover:bg-chrome',
		state.pressable && 'cursor-pointer',
		'focus-visible:rounded-control focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus',
		// The ring of the pressed link, drawn round the row in place of its own.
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

/**
 * Passes a press on the row, away from its controls, on to its link with the modifiers: the first
 * one that `selector` matches.
 */
export function pressRow(event: MouseEvent, selector = 'a[href]'): void {
	const row = event.currentTarget as HTMLElement;
	const target = event.target as Element;
	if (event.defaultPrevented || event.button !== 0 || passedOn.has(event) || taken.has(event)) {
		return;
	}
	if (inControl(row, target)) return;
	// A click from a key or a script has no `detail`, and whatever press is noted is an earlier one.
	const start = event.detail > 0 ? began.get(row) : undefined;
	if (start && inControl(row, start)) return;

	const selection = getSelection();
	if (selection && !selection.isCollapsed && selection.containsNode(row, true)) return;

	const link = row.querySelector<HTMLAnchorElement>(selector);
	if (!link) return;

	const click = new MouseEvent('click', {
		bubbles: true,
		cancelable: true,
		composed: true,
		view: window,
		ctrlKey: event.ctrlKey,
		metaKey: event.metaKey,
		shiftKey: event.shiftKey,
		altKey: event.altKey
	});
	passedOn.add(click);
	taken.add(event);
	link.dispatchEvent(click);
}

/** For `onfocusin` of a pressable row: a ring on its link is drawn round the row. */
export function ringRow(event: FocusEvent, selector = 'a[href]'): void {
	const row = event.currentTarget as HTMLElement;
	const link = row.querySelector(selector);
	if (!link || event.target !== link || !link.matches(':focus-visible')) return;
	link.setAttribute('data-row-link', '');
	row.dataset.ringed = '';
}

/** For its `onfocusout`. */
export function unringRow(event: FocusEvent): void {
	delete (event.currentTarget as HTMLElement).dataset.ringed;
}
