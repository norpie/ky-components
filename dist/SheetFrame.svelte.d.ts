import type { Snippet } from 'svelte';
interface Props {
    /** The props of the bits-ui content, which go on the sheet itself. */
    props: Record<string, unknown>;
    open: boolean;
    onclose: () => void;
    title?: string | Snippet;
    description?: string | Snippet;
    /** Stays in view above the body, such as a search field. */
    head?: Snippet;
    /** The id and name of a list of options, whose role goes from the sheet to the box around its rows. */
    list?: {
        id: string;
        'aria-label'?: string;
        'aria-labelledby'?: string;
    };
    children: Snippet;
    /** Stays in view under the body. */
    footer?: Snippet;
    /** Of the close button, which shows when it has the keyboard focus, or always without `pull`. */
    closeLabel?: string;
    /**
     * The class the caller wrote for the floating form. Its widths and heights don't count in a
     * sheet.
     */
    bodyClass?: string;
    /** The z-index class of the scrim and the sheet, which are stacked in document order. */
    layer: string;
    /** False where bits-ui draws the overlay. */
    scrim?: boolean;
    /** Whether a press on the scrim closes it. */
    dismissible?: boolean;
    /** Whether a pull closes it. Without it the sheet needs a title, which the close button stands beside. */
    pull?: boolean;
}
declare const SheetFrame: import("svelte").Component<Props, {}, "">;
type SheetFrame = ReturnType<typeof SheetFrame>;
export default SheetFrame;
