import type { Snippet } from 'svelte';
interface Props {
    /** A small heading over the rows, which also names the list. */
    label?: string;
    /** The heading's level. */
    as?: 'h2' | 'h3' | 'h4';
    /** `ChatRow`s. */
    children: Snippet;
    class?: string;
}
declare const ChatGroup: import("svelte").Component<Props, {}, "">;
type ChatGroup = ReturnType<typeof ChatGroup>;
export default ChatGroup;
