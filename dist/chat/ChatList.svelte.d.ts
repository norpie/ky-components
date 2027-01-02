import type { Snippet } from 'svelte';
interface Props {
    /** The navigation's accessible name. */
    label?: string;
    /** The text of the control that starts a chat. */
    newLabel?: string;
    /** Makes that control a link. Without this and `onnew` there is none. */
    newHref?: string;
    /** Marks the link as the current page, while no chat is open. */
    newCurrent?: boolean;
    /**
     * Makes the control a button. With `newHref` it is called as the link is followed, but not for
     * a press that opens it elsewhere; `event.preventDefault()` keeps the page.
     */
    onnew?: (event: MouseEvent) => void;
    /** A field between the new-chat control and the list, such as a `SearchField`. */
    search?: Snippet;
    /** `ChatGroup`s, and whatever goes under them. */
    children: Snippet;
    /**
     * Where a page's two parts are stacked, as on a phone, the search field and the list are
     * behind a button. Following a link in the list folds them again, and so does a new chat.
     */
    fold?: boolean;
    /** The text of that button. */
    foldLabel?: string;
    /** Shown after `foldLabel`, such as the number of chats. */
    count?: number;
    /** Whether the folded list is showing. */
    unfolded?: boolean;
    /** Bound the height here and the list scrolls inside it. */
    class?: string;
}
declare const ChatList: import("svelte").Component<Props, {}, "unfolded">;
type ChatList = ReturnType<typeof ChatList>;
export default ChatList;
