import { type Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import { type Key } from './windowing.js';
interface Props extends HTMLAttributes<HTMLDivElement> {
    /** How many items there are. */
    count: number;
    /** Draws the item at an index, or a placeholder for one that isn't loaded yet. */
    item: Snippet<[number]>;
    /**
     * What an item is known by while the list changes, unique among all of them. An item that gives
     * `undefined`, as one that isn't loaded yet may, is known by its index.
     */
    key?: (index: number) => Key | undefined;
    /** A fixed number of columns, in place of `minItemWidth`. */
    columns?: number;
    /** A CSS length: as many columns as fit, each at least this wide. */
    minItemWidth?: string;
    /** A CSS length between columns. */
    gap?: string;
    /** A CSS length between rows. */
    rowGap?: string;
    /**
     * The height of every row in pixels, or a function that gives it from the column's width and
     * from `--spacing` in pixels, for the parts that aren't as wide as the column. An item taller
     * than this overlaps the one below.
     */
    rowHeight: number | ((columnWidth: number, spacing: number) => number);
    /** The first and last item in the DOM, for loading them. */
    onrange?: (first: number, last: number) => void;
    /**
     * The first and last item of the top row in view, such as for a `JumpBar`. After
     * `scrollToIndex`, and until the list scrolls or changes size, `rowEnd` is the item jumped to,
     * which may share its row with later ones or be below the top near the end.
     */
    onview?: (first: number, rowEnd: number) => void;
    /** The accessible name of the list. */
    label?: string;
}
/**
 * A grid of thousands of items, all of one height, with only those near the view in the DOM. It
 * follows whichever ancestor scrolls, or else the window. `scrollToIndex(index)` jumps to an item,
 * through `bind:this`. Rendered on a server it is empty, since its columns have to be measured.
 */
declare const VirtualGrid: import("svelte").Component<Props, {
    scrollToIndex: (index: number) => void;
}, "">;
type VirtualGrid = ReturnType<typeof VirtualGrid>;
export default VirtualGrid;
