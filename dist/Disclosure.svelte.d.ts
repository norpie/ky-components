import type { Snippet } from 'svelte';
import type { HTMLDetailsAttributes } from 'svelte/elements';
interface Props extends Omit<HTMLDetailsAttributes, 'open' | 'summary' | 'children'> {
    /** What opens the content. Text, or a snippet for more than text. */
    summary: string | Snippet;
    children: Snippet;
    /** Whether the content is shown. Closed if unset. */
    open?: boolean;
    /** Classes for the summary, whose text is small and muted by default. */
    summaryClass?: string;
}
declare const Disclosure: import("svelte").Component<Props, {}, "open">;
type Disclosure = ReturnType<typeof Disclosure>;
export default Disclosure;
