/**
 * Where to come back to in `node`: its `scrollTop`, or the target of a `restoreScroll` that has
 * not got there. Save this and not `scrollTop`, which is short of the place while the content is. A
 * target that was given up still counts while the position and the content's height are as they
 * were then, as after a press on a link. 0 without a node.
 */
export declare function scrollPlace(node: HTMLElement | null | undefined): number;
/**
 * Scrolls `node` to `top` at once. If the content is still too short for that, as on a page that
 * fetches its rows after mounting, it scrolls again as the content changes, until `top` is reached,
 * the reader takes over (a wheel turn or a touch on the node, or a pointer press or a key anywhere
 * in its document; a modifier alone doesn't count), 10 seconds pass, or it is called again for the
 * same node. Does nothing without a node.
 */
export declare function restoreScroll(node: HTMLElement | null | undefined, top: number): void;
