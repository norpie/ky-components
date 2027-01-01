import type { ChatPosition } from './types.js';
export interface PlaceOptions {
    /** Holds the rows: its direct children with an `id`. */
    content: HTMLElement;
    /** What scrolls. Left out, the page does. */
    scroller: HTMLElement | undefined;
    follow(): boolean;
    onchange(state: {
        atEnd: boolean;
        fresh: boolean;
    }): void;
    /** What asks for older rows, if the host has it. */
    onolder(): (() => unknown) | undefined;
}
export interface Place {
    toEnd(): void;
    toMessage(id: string, options?: {
        align?: 'start' | 'center';
    }): boolean;
    position(): ChatPosition | undefined;
    restore(position: ChatPosition): boolean;
    /** The next change is the reader opening or closing something in `target`'s row. */
    hold(target: Element): void;
    destroy(): void;
}
export declare const isTextField: (element: Element | null) => boolean;
export declare function keepPlace({ content, scroller, follow, onchange, onolder }: PlaceOptions): Place;
