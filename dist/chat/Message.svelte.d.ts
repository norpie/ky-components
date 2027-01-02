import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { MessageForm } from './types.js';
interface Props extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
    /** The article's id, which a message list finds it by. */
    id?: string;
    form?: MessageForm;
    /** The reader wrote it. */
    own?: boolean;
    /** The speaker, which also names the article. */
    name: string;
    /**
     * Whether the name is drawn. Unset, `plain` leaves it out, `bubbles` shows it over the first of
     * others' messages, and `rows` and `document` on the first of a run.
     */
    showName?: boolean;
    /** Drawn in place of the name's text, such as a button that opens the speaker. */
    nameTag?: Snippet;
    /** `plain` shows it only on a message with a `summary`. */
    avatar?: Snippet;
    /** The first of a run from one speaker. See `groupMessages`. */
    first?: boolean;
    /** Small facts beside the name, such as the time. */
    facts?: Snippet;
    /** Pictures, over the text. */
    media?: Snippet;
    /** The text. Leave it out for an empty reply. */
    children?: Snippet;
    /** Takes the place of the text, the attempts, the actions and the footer while editing. */
    editor?: Snippet;
    /** Under the text, such as why a reply failed. */
    notice?: Snippet;
    attempts?: Snippet;
    actions?: Snippet;
    /**
     * Where the `document` form has its actions: under the text, or at the end of the name's line.
     * Without such a line, as after the first of a run, `head` puts them beside the text.
     */
    actionsPlace?: 'foot' | 'head';
    /**
     * Whether a touch screen shows the actions, which a press on the message changes. In a
     * `MessageList` the list's own `selected` decides, so that one at a time does; elsewhere bind this
     * to do the same.
     */
    selected?: boolean;
    footer?: Snippet;
    /** The reply is still arriving: a caret follows the text. */
    streaming?: boolean;
    /** Left out of what counts, such as a message hidden from others. It stays readable. */
    dimmed?: boolean;
    dimmedLabel?: string;
    /** Makes the message fold to its name and this one line, and open on a press. */
    summary?: string;
    /** Whether a message with a `summary` is folded. Folded if unset. */
    folded?: boolean;
    /** Sets the avatar's width with `--avatar-size`, as in `[--avatar-size:3rem]`. */
    class?: string;
    /** The avatar's box, which is a square. Another `aspect-*` makes it a portrait. */
    avatarClass?: string;
    bubbleClass?: string;
    textClass?: string;
    nameClass?: string;
}
declare const Message: import("svelte").Component<Props, {}, "selected" | "folded">;
type Message = ReturnType<typeof Message>;
export default Message;
