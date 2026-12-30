import { type Snippet } from 'svelte';
import type { SwipeAction } from './types.js';
interface Props {
    /** A swipe far enough to the left takes the row away and runs this. */
    dismiss?: SwipeAction;
    /** One or two actions that a swipe to the left reveals. Ignored with `dismiss`. */
    actions?: SwipeAction[];
    /** Leaves every touch to the browser. */
    disabled?: boolean;
    /** The row's content. */
    children: Snippet;
    class?: string;
}
declare const SwipeRow: import("svelte").Component<Props, {}, "">;
type SwipeRow = ReturnType<typeof SwipeRow>;
export default SwipeRow;
