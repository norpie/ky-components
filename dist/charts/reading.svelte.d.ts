interface Pointer {
    x: number;
    y: number;
    /** How far over the pointer the tooltip stands. */
    above: number;
}
/**
 * What a chart's tooltip is open on. A pointer goes before the keyboard, and when it leaves the
 * reading returns to the keyboard's place.
 */
export declare class Reading<T> {
    #private;
    get on(): T | undefined;
    /** Where the pointer is, when a pointer is what reads. */
    get pointer(): Pointer | undefined;
    key(on: T): void;
    point(on: T, pointer: Pointer): void;
    /** The pointer is gone. */
    leave(): void;
    /** The focus is gone. */
    blur(): void;
    hide(): void;
}
/**
 * For `onkeyup`: reads when Tab brought the focus. A `focus` event also comes when a dialog opens
 * on the chart, which shouldn't open a tooltip.
 */
export declare const onTabbed: (read: () => void) => (event: KeyboardEvent) => void;
export {};
