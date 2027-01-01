import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLDivElement> {
    children: Snippet;
    /** Stays at the top, such as a `TvBar`. */
    bar?: Snippet;
    /** Back pressed on the bar's current item, or with no bar anywhere: leave this screen. */
    onback?: () => void;
}
/**
 * A screen for a TV, worked with the arrow keys. Everything inside is larger, since it is read from
 * across a room, and what has the focus is clearly marked. The arrows move the focus to what lies
 * that way. Back (Escape, Backspace, a remote's Back) goes to the bar's current item, and from there
 * to `onback`.
 *
 * Mark an element `data-tv-row` to keep Left and Right inside it, as a `Shelf` and a `TvBar` do, or
 * `data-tv-row="current"` to also land on its current item when it is entered from above or below.
 * `data-tv-first` on a group lands on its first item instead: what stands before a slider can't be
 * reached from it with Left. `data-tv-start` marks what the first press goes to. The margin of the screen is `--tv-margin`.
 */
declare const TvScreen: import("svelte").Component<Props, {}, "">;
type TvScreen = ReturnType<typeof TvScreen>;
export default TvScreen;
