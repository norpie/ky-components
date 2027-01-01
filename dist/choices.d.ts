/** A key for each item's row. Svelte throws on a repeated key, and a host's values can repeat. */
export declare function rowKeys(items: {
    value: string;
}[]): string[];
/** A row of a picker's list: a menu's row, with the chosen one in the accent. */
export declare const choiceRow: string[];
/**
 * For the sheet around a list. bits-ui picks the row a press ends on, so without this a drag from a
 * row would pick it, or the one it ends on.
 */
export declare function rowPress(): {
    onpointerdowncapture(event: PointerEvent): void;
    onpointerupcapture(event: PointerEvent): void;
};
/** Scrolls a sheet's list to the highlighted row, which bits-ui does only in a floating one. */
export declare function revealRow(listId: string): void;
/** Focuses a picker's field once a sheet has opened or closed. A touch never focused it. */
export declare function focusSoon(node: HTMLElement | null | undefined): void;
