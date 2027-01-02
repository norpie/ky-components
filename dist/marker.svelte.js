/**
 * Where the one marker of a strip goes: the box of its chosen item, in the strip's own offsets,
 * so that a scaled or sliding ancestor doesn't change the figures. The strip has to be the items'
 * offset parent (`relative`).
 */
const measure = (item) => ({
    x: item.offsetLeft,
    y: item.offsetTop,
    width: item.offsetWidth,
    height: item.offsetHeight
});
const same = (a, b) => a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height;
/**
 * `chosen` selects the chosen item among the strip's children. `margin` is how far from the
 * strip's edges, in pixels, a revealed item is kept.
 */
export function createMarker(strip, chosen, margin = 0) {
    let box = $state.raw(null);
    // Plain copies, so that placing the marker from inside an effect doesn't make it depend on it.
    let placed;
    let marked;
    let stripWidth = 0;
    const find = (list) => list.querySelector(`:scope > ${chosen}`);
    /**
     * Scrolls the strip itself to an item, by default the chosen one. `scrollIntoView` would scroll
     * the page too.
     */
    function reveal(other) {
        const list = strip();
        const item = other ?? (list && find(list));
        if (!list || !item)
            return;
        const start = item.offsetLeft - margin;
        const end = item.offsetLeft + item.offsetWidth + margin - list.clientWidth;
        if (list.scrollLeft > start)
            list.scrollLeft = start;
        else if (list.scrollLeft < end)
            list.scrollLeft = end;
    }
    function place() {
        const list = strip();
        if (!list)
            return;
        const item = find(list);
        // A hidden strip has no sizes: the marker is placed afresh when it is shown.
        if (!item?.offsetWidth) {
            placed = marked = undefined;
            box = null;
            return;
        }
        const next = measure(item);
        const changed = item !== marked;
        const resized = list.clientWidth !== stripWidth;
        stripWidth = list.clientWidth;
        if (changed || !placed || !same(placed, next)) {
            // It slides only between two items that are where they were, so that after a reflow it
            // is never outside the content, where it would widen a scrolling strip.
            const moving = Boolean(changed && placed && marked?.isConnected && same(measure(marked), placed));
            placed = next;
            marked = item;
            box = { ...next, moving };
        }
        if (changed || resized)
            reveal();
    }
    $effect(() => {
        const list = strip();
        if (!list)
            return;
        const resize = new ResizeObserver(place);
        const observe = () => {
            resize.disconnect();
            resize.observe(list);
            for (const item of list.children) {
                if (!item.hasAttribute('data-marker'))
                    resize.observe(item);
            }
        };
        const mutation = new MutationObserver((records) => {
            // Observing anew for the marker itself would make the browser report a `ResizeObserver` loop.
            const items = records.some(({ addedNodes, removedNodes }) => [...addedNodes, ...removedNodes].some((node) => node instanceof HTMLElement && !node.hasAttribute('data-marker')));
            if (items)
                observe();
            place();
        });
        mutation.observe(list, {
            subtree: true,
            childList: true,
            attributes: true,
            attributeFilter: ['data-state']
        });
        // The first report of a `ResizeObserver` places it.
        observe();
        return () => {
            resize.disconnect();
            mutation.disconnect();
            placed = marked = undefined;
            box = null;
        };
    });
    return {
        get box() {
            return box;
        },
        reveal
    };
}
