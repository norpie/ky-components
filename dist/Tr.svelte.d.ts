import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLTableRowElement> {
    /** The cells. */
    children?: Snippet;
    /** Tinted until it is unset, and marked with `data-selected`. */
    selected?: boolean;
    /**
     * The row that a link led to. When it turns true, or is at mount, the row is scrolled to the
     * middle, takes the focus and is tinted for three seconds.
     */
    linked?: boolean;
    /**
     * A press anywhere in the row, but on a control or selected text, presses its first link, with
     * the modifier keys held. The focus ring of that link goes round the row. A middle-click there
     * opens the link in a new tab; a right-click gets the page's own menu.
     */
    pressable?: boolean;
}
declare const Tr: import("svelte").Component<Props, {}, "">;
type Tr = ReturnType<typeof Tr>;
export default Tr;
