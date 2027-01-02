export interface GestureHost {
    /** Moves what shows with a drag of `px` to the right. */
    pan: (px: number) => void;
    /** A `factor` below 1 zooms in; `x`, in px from the plot's left edge, stays where it is. */
    zoom: (factor: number, x: number) => void;
    read: (event: PointerEvent) => void;
    /** A tap: reads, or puts the same reading away. */
    tap: (event: PointerEvent) => void;
    /** The mouse is gone, or has started to drag. */
    leave: () => void;
    hide: () => void;
    /** The wheel has moved what is under the pointer. */
    wheeled: (event: WheelEvent) => void;
    /** Whether a plain wheel zooms rather than scrolls the page. */
    wheelZoom: () => boolean;
}
/**
 * The gestures of a plot that pans and zooms. Spread `events` on it, attach `attach` and give it
 * `touch-pan-y`, so that a vertical drag still scrolls the page.
 */
export declare function panZoom(host: GestureHost): {
    events: {
        onpointerdown(event: PointerEvent): void;
        onpointermove(event: PointerEvent): void;
        onpointerup(event: PointerEvent): void;
        onpointercancel(event: PointerEvent): void;
        onlostpointercapture(event: PointerEvent): void;
        onpointerleave(event: PointerEvent): void;
        oncontextmenu(event: Event): void;
    };
    attach: (node: HTMLElement) => () => void;
    /** Whether a finger or the mouse button is on this plot. */
    pressing: (plot: HTMLElement | undefined) => boolean;
};
