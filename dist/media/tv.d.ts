/** What the parts inside a `TvScreen` need of it. */
export interface Tv {
    /** The screen's element, for layers that have to stay inside it. */
    readonly element: HTMLElement | undefined;
}
export declare const setTv: (tv: Tv) => Tv;
export declare const getTv: () => Tv | undefined;
