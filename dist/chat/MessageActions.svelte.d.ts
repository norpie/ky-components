import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLDivElement> {
    /** The accessible name of the group. */
    label?: string;
    /** The buttons, each an `IconButton` with `size="sm"`. */
    children?: Snippet;
    /** What doesn't fit beside them, as `MenuItem`s. */
    more?: Snippet;
    moreLabel?: string;
    /** Whether that menu is open. */
    menuOpen?: boolean;
    /** Whether Back closes the menu where it is a sheet. */
    history?: boolean;
    /** Closes the menu where it is a sheet. */
    closeLabel?: string;
    /** The edge of its button that the menu lines up with. `end` suits the reader's own message. */
    align?: 'start' | 'end';
    /** Shown without hover or selection, such as under a reply that has no text. */
    always?: boolean;
    class?: string;
}
declare const MessageActions: import("svelte").Component<Props, {}, "menuOpen">;
type MessageActions = ReturnType<typeof MessageActions>;
export default MessageActions;
