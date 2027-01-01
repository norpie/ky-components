import type { Snippet } from 'svelte';
interface Props {
    open?: boolean;
    /** Shown at the top, and the sheet's accessible name. A menu for one thing names the thing. */
    title?: string;
    /** A muted line under the title. */
    description?: string;
    /** The accessible name of a sheet without a title. */
    label?: string;
    /** Scrolls when it is taller than the sheet. */
    children: Snippet;
    /** Stays in view under the content. */
    footer?: Snippet;
    /** Whether Back closes the sheet. */
    history?: boolean;
    /**
     * On opening, focus moves into the sheet and stays there until it closes. Set false only for a
     * sheet shown open as an illustration: it then neither takes focus nor holds it, does not lock
     * the page's scroll and leaves Back alone.
     */
    trapFocus?: boolean;
    /** Of the close button, which shows when it has the keyboard focus. */
    closeLabel?: string;
    /** Of the content, which has padding of its own. Widths and heights have no effect. */
    class?: string;
}
declare const Sheet: import("svelte").Component<Props, {}, "open">;
type Sheet = ReturnType<typeof Sheet>;
export default Sheet;
