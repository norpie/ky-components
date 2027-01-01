/**
 * The items of a long list to have in the DOM: `from` up to but not `to`, and the focused one with
 * its neighbours, so that the focus stays when its item scrolls away and Tab goes on from it.
 */
export declare function rendered(count: number, from: number, to: number, focused: number | undefined): number[];
export type Key = string | number;
/** A `key` for every index, also one whose item has none to give yet. */
export declare function keyed(key: ((index: number) => Key | undefined) | undefined, index: number): Key;
/** The item that has the focus: where it was, and what it is known by. */
export interface Focused {
    index: number;
    key: Key;
}
/** Where the focused item is now, which changes when items are put in or taken out before it. */
export declare function locate(count: number, key: (index: number) => Key, focused: Focused | undefined): number | undefined;
/** The handlers for a list whose items carry `data-index`: calls `set` with the focused one. */
export declare function trackFocus(set: (index: number | undefined) => void): {
    onfocusin(event: FocusEvent): void;
    onfocusout(event: FocusEvent & {
        currentTarget: HTMLElement;
    }): void;
};
