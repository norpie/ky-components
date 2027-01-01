import { menuRow } from './MenuContent.svelte';
/** A key for each item's row. Svelte throws on a repeated key, and a host's values can repeat. */
export function rowKeys(items) {
    const seen = new Map();
    return items.map(({ value }) => {
        const earlier = seen.get(value) ?? 0;
        seen.set(value, earlier + 1);
        return `${earlier}:${value}`;
    });
}
/** A row of a picker's list: a menu's row, with the chosen one in the accent. */
export const choiceRow = [
    menuRow,
    'min-w-0',
    'not-data-disabled:data-selected:text-accent-ink not-data-disabled:data-highlighted:data-selected:text-accent-ink'
];
/**
 * For the sheet around a list. bits-ui picks the row a press ends on, so without this a drag from a
 * row would pick it, or the one it ends on.
 */
export function rowPress() {
    let start = null;
    const rowOf = (event) => event.target.closest('[role=option]');
    return {
        onpointerdowncapture(event) {
            start = { row: rowOf(event), x: event.clientX, y: event.clientY };
        },
        onpointerupcapture(event) {
            const row = rowOf(event);
            if (!row)
                return;
            const moved = start && Math.hypot(event.clientX - start.x, event.clientY - start.y) > 10;
            if (row !== start?.row || moved)
                event.stopPropagation();
        }
    };
}
/** Scrolls a sheet's list to the highlighted row, which bits-ui does only in a floating one. */
export function revealRow(listId) {
    requestAnimationFrame(() => document
        .getElementById(listId)
        ?.querySelector('[data-highlighted]')
        ?.scrollIntoView({ block: 'nearest' }));
}
/** Focuses a picker's field once a sheet has opened or closed. A touch never focused it. */
export function focusSoon(node) {
    // After a press that moves the focus itself, or a focus trap that is about to pause.
    setTimeout(() => node?.focus({ preventScroll: true }));
}
