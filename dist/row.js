// What `Tr` and `RowItem` share: the states of a row, pressing it and linking to it.
import { untrack } from 'svelte';
import { prefersReducedMotion } from 'svelte/motion';
import { cn } from './cn.js';
/** How long a linked row stays tinted, and how long the tint takes to go. */
const LIT = 3000;
const FADE = 240;
const CONTROLS = 'a, button, input, select, textarea, label, summary, [contenteditable], [role="button"], ' +
    '[role="checkbox"], [role="switch"], [role="menuitem"], [tabindex]';
export function rowClass(state) {
    return cn(
    // `data-linked` is set by `linkedRow`, and wins over the two below.
    'data-[linked=fading]:transition-[background-color] data-[linked=fading]:duration-slow data-[linked=lit]:bg-row-linked', state.selected ? 'bg-row-selected' : state.hover && 'hover:bg-chrome', state.pressable && 'cursor-pointer', 'focus-visible:rounded-control focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus', 
    // The ring of the pressed link, drawn round the row in place of its own.
    'data-ringed:rounded-control data-ringed:outline-2 data-ringed:-outline-offset-2 data-ringed:outline-focus data-ringed:outline-solid [&_[data-row-link]]:outline-hidden!');
}
/** Scrolls the row to the middle, focuses it and tints it for a while. It needs a `tabindex`. */
export function linkedRow(linked) {
    return (row) => {
        if (!linked)
            return;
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
const passedOn = new WeakSet();
export function isPassedOn(event) {
    return passedOn.has(event);
}
/** Passes a press on the row, away from its controls, on to its first link with the modifiers. */
export function pressRow(event) {
    const row = event.currentTarget;
    const target = event.target;
    if (event.defaultPrevented || event.button !== 0 || passedOn.has(event))
        return;
    const control = target.closest(CONTROLS);
    if (control && control !== row && row.contains(control))
        return;
    const selection = getSelection();
    if (selection && !selection.isCollapsed && selection.containsNode(row, true))
        return;
    const link = row.querySelector('a[href]');
    if (!link)
        return;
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
    link.dispatchEvent(click);
}
/** For `onfocusin` of a pressable row: a ring on its first link is drawn round the row. */
export function ringRow(event) {
    const row = event.currentTarget;
    const link = row.querySelector('a[href]');
    if (!link || event.target !== link || !link.matches(':focus-visible'))
        return;
    link.setAttribute('data-row-link', '');
    row.dataset.ringed = '';
}
/** For its `onfocusout`. */
export function unringRow(event) {
    delete event.currentTarget.dataset.ringed;
}
