export interface SearchOptions {
    /** Milliseconds of no typing before the question is asked. Defaults to 200. */
    delay?: number;
    /** Characters below which nothing is asked. With 0 the empty text is asked too. Defaults to 1. */
    min?: number;
    /** The text to start with, asked at once. */
    initial?: string;
}
/** A search as its text is typed. */
export interface Search<R> {
    /** The text as typed. Setting it asks after the delay. */
    query: string;
    /** The last answer. It stays while the next is on its way. */
    readonly results: R | null;
    /** The text `results` answers. */
    readonly asked: string | null;
    /** A question is waiting out the delay or on its way. */
    readonly loading: boolean;
    /** What the last question threw. */
    readonly error: unknown;
    /** Asks without waiting out the delay, also about the text asked last, as after a filter changed. */
    now(): void;
    clear(): void;
}
/**
 * Asks `ask` about a text as it is typed, debounced, so that only the answer to the last question
 * is used. The text is trimmed. Call it while a component is being set up.
 */
export declare function createSearch<R>(ask: (query: string, signal: AbortSignal) => Promise<R>, { delay, min, initial }?: SearchOptions): Search<R>;
