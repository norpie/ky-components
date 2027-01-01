export interface DragEnd {
    /** A second finger or the system took the touch. */
    cancelled: boolean;
    dx: number;
    dy: number;
    /** Pixels per millisecond at the last move. */
    vx: number;
    vy: number;
}
export interface DragOptions {
    /** Whether a touch on `target` may become a drag. */
    starts?(target: Element): boolean;
    /** Asked once, when the finger has left the slop, with the way it has gone. */
    mine(dx: number, dy: number): boolean;
    onstart?(): void;
    onmove(dx: number, dy: number): void;
    onend(end: DragEnd): void;
}
/**
 * Whether anything from `target` up to `root` can still scroll up. Without a `root` that is up to the
 * document, or to a fixed layer, which the page behind does not scroll.
 */
export declare function scrolled(target: Element, root?: Element): boolean;
/**
 * Follows a finger that drags something in `node`. A mouse drags through `begin`, `move` and `end`.
 * What needs the drag itself has `data-no-drag`.
 */
export declare function trackDrag(node: HTMLElement, options: DragOptions): {
    begin: (x: number, y: number) => void;
    move: (x: number, y: number) => boolean;
    end: (cancelled?: boolean) => void;
    stop(): void;
};
