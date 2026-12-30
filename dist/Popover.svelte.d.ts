import { Popover } from 'bits-ui';
import type { Snippet } from 'svelte';
interface Props {
    /** The content's accessible name. */
    label: string;
    children: Snippet;
    /** Draws the element that opens it: spread the props it is given on a `Button` or an `IconButton`. */
    trigger?: Snippet<[Record<string, unknown>]>;
    /**
     * Opens at this element, for a popover without a `trigger`. The host opens it, and the focus
     * returns here.
     */
    anchor?: HTMLElement | null;
    open?: boolean;
    /** Which edge of the trigger the popover lines up with. */
    align?: 'start' | 'center' | 'end';
    /** Ignore clicks outside, for a dialog opened from inside the content. */
    keepOpen?: boolean;
    /**
     * Room kept between the content and the window's edges, in pixels, such as for a fixed top
     * bar.
     */
    collisionPadding?: number | Partial<Record<'top' | 'right' | 'bottom' | 'left', number>>;
    /**
     * Set false only for a popover shown open as an illustration: it then neither takes focus nor
     * holds it.
     */
    trapFocus?: boolean;
    /**
     * Opens as a sheet from the bottom edge on a phone or a touch screen, titled with `label`. Set
     * false to keep it beside its trigger.
     */
    sheet?: boolean;
    /** Whether Back closes the sheet. */
    history?: boolean;
    /** Of the sheet's close button, which shows when it has the keyboard focus. */
    closeLabel?: string;
    /** Of the content. */
    class?: string;
}
declare const Popover: import("svelte").Component<Props, {}, "open">;
type Popover = ReturnType<typeof Popover>;
export default Popover;
