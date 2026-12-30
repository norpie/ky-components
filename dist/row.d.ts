import type { Attachment } from 'svelte/attachments';
export declare function rowClass(state: {
    selected: boolean;
    pressable: boolean;
    hover: boolean;
}): string;
/** Scrolls the row to the middle, focuses it and tints it for a while. It needs a `tabindex`. */
export declare function linkedRow(linked: boolean): Attachment<HTMLElement>;
export declare function isPassedOn(event: Event): boolean;
/** Passes a press on the row, away from its controls, on to its first link with the modifiers. */
export declare function pressRow(event: MouseEvent): void;
/** For `onfocusin` of a pressable row: a ring on its first link is drawn round the row. */
export declare function ringRow(event: FocusEvent): void;
/** For its `onfocusout`. */
export declare function unringRow(event: FocusEvent): void;
