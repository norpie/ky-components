import { type Snippet } from 'svelte';
import type { HTMLTextareaAttributes } from 'svelte/elements';
interface Props extends Omit<HTMLTextareaAttributes, 'value' | 'rows' | 'placeholder' | 'disabled' | 'readonly' | 'class' | 'children' | 'enterkeyhint' | 'aria-label'> {
    /** The text. The composer never clears it: do that once the message is on its way. */
    value?: string;
    /** The box's accessible name. */
    label?: string;
    placeholder?: string;
    /** How many lines high the box is at least. */
    rows?: number;
    /** Called by Send and by Enter with the text as it is. */
    onsend: (text: string) => void;
    /** Whether there is something to send. By default, when the text isn't blank. */
    canSend?: boolean;
    /** The message is on its way: Send is busy. */
    sending?: boolean;
    /** Something is running that `onstop` stops. Stop takes Send's place. */
    running?: boolean;
    onstop?: () => void;
    /** Stop was pressed and what runs hasn't ended yet. */
    stopping?: boolean;
    /**
     * For how many milliseconds Stop ignores presses after one on Send brought it up. It takes Send's
     * place, so the second press of a double one would stop what the first started.
     */
    stopDelay?: number;
    /**
     * Keeps Send beside Stop while `running`, and Enter sending, for a message that can be queued. It
     * can follow the text, as in `sendWhileRunning={text.startsWith('/')}` for commands that may run
     * meanwhile.
     */
    sendWhileRunning?: boolean;
    /** Why nothing can be sent now, shown under the box. Typing stays possible. */
    blocked?: string | null;
    /** Nothing can be typed or added. The text can still be selected and copied, and Stop works. */
    disabled?: boolean;
    /** Send is off above this length. A count shows from nine tenths of it up to the limit. */
    maxLength?: number;
    /** How long a text counts as. By default `text.length`. */
    length?: (text: string) => number;
    tooLongText?: (length: number, max: number) => string;
    /** The count near the limit, such as "950 / 1,000". */
    countText?: (length: number, max: number) => string;
    /** What went wrong, shown under the box in red. */
    error?: string | null;
    /** A line under the box, when nothing is wrong, blocked or too long. */
    hint?: string | Snippet;
    /**
     * What Enter does. `auto` starts a line on a touch-only device and sends elsewhere. Shift+Enter
     * starts a line and Ctrl or Cmd+Enter sends, whichever this is.
     */
    enter?: 'auto' | 'send' | 'newline';
    /**
     * Decides for one press of Enter, before the other rules and an open command menu: `send` sends
     * the text if it can, and `ignore` does nothing at all. Return `undefined` to leave it to them.
     * An input method's Enter is never asked about.
     */
    onenter?: (event: KeyboardEvent) => 'send' | 'newline' | 'ignore' | undefined;
    /**
     * Files picked, pasted or dropped on the box, unfiltered. Without it there is no attach button
     * and a paste or drop is the browser's. Around a whole chat, use `FileDrop`.
     */
    onfiles?: (files: File[]) => void;
    /** What the file picker offers. A paste or a drop isn't filtered by it. */
    accept?: string;
    /** Whether the picker takes several files. */
    multiple?: boolean;
    /** Over the box: attachments, notices, a question before stopping. */
    above?: Snippet;
    /** In the box before the text, after the attach button. */
    before?: Snippet;
    /** In the box after the text, before Stop and Send. */
    after?: Snippet;
    /** After Send, for what belongs to it, such as a menu of other ways to send. */
    end?: Snippet;
    /** A list that opens over the box: `CommandMenu`. */
    menu?: Snippet;
    /** Send and Stop show their labels as text in place of the icons. */
    showLabels?: boolean;
    /** The buttons always take a row under the text. Otherwise only where the text needs the room. */
    stacked?: boolean;
    sendLabel?: string;
    stopLabel?: string;
    attachLabel?: string;
    /** Announced while `sending`. */
    sendingText?: string;
    /** Announced while `stopping`. */
    stoppingText?: string;
    /** On the element around everything. */
    class?: string;
    /**
     * On the framed box with the text and the buttons. Another focus style goes here too, such as
     * `outline-none focus-within:border-accent`.
     */
    boxClass?: string;
    /** On the textarea, for its text size and line height. */
    textClass?: string;
}
declare const Composer: import("svelte").Component<Props, {
    send: () => void;
    focus: ({ touch }?: {
        touch?: boolean;
    }) => void;
    insert: (added: string, { focus: takeFocus }?: {
        focus?: boolean;
    }) => void;
}, "value">;
type Composer = ReturnType<typeof Composer>;
export default Composer;
