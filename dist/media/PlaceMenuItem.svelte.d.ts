import type { Component, Snippet } from 'svelte';
import type { HTMLLiAttributes } from 'svelte/elements';
import type { IconProps } from '../types.js';
interface Props extends HTMLLiAttributes {
    href: string;
    label: string;
    /** Drawn filled while current. */
    icon?: Component<IconProps>;
    /** The place that is open: marked `aria-current="page"`. */
    current?: boolean;
    /** A few words at the end of the row, such as how much is there. */
    note?: string;
    /** A number that asks for attention. Zero draws nothing. */
    count?: number;
    /** What is counted: "2 invites". */
    countLabel?: string;
    /** At the end of the row, outside the link, such as a grip for rearranging. */
    action?: Snippet;
}
/** One row of a `PlaceMenu`: a link to a place. Put it in a `PlaceMenuGroup`. */
declare const PlaceMenuItem: Component<Props, {}, "">;
type PlaceMenuItem = ReturnType<typeof PlaceMenuItem>;
export default PlaceMenuItem;
