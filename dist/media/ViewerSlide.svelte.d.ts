import { PictureView } from './pictureView.svelte.js';
import type { ViewerImage, ViewerLabels } from './types.js';
interface Props {
    image: ViewerImage;
    labels: ViewerLabels;
    current: boolean;
    /** Whether the full picture may be fetched yet. */
    load: boolean;
    /** The viewer's size. */
    stage: {
        width: number;
        height: number;
    };
    /** The safe areas, and how tall the top bar is. */
    insets: {
        top: number;
        right: number;
        bottom: number;
        left: number;
        bar: number;
    };
    /** A window too low to keep the picture clear of the bars. */
    short: boolean;
    /** Whether there are buttons for previous and next. */
    several: boolean;
    /** The controls and the caption are hidden. */
    quiet: boolean;
    onview: (view: PictureView) => void;
    /** The slide is going, and its view with it. */
    ongone: (view: PictureView) => void;
    onfail: () => void;
    /** Before the button that was pressed goes. */
    onretry: () => void;
}
declare const ViewerSlide: import("svelte").Component<Props, {}, "">;
type ViewerSlide = ReturnType<typeof ViewerSlide>;
export default ViewerSlide;
