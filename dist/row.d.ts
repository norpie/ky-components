import type { Attachment } from 'svelte/attachments';
export declare function rowClass(state: {
    selected: boolean;
    pressable: boolean;
    hover: boolean;
}): string;
/** Scrolls the row to the middle, focuses it and tints it for a while. It needs a `tabindex`. */
export declare function linkedRow(linked: boolean): Attachment<HTMLElement>;
export declare function isPassedOn(event: Event): boolean;
/**
 * For a row that `pressRow` is called for. A press that began on a control and was released
 * elsewhere in the row gives a click on an element around both.
 */
export declare const trackPress: Attachment<HTMLElement>;
/**
 * For `onmousedown`: a middle press for `pressRow` doesn't start autoscroll. Text selected in the
 * row doesn't count here: the press would clear it, and `pressRow` would then not see it.
 */
export declare function holdMiddle(event: MouseEvent, selector?: string): void;
/**
 * Passes a press on the row, away from its controls, on to its link or button with the modifiers:
 * the first one that `selector` matches. For `onclick` and `onauxclick`, where a middle-click on a
 * link is passed on as one that opens a new tab.
 */
export declare function pressRow(event: MouseEvent, selector?: string): void;
/** For `onfocusin` of a pressable row: a ring on its link or button is drawn round the row. */
export declare function ringRow(event: FocusEvent, selector?: string): void;
/** For its `onfocusout`. */
export declare function unringRow(event: FocusEvent): void;
