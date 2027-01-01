import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    running?: boolean;
    /** The line's words, such as how long it took. Unset, one of the two below. */
    label?: string;
    runningLabel?: string;
    doneLabel?: string;
    open?: boolean;
    /** The thoughts. Without them the line doesn't open. */
    children?: Snippet;
    class?: string;
}
declare const Thinking: import("svelte").Component<Props, {}, "open">;
type Thinking = ReturnType<typeof Thinking>;
export default Thinking;
