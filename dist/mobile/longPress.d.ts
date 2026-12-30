import type { Attachment } from 'svelte/attachments';
/** What `longPress` does with a held finger. */
export interface LongPressOptions {
    /** Runs once the finger has been held long enough, with the press that began it. */
    onhold: (event: PointerEvent) => void;
    /** Runs just before `onhold`, for the app's own vibration. */
    haptic?: () => void;
    /** How long the finger has to be held, in milliseconds. 450 when left out. */
    delay?: number;
    /** Leaves every touch to the browser. */
    disabled?: boolean;
}
/**
 * Reports a finger or a pen held still on the element, and keeps the click, the text selection and
 * the browser's menu that the same touch would bring. A mouse and the keyboard are left alone, so
 * what a hold does needs a visible control too. A press on a text field in the element, or on
 * something in it with `data-no-drag`, is also left alone.
 */
export declare function longPress(options: LongPressOptions): Attachment<HTMLElement>;
