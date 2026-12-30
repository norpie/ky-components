import { type Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import { type Key } from './windowing.js';
interface Props extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
    /** The heading, which also names the list. */
    title: string;
    /** The heading's level. */
    as?: 'h2' | 'h3' | 'h4';
    /** Where the whole list is: linked from the heading and at the end of its row. */
    href?: string;
    hrefLabel?: string;
    /** At the end of the heading's row, before the link. */
    actions?: Snippet;
    /** How many items there are. */
    count: number;
    /** Draws the item at an index, such as a `MediaCard`. */
    item: Snippet<[number]>;
    /**
     * What an item is known by while the list changes, unique among all of them. An item that gives
     * `undefined`, as one that isn't loaded yet may, is known by its index.
     */
    key?: (index: number) => Key | undefined;
    /** A CSS length, such as `12rem` or `40vw`, but no percentage. */
    itemWidth?: string;
    /** `itemWidth` below the `md` breakpoint. */
    itemWidthPhone?: string;
    /** A CSS length between items. */
    gap?: string;
    /**
     * A CSS length of room at both ends. Give the shelf the page's full width and the page's
     * padding here: the items then run off the edge but line up with the page at rest.
     */
    inset?: string;
    /**
     * How far the row is scrolled, in pixels from its start. Bind to keep it, as for a return to
     * the page: a value given at first is applied before anything shows.
     */
    position?: number;
    /** The first and last item in the DOM near the view, for loading them. */
    onrange?: (first: number, last: number) => void;
}
/**
 * A row that scrolls sideways, under a heading. Only the items near the view are in the DOM, so it
 * can hold thousands. The arrows show where the pointer is fine and there is something to scroll to;
 * they need a `TooltipProvider`, as every `IconButton` does.
 */
declare const Shelf: import("svelte").Component<Props, {}, "position">;
type Shelf = ReturnType<typeof Shelf>;
export default Shelf;
