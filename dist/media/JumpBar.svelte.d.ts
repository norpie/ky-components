import type { HTMLAttributes } from 'svelte/elements';
import type { JumpMark } from './types.js';
interface Props extends HTMLAttributes<HTMLDivElement> {
    /** In the order of the list, such as one for each letter. */
    marks: JumpMark[];
    /** The index of the item the list is at. The mark it falls under is the current one. */
    activeIndex?: number;
    onjump: (mark: JumpMark) => void;
    /** How many labels the bar has room for without thinning them, for grouping the marks. */
    oncapacity?: (count: number) => void;
    /** The accessible name. */
    label?: string;
}
/**
 * A column of marks beside a long list, such as its letters. A press or a drag along it jumps, with
 * the mark under the finger shown large beside it; the arrow keys move along it and Enter jumps. It
 * takes its height from its container, and thins the labels to dots where that is short.
 */
declare const JumpBar: import("svelte").Component<Props, {}, "">;
type JumpBar = ReturnType<typeof JumpBar>;
export default JumpBar;
