import type { Snippet } from 'svelte';
import type { MouseEventHandler } from 'svelte/elements';
interface Props {
    /** The chat's name, on one line and cut off. */
    title: string;
    href: string;
    /** Short facts under the title, such as a date: one muted line, cut off. */
    meta?: string[];
    /** The chat that is open. */
    current?: boolean;
    /** Before the title, such as a picture of who is in the chat. */
    lead?: Snippet;
    /** At the end of the title's line, such as an unread count. */
    badge?: Snippet;
    /**
     * The row's button or menu, beside its link. Where there is a pointer to hover with, it shows
     * while the row is hovered, focused or current, or its menu is open.
     */
    action?: Snippet;
    /** On the link. */
    onclick?: MouseEventHandler<HTMLAnchorElement>;
    /** On the title. `line-clamp-2` gives it two lines. */
    titleClass?: string;
    class?: string;
}
declare const ChatRow: import("svelte").Component<Props, {}, "">;
type ChatRow = ReturnType<typeof ChatRow>;
export default ChatRow;
