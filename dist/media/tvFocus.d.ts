/** Moving the focus by where things are on the screen, as a TV's arrow keys do. */
export type Arrow = 'ArrowUp' | 'ArrowDown' | 'ArrowLeft' | 'ArrowRight';
export declare const isArrow: (key: string) => key is Arrow;
export declare const isBack: (key: string) => key is "Escape" | "Backspace" | "GoBack" | "BrowserBack";
export declare function focusOn(element: HTMLElement, atOnce: boolean): void;
/** Where the focus starts: what is marked `data-tv-start`, else the first thing under the bar. */
export declare function startOf(screen: Element): HTMLElement | undefined;
export declare function barItem(screen: Element): HTMLElement | undefined;
/**
 * Where the focus goes back to under the bar: `last`, or, when that can't take it any more, what
 * is nearest to where it was.
 */
export declare function resume(screen: Element, last: HTMLElement | undefined): HTMLElement | undefined;
/**
 * Where an arrow key takes the focus from `from`, if anywhere. `last` is where it was under the
 * bar.
 */
export declare function move(screen: HTMLElement, from: HTMLElement, key: Arrow, last: HTMLElement | undefined): HTMLElement | undefined;
