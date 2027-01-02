/** How the back stack reaches the browser's history. */
export interface BackStackOptions {
    /**
     * Adds an entry for the current address that carries `state`, and may take a moment to. A SvelteKit
     * app passes Kit's own function, since Kit loses its place after a raw `history.pushState`:
     * `(state) => goto('', { shallow: true, state: { ...page.state, ...state } })`, or before Kit 3
     * `(state) => pushState('', { ...page.state, ...state })`.
     */
    push?: (state: Record<string, unknown>) => unknown;
    /** Goes back one entry. */
    back?: () => void;
}
/** Follows the history from now on, so that an entry left from before a reload is skipped too. */
export declare function listen(): void;
/**
 * Makes the browser's or the phone's Back close the overlay on top instead of leaving the page. Sheets
 * and the phone drawer use it by themselves; an app's own overlay calls `backStack.open` when it opens.
 *
 * An overlay that closes some other way leaves its history entry behind for the next one. Going back
 * from it at once could undo a navigation that the same press started. A later Back skips it.
 *
 * An overlay that is open because of an entry the app added itself, as with SvelteKit's shallow routing,
 * already closes on Back: pass it `history={false}`.
 */
export declare const backStack: {
    /** Sets how entries are added. Call it once, in the browser, before an overlay opens. */
    configure(next: BackStackOptions): void;
    /** Adds an overlay that is now open. `close` runs on Back. Call what it returns once it has closed. */
    open(close: () => void): () => void;
};
