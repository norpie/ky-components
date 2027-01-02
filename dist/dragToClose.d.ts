import type { Attachment } from 'svelte/attachments';
/**
 * Lets a sheet be dragged down and off the screen: with a finger anywhere on it, unless what is under
 * the finger can still scroll up or has only just stopped, and with a mouse by its
 * `[data-sheet-handle]`. What needs the drag itself has `data-no-drag`.
 */
export declare function dragToClose(close: () => void): Attachment<HTMLElement>;
