import { type Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { ChatPosition } from './types.js';
interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** The accessible name of the log. */
    label?: string;
    /**
     * The rows, which must be its direct children. Each that has an `id` can be gone to, and holds
     * the reader's place. Another chat needs another list: wrap it in `{#key chat.id}`. A row out of
     * view isn't drawn, which also cuts what hangs out of one in view: give a row that has such a
     * thing `class="[content-visibility:visible]"`.
     */
    children: Snippet;
    /**
     * The window scrolls, and the list is as tall as its rows. Not for a list in `AppShell`, whose
     * main area scrolls: give it that area's height, and it scrolls by itself.
     */
    page?: boolean;
    /** Keeps a reader who is at the end there as the list grows. */
    follow?: boolean;
    /** The id of the message selected on a touch screen. */
    selected?: string;
    atEnd?: boolean;
    /**
     * Asks for older messages, as the reader nears the top. With a promise it isn't asked again until
     * that settles: then at once if no older row came, a little later each time, and after a
     * rejection when the reader next scrolls there. Leave it out once there are none left.
     */
    onolder?: () => void | Promise<unknown>;
    /**
     * Read out when it changes. The list itself is silent, or a growing reply would be read again
     * with each word: say here that a reply has begun, and then its text once it is done.
     */
    announcement?: string;
    /** The name of the button that goes to the end. */
    endLabel?: string;
    /** Written on that button once there is something new below. */
    newLabel?: string;
    endButton?: boolean;
    class?: string;
    contentClass?: string;
    endClass?: string;
}
declare const MessageList: import("svelte").Component<Props, {
    toEnd: () => void;
    toMessage: (id: string, options?: {
        align?: "start" | "center";
    }) => boolean;
    position: () => ChatPosition | undefined;
    restore: (position: ChatPosition) => boolean;
}, "selected" | "atEnd">;
type MessageList = ReturnType<typeof MessageList>;
export default MessageList;
