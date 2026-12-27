import type { Snippet } from 'svelte';
import type { HTMLLiAttributes } from 'svelte/elements';
interface Props extends HTMLLiAttributes {
    /** The row's name. It is the only link in the row, and only when `href` is set. */
    title: string;
    /** Makes the title a link. */
    href?: string;
    /** Short facts under the title, such as a date or a count: one muted line that wraps. */
    meta?: string[];
    /** Drawn after the title on its line, such as a `StatusBadge`. */
    badge?: Snippet;
    /** Trailing, vertically centred and never shrunk: a button or a `TextAction`. */
    action?: Snippet;
    /** Extra body under the meta line. */
    children?: Snippet;
}
declare const RowItem: import("svelte").Component<Props, {}, "">;
type RowItem = ReturnType<typeof RowItem>;
export default RowItem;
