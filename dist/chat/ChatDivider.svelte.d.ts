import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    label: string;
    /** What the divider opens to. Without it, it is a plain rule. */
    children?: Snippet;
    open?: boolean;
    class?: string;
}
declare const ChatDivider: import("svelte").Component<Props, {}, "open">;
type ChatDivider = ReturnType<typeof ChatDivider>;
export default ChatDivider;
