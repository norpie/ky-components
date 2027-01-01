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
 * Passes a press on the row, away from its controls, on to its link with the modifiers: the first
 * one that `selector` matches.
 */
export declare function pressRow(event: MouseEvent, selector?: string): void;
/** For `onfocusin` of a pressable row: a ring on its link is drawn round the row. */
export declare function ringRow(event: FocusEvent, selector?: string): void;
/** For its `onfocusout`. */
export declare function unringRow(event: FocusEvent): void;
