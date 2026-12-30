/** What a price chart shows, in bucket coordinates: bucket `b` covers `[b, b + 1)`. */
export interface View {
    /** The right edge. */
    end: number;
    /** How many buckets are visible. */
    count: number;
}
export interface Bounds {
    /** The first held bucket. */
    first: number;
    /** The newest bucket. */
    newest: number;
    /** How many buckets fit across the plot. */
    most: number;
}
export declare const MIN_VISIBLE = 10;
export declare const MIN_INITIAL = 20;
export declare const INITIAL = 100;
/** Buckets left free past the newest one. */
export declare const ROOM = 2;
/** Keeps the view inside the history; a history shorter than the view sits at the newest. */
export declare function clamp(view: View, bounds: Bounds): View;
export declare function initial(bounds: Bounds): View;
export declare function pan(view: View, buckets: number, bounds: Bounds): View;
/** `factor` scales how many buckets show (below 1 zooms in); `anchor` stays where it is on screen. */
export declare function zoom(view: View, factor: number, anchor: number, bounds: Bounds): View;
export declare function needsOlder(view: View, bounds: Bounds): boolean;
