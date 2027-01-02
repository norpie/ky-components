import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** The element's id, which a message list finds it by. */
    id?: string;
    /** How many calls the run holds. */
    count: number;
    label?: (count: number) => string;
    /** More about what is in the run, cut off where it doesn't fit. */
    detail?: string;
    /** One of them is still running. */
    running?: boolean;
    /** How many failed. */
    failed?: number;
    failedLabel?: (n: number) => string;
    runningLabel?: string;
    open?: boolean;
    /** The calls, each a `ToolCall`. */
    children: Snippet;
    class?: string;
}
declare const ToolRun: import("svelte").Component<Props, {}, "open">;
type ToolRun = ReturnType<typeof ToolRun>;
export default ToolRun;
