import type { Snippet } from 'svelte';
interface Props {
    open?: boolean;
    /** There is something to open, so the line is a button. */
    expandable: boolean;
    caret?: 'start' | 'end';
    /** What the line holds, beside the caret. */
    line: Snippet;
    /** Under the line, open or not. */
    between?: Snippet;
    /** What opens. */
    children?: Snippet;
    panelClass?: string;
}
declare const FoldLine: import("svelte").Component<Props, {}, "open">;
type FoldLine = ReturnType<typeof FoldLine>;
export default FoldLine;
