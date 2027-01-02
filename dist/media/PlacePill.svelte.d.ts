import { type Component, type Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { IconProps } from '../types.js';
import type { PillTab } from './types.js';
interface Props extends HTMLAttributes<HTMLElement> {
    /** Where the reader is: named at the start of the pill, and alone on a phone without tabs. */
    place: {
        label: string;
        icon: Component<IconProps>;
    };
    /** What is one step down from the place. */
    tabs?: PillTab[];
    /**
     * The content of the menu that the place opens, such as a `PlaceMenu`. Following a link in it
     * closes it.
     */
    menu?: Snippet;
    /** The menu's accessible name. */
    menuLabel?: string;
    /** Whether the menu shows. Set it to open the menu from a button of your own. */
    open?: boolean;
    /** What the search button does. It shows from the `md` breakpoint on. */
    onsearch?: () => void;
    /** In place of `onsearch`, a link. */
    searchHref?: string;
    searchLabel?: string;
    /** The name of the place before this one, shown by a swipe to the right. */
    previous?: string;
    /** The name of the place after this one, shown by a swipe to the left. */
    next?: string;
    /** Called by a swipe on the pill, towards `previous` (-1) or `next` (1). */
    onstep?: (direction: -1 | 1) => void;
    /** The accessible name of the navigation. */
    label?: string;
}
/**
 * The pill that names where the reader is. From the `md` breakpoint it holds the place, which opens
 * the menu, then the tabs and search. Below that it holds the tabs alone, so open the menu and the
 * search from buttons of your own; without tabs it holds the place. A sideways swipe on it steps to
 * the place before or after. Below `md`, a change of `place.label` shows the new name over the pill.
 * The search button needs a `TooltipProvider`.
 */
declare const PlacePill: Component<Props, {}, "open">;
type PlacePill = ReturnType<typeof PlacePill>;
export default PlacePill;
