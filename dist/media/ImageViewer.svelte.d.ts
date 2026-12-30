import type { Snippet } from 'svelte';
import type { ViewerImage, ViewerLabels } from './types.js';
interface Props {
    images: ViewerImage[];
    /** Which of them is shown. One out of range is set to the nearest while the viewer is open. */
    index?: number;
    /**
     * Set before `images` is filled, it waits for the first picture. Emptying `images` while the viewer
     * is open closes it and sets this to false.
     */
    open?: boolean;
    /** The accessible name of the dialog. */
    label?: string;
    labels?: Partial<ViewerLabels>;
    /**
     * Buttons for the picture shown, before Close: `IconButton`s with `variant="overlay"`. More than two
     * belong in a `Menu` on a phone, where the row would wrap.
     */
    actions?: Snippet<[ViewerImage, number]>;
    /** Whether Back closes it. */
    history?: boolean;
    /**
     * On opening, focus moves into the viewer and stays there until it closes. Set false only for a
     * viewer shown open as an illustration: it then neither takes focus nor holds it, does not lock
     * the page's scroll, and leaves Back, Tab, the wheel, swipes and pinches alone.
     */
    trapFocus?: boolean;
    class?: string;
}
/**
 * A picture over the whole window, or several, with zoom by pinch, wheel, double press and keys. The
 * caller holds which one is open, and whatever can be done with a picture goes in `actions`.
 */
declare const ImageViewer: import("svelte").Component<Props, {}, "open" | "index">;
type ImageViewer = ReturnType<typeof ImageViewer>;
export default ImageViewer;
