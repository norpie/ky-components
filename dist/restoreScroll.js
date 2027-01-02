const unreached = new WeakMap();
const LIMIT = 10_000;
const MODIFIERS = ['Shift', 'Control', 'Alt', 'AltGraph', 'Meta'];
/**
 * Where to come back to in `node`: its `scrollTop`, or the target of a `restoreScroll` that has
 * not got there. Save this and not `scrollTop`, which is short of the place while the content is. A
 * target that was given up still counts while the position and the content's height are as they
 * were then, as after a press on a link. 0 without a node.
 */
export function scrollPlace(node) {
    if (!node)
        return 0;
    const restore = unreached.get(node);
    if (!restore)
        return node.scrollTop;
    const { top, gaveUp } = restore;
    const moved = gaveUp && (node.scrollTop !== gaveUp.at || node.scrollHeight !== gaveUp.height);
    return moved ? node.scrollTop : top;
}
/**
 * Scrolls `node` to `top` at once. If the content is still too short for that, as on a page that
 * fetches its rows after mounting, it scrolls again as the content changes, until `top` is reached,
 * the reader takes over (a wheel turn or a touch on the node, or a pointer press or a key anywhere
 * in its document; a modifier alone doesn't count), 10 seconds pass, or it is called again for the
 * same node. Does nothing without a node.
 */
export function restoreScroll(node, top) {
    if (!node)
        return;
    unreached.get(node)?.stop();
    unreached.delete(node);
    // A zoomed window has fractional scroll positions, and a `column-reverse` scroller negative ones.
    function reach(target) {
        target.scrollTo({ top, behavior: 'instant' });
        return Math.abs(target.scrollTop - top) <= 1;
    }
    if (reach(node))
        return;
    const page = node.ownerDocument;
    function stop() {
        clearTimeout(timer);
        sizes.disconnect();
        changes.disconnect();
        node.removeEventListener('wheel', input, true);
        node.removeEventListener('touchstart', input, true);
        page.removeEventListener('pointerdown', input, true);
        page.removeEventListener('keydown', input, true);
    }
    function giveUp() {
        stop();
        restore.gaveUp = { at: node.scrollTop, height: node.scrollHeight };
    }
    function input(event) {
        if (event.type === 'keydown' && MODIFIERS.includes(event.key))
            return;
        if (event.type === 'wheel' && event.deltaY === 0)
            return;
        giveUp();
    }
    function retry() {
        if (!reach(node))
            return;
        stop();
        unreached.delete(node);
    }
    const sizes = new ResizeObserver(retry);
    const watch = (child) => sizes.observe(child, { box: 'border-box' });
    // The whole subtree, since a child of fixed height or with `display: contents` keeps its size.
    const changes = new MutationObserver((records) => {
        for (const { target, addedNodes, removedNodes } of records) {
            if (target !== node)
                continue;
            for (const child of removedNodes)
                if (child instanceof Element)
                    sizes.unobserve(child);
            for (const child of addedNodes) {
                if (child instanceof Element && child.parentNode === node)
                    watch(child);
            }
        }
        retry();
    });
    for (const child of node.children)
        watch(child);
    changes.observe(node, { childList: true, subtree: true });
    const listening = { capture: true, passive: true };
    node.addEventListener('wheel', input, listening);
    node.addEventListener('touchstart', input, listening);
    // On the document: a press or a key outside the node is the reader's too.
    page.addEventListener('pointerdown', input, listening);
    page.addEventListener('keydown', input, true);
    const timer = setTimeout(giveUp, LIMIT);
    const restore = { top, stop };
    unreached.set(node, restore);
}
