import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { TvBarItem } from './types.js';
interface Props extends HTMLAttributes<HTMLDivElement> {
    /** The places in the middle. */
    items: TvBarItem[];
    /**
     * The content of the menu behind the last button, such as a `PlaceMenu`. Following a link in
     * it closes it.
     */
    menu?: Snippet;
    /** The menu's button and its accessible name. */
    menuLabel?: string;
    /** What the search button does. Without it there is none. */
    onsearch?: () => void;
    searchLabel?: string;
    /** At the start of the bar, such as a logo. */
    start?: Snippet;
    /** At the end of the bar, such as a `PlayerPill` without buttons. */
    end?: Snippet;
    /** Whether the menu shows. */
    open?: boolean;
    /** The accessible name of the navigation. */
    label?: string;
}
/**
 * The bar at the top of a `TvScreen`, for its `bar` snippet: the places, search, and a menu of
 * everything else. The arrows come up to the place that is open. Back closes the menu.
 */
declare const TvBar: import("svelte").Component<Props, {}, "open">;
type TvBar = ReturnType<typeof TvBar>;
export default TvBar;
