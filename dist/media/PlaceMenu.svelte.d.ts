import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLElement> {
    /** `PlaceMenuGroup`s. */
    children: Snippet;
}
/**
 * Everywhere there is to go, in groups: two columns where it is wide, one where it is narrow. It is
 * made for a `PlacePill`'s menu.
 */
declare const PlaceMenu: import("svelte").Component<Props, {}, "">;
type PlaceMenu = ReturnType<typeof PlaceMenu>;
export default PlaceMenu;
