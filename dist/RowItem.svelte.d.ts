import type { Snippet } from 'svelte';
import type { HTMLAnchorAttributes, HTMLLiAttributes } from 'svelte/elements';
interface Props extends Omit<HTMLLiAttributes, 'value'> {
    /** The row's name. It is the only link in the row, and only when `href` is set. */
    title: string;
    /** Makes the title a link. */
    href?: string;
    /** Where the title's link opens, such as `_blank` for a new tab. */
    target?: HTMLAnchorAttributes['target'];
    /** The title's link's `rel`, such as `noreferrer` for an address elsewhere. */
    rel?: HTMLAnchorAttributes['rel'];
    /**
     * Makes the title a button, and a press anywhere in the row, but on a control or selected text,
     * calls this. For a row that opens something in the page, such as a dialog; `href` wins if both
     * are given. Use `href` for what has an address of its own, since a link can be opened in a new
     * tab, copied and bookmarked.
     */
    onopen?: () => void;
    /** Short facts under the title, such as a date or a count: one muted line that wraps. */
    meta?: string[];
    /** Drawn after the title on its line, such as a `StatusBadge`. */
    badge?: Snippet;
    /** The row's figure, at its end. */
    value?: string | Snippet;
    /** The line under the figure. */
    note?: string | Snippet;
    /** Tinted until it is unset, and marked with `data-selected`. */
    selected?: boolean;
    /**
     * The row that a link led to. When it turns true, or is at mount, the row is scrolled to the
     * middle, takes the focus and is tinted for three seconds.
     */
    linked?: boolean;
    /**
     * A press anywhere in the row, but on a control or selected text, presses the title's link,
     * with the modifier keys held. The focus ring of that link goes round the row. A middle-click
     * there opens the link in a new tab; a right-click gets the page's own menu.
     */
    pressable?: boolean;
    /**
     * Before the title and the lines under it, such as an icon or a picture. Never shrunk and
     * vertically centred. It holds no link or button: a `pressable` row takes its first link for
     * the title's.
     */
    leading?: Snippet;
    /** Trailing, vertically centred and never shrunk: a button or a `TextAction`. */
    action?: Snippet;
    /** Extra body under the meta line. */
    children?: Snippet;
}
declare const RowItem: import("svelte").Component<Props, {}, "">;
type RowItem = ReturnType<typeof RowItem>;
export default RowItem;
