/**
 * Reports whether an element is drawn, at once and when that changes: an ancestor may hide it by
 * `visibility`, as `SplitView` does with the pane the reader isn't on, and it keeps its size then.
 */
export declare function watchDrawn(element: HTMLElement, report: (drawn: boolean) => void): () => void;
/** Counts a bar that is showing until the returned function is called. Usable as an attachment. */
export declare function trackBottomBar(bar: HTMLElement): () => void;
