import type { PictureView } from './pictureView.svelte.js';
/** What the gestures of an `ImageViewer` work on. */
export interface ViewerStage {
    /** The current picture, once it is there. */
    view: () => PictureView | undefined;
    open: () => boolean;
    index: () => number;
    count: () => number;
    /** False for an illustration, which leaves the wheel and a moving finger to the page. */
    modal: () => boolean;
    go: (index: number) => void;
    /** The pictures follow a finger sideways by `x`, or are let go with `null`. */
    swipe: (x: number | null) => void;
    close: () => void;
    toggleControls: () => void;
    showControls: () => void;
}
/** An attachment for the viewer's dialog: pointers, the wheel and the keys. */
export declare function viewerGestures(stage: ViewerStage): (node: HTMLElement) => () => void;
