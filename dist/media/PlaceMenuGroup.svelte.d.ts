import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLDivElement> {
    /** The group's heading, which also names its list. */
    label?: string;
    /** A few words at the other end of the heading's line. */
    note?: string;
    /** `PlaceMenuItem`s. */
    children: Snippet;
}
declare const PlaceMenuGroup: import("svelte").Component<Props, {}, "">;
type PlaceMenuGroup = ReturnType<typeof PlaceMenuGroup>;
export default PlaceMenuGroup;
