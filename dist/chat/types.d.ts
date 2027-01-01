/** One command of a `CommandMenu`. */
export interface CommandItem {
    id: string;
    /** Without the slash. */
    name: string;
    /** How the arguments are written, such as `<day>`. */
    args?: string;
    note?: string;
    /** A short word beside the name, such as where the command comes from. */
    tag?: string;
    /** Why it can't run now. Such a row is shown, and Enter or a press does nothing. */
    off?: string | null;
}
/** One file of an `AttachmentStrip`. */
export interface AttachmentItem {
    id: string | number;
    name: string;
    /** Of its picture. Without it the tile is a file icon over the name. */
    url?: string;
    /** `ready` without one. */
    state?: 'ready' | 'uploading' | 'failed';
    /** Why it failed, shown under the strip. */
    problem?: string;
}
/**
 * How a `Message` is laid out. `plain` puts the reader's own text in a bubble and everyone else's
 * across the width, `bubbles` is a messenger's two sides, `rows` are ruled rows with an avatar, and
 * `document` is reading text under a small name.
 */
export type MessageForm = 'plain' | 'bubbles' | 'rows' | 'document';
/** A picture on a message, for `MessageImages`. */
export interface MessageImage {
    src: string;
    /** What the picture shows. Also read in the name of the button that opens it. */
    alt: string;
    /** The picture's own size in pixels. With both, its room is kept before it has loaded. */
    width?: number;
    height?: number;
}
/** How a `ToolCall` stands. */
export type ToolState = 'running' | 'done' | 'failed';
/** Where a reader was in a `MessageList`, as its `position` gives it. It survives JSON. */
export interface ChatPosition {
    /** They were following the end. */
    end: boolean;
    /** The first row in view. */
    id?: string;
    /** That row's top less the view's top, in pixels. */
    offset?: number;
}
