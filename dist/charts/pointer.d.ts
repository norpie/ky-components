/**
 * How a chart is read by pointer. A mouse reads while it is over the chart; what a finger or pen
 * read stays until a press outside. The element the events go on needs
 * `touch-pan-y touch-pinch-zoom`, so that a vertical drag still scrolls the page.
 */
export declare function pointerReader(read: (event: PointerEvent) => void, hide: () => void): {
    events: {
        onpointerdown: (event: PointerEvent) => void;
        onpointermove: (event: PointerEvent) => void;
        onpointerleave: (event: PointerEvent) => void;
        onpointercancel: () => void;
    };
    /** For `svelte:document`, in the capture phase. */
    pressOutside(event: PointerEvent): void;
};
/** How far over the pointer a tooltip stands, so that a finger or pen doesn't cover it. */
export declare const tipAbove: (event: PointerEvent) => 10 | 24;
