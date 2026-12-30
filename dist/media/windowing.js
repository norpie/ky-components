/**
 * The items of a long list to have in the DOM: `from` up to but not `to`, and the focused one with
 * its neighbours, so that the focus stays when its item scrolls away and Tab goes on from it.
 */
export function rendered(count, from, to, focused) {
    const indices = [];
    const kept = focused === undefined ? [] : [focused - 1, focused, focused + 1].filter((i) => i < count);
    for (const i of kept)
        if (i >= 0 && i < from)
            indices.push(i);
    for (let i = Math.max(0, from); i < Math.min(count, to); i++)
        indices.push(i);
    for (const i of kept)
        if (i >= Math.max(from, to))
            indices.push(i);
    return indices;
}
/** A `key` for every index, also one whose item has none to give yet. */
export function keyed(key, index) {
    return key ? (key(index) ?? `index-${index}`) : index;
}
/** Where the focused item is now, which changes when items are put in or taken out before it. */
export function locate(count, key, focused) {
    if (!focused)
        return undefined;
    const { index, key: wanted } = focused;
    for (let distance = 0; distance < Math.max(count, index + 1); distance++) {
        for (const i of [index - distance, index + distance]) {
            if (i >= 0 && i < count && key(i) === wanted)
                return i;
        }
    }
    // Its key has changed, as when a placeholder is replaced by the item.
    return index < count ? index : undefined;
}
/** The handlers for a list whose items carry `data-index`: calls `set` with the focused one. */
export function trackFocus(set) {
    return {
        onfocusin(event) {
            const item = event.target.closest('[data-index]');
            set(item ? Number(item.dataset.index) : undefined);
        },
        onfocusout(event) {
            // Within the list `focusin` follows. A microtask would run before it, with nothing focused,
            // and drop the item that is about to take the focus.
            const list = event.currentTarget;
            if (list.contains(event.relatedTarget))
                return;
            // The window losing the focus leaves it on the element, which is only known afterwards.
            queueMicrotask(() => {
                if (!list.contains(document.activeElement))
                    set(undefined);
            });
        }
    };
}
