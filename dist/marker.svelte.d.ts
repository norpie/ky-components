/**
 * Where the one marker of a strip goes: the box of its chosen item, in the strip's own offsets,
 * so that a scaled or sliding ancestor doesn't change the figures. The strip has to be the items'
 * offset parent (`relative`).
 */
export interface MarkerBox {
    x: number;
    y: number;
    width: number;
    height: number;
    /** Whether to slide there from where it is. Otherwise it is placed at once. */
    moving: boolean;
}
/**
 * `chosen` selects the chosen item among the strip's children. `margin` is how far from the
 * strip's edges, in pixels, a revealed item is kept.
 */
export declare function createMarker(strip: () => HTMLElement | null, chosen: string, margin?: number): {
    readonly box: MarkerBox | null;
    reveal: (other?: HTMLElement) => void;
};
