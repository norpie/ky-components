/** Where one picture of an `ImageViewer` is drawn and how far it is zoomed. All in CSS pixels. */
export interface Point {
    x: number;
    y: number;
}
export interface Size {
    width: number;
    height: number;
    /** Only the proportions are known. */
    shapeOnly?: boolean;
}
/** A box in the viewer, measured from its top left corner. */
export interface Rect extends Size {
    left: number;
    top: number;
}
/** What a loaded `<img>` says of its size. An SVG without one says 0. */
export declare function sizeOf(img: HTMLImageElement, shapeOnly?: boolean): Size;
export declare class PictureView {
    #private;
    /** From the full picture, and from the preview. */
    loaded: Size | undefined;
    previewed: Size | undefined;
    failed: boolean;
    /** 1 is the whole picture. */
    zoom: number;
    /** How far the picture is dragged down, towards closing. */
    pull: number;
    /** Whether the next move is animated, which what follows a finger isn't. */
    smooth: boolean;
    constructor(declared: () => Size | undefined, area: () => Rect);
    get area(): Rect;
    /** The picture at zoom 1: whole, inside the area. */
    readonly size: Size;
    /** The zoom of a double tap, which fills the area even for a very tall or wide picture. */
    readonly double: number;
    readonly largest: number;
    /** From the middle of the area, kept so that the picture leaves no gap at an edge. */
    readonly x: number;
    readonly y: number;
    get zoomed(): boolean;
    /** Zooms so that what is under `point` stays there. */
    zoomAt(point: Point | undefined, zoom: number, smooth?: boolean): void;
    pan(dx: number, dy: number, smooth?: boolean): void;
    whole(smooth?: boolean): void;
    /** At the end of a gesture, a zoom of next to nothing is none. */
    settle(): void;
    reset(): void;
    /** Whether `point` is on the picture. */
    hit(point: Point): boolean;
}
