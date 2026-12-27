import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLDivElement> {
    /** A short heading, such as "No suppliers yet". */
    title?: string;
    /** The title's heading level; it changes the semantics only, not the size. */
    as?: 'h2' | 'h3' | 'h4';
    /** The sentence, such as "No records match". */
    children: Snippet;
    /** A button or link under the text. */
    action?: Snippet;
}
declare const EmptyState: import("svelte").Component<Props, {}, "">;
type EmptyState = ReturnType<typeof EmptyState>;
export default EmptyState;
