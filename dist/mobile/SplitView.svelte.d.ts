import { type Snippet } from 'svelte';
interface Props {
    /** The list, in a pane that scrolls by itself. */
    list: Snippet;
    /**
     * What is open, in a pane that scrolls by itself. `close` goes back to the list. With one pane
     * at a time it is drawn until it has slid out, so keep what it shows when `open` turns false.
     */
    detail: Snippet<[{
        close: () => void;
    }]>;
    /** Beside the list while nothing is open. */
    empty?: Snippet;
    /** Whether the detail is shown. */
    open?: boolean;
    /** Called when the way back or Back closes the detail. */
    onclose?: () => void;
    /** Names the list's region for a screen reader. */
    listLabel: string;
    /** Names the detail's region for a screen reader. */
    detailLabel: string;
    /** Beside the way back, where one pane shows at a time. */
    title?: string | Snippet;
    /** The text of the way back. */
    backLabel?: string;
    /** The detail scrolls to its top when this changes. */
    detailKey?: unknown;
    /** How wide the list is beside the detail, up to 45% of the whole. */
    listWidth?: string;
    /** Whether Back closes the detail where one pane shows at a time. */
    history?: boolean;
    /** On the root, which fills its parent's height. */
    class?: string;
}
declare const SplitView: import("svelte").Component<Props, {}, "open">;
type SplitView = ReturnType<typeof SplitView>;
export default SplitView;
