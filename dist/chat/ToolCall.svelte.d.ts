import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { ToolState } from './types.js';
interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** The element's id, which a message list finds it by. */
    id?: string;
    state?: ToolState;
    /** What was done. It and the target are read as one sentence. */
    name: string | Snippet;
    /**
     * What it was done to. A string is set in monospace. On a line that opens, a snippet must hold
     * no link or button, since the whole line is a button.
     */
    target?: string | Snippet;
    /** Small facts at the end of the line, such as how long it took. */
    facts?: Snippet;
    /** What opens under the line. Without it the line doesn't open. */
    children?: Snippet;
    /** Under the line, open or not, such as pictures that came back. */
    media?: Snippet;
    open?: boolean;
    runningLabel?: string;
    failedLabel?: string;
    doneLabel?: string;
    class?: string;
    targetClass?: string;
}
declare const ToolCall: import("svelte").Component<Props, {}, "open">;
type ToolCall = ReturnType<typeof ToolCall>;
export default ToolCall;
