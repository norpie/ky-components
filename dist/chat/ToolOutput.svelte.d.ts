import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** What the text is, such as "Input". */
    label?: string;
    text?: string;
    /**
     * Takes the place of `text`, such as highlighted code. It goes inside a `pre`, so give it spans
     * and no `pre` of its own.
     */
    children?: Snippet;
    failed?: boolean;
    /** Written where there is no text. */
    empty?: string;
    /** A note under the text, such as that it was cut short. */
    cut?: string | Snippet;
    /** Names the box while it scrolls, where there is no `label`. */
    regionLabel?: string;
    class?: string;
    textClass?: string;
}
declare const ToolOutput: import("svelte").Component<Props, {}, "">;
type ToolOutput = ReturnType<typeof ToolOutput>;
export default ToolOutput;
