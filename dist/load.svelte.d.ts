import type { LoadPhase } from './types.js';
/** What a failed read means, as `classify` tells `load`. */
export interface LoadFailure {
    /** `loading` is a server that says "not yet": the data stays and polling goes on. */
    phase: LoadPhase;
    /** The sentence to show. Without one the reader of `failure` words it. */
    message?: string | null;
    /** Seconds to wait before polling again after `limited`. */
    retryAfter?: number | null;
    /** Ends the polling until an input changes or `reload` is called. */
    stop?: boolean;
}
/** Where a read stands. */
export interface Loaded<T> {
    readonly phase: LoadPhase;
    /** The last answer, and null whenever the phase is a failure. */
    readonly data: T | null;
    /** The sentence for the last failed read, also when the data was kept. */
    readonly failure: string | null;
    /** What the last failed read threw. */
    readonly error: unknown;
    /** The data shown is older than a read that failed. */
    readonly stale: boolean;
    /** Reads again with phase `loading`, keeping the data until the answer. */
    reload(): Promise<void>;
    /** Puts an answer in place, as after a save, and drops a read in flight. */
    set(data: T): void;
}
export interface LoadOptions<T> {
    /** A phase means: don't read, drop the data and show this. Reactive. */
    hold?: () => LoadPhase | null | undefined | false;
    /** Keep the data on screen while a changed input is read. */
    keep?: boolean;
    /**
     * Milliseconds between a finished read and the next. A function is given the data. Without a
     * number there is no polling. Reactive.
     */
    every?: number | ((data: T | null) => number | null | false | undefined);
    /**
     * Whose failure leaves the data on screen: a poll's, any read's or none's. Defaults to `polls`.
     * The data of an input that has since changed never stays.
     */
    keepStale?: 'polls' | 'always' | 'never';
    /** What an error means. Defaults to `classifyLoadError`. */
    classify?: (error: unknown) => LoadFailure;
}
/**
 * The default `classify` of `load`. It reads `status`, `message` and `retryAfter` off the error.
 * The message is used only with a numeric `status`: a `fetch` that got no answer rejects in the
 * browser's own words.
 */
export declare function classifyLoadError(error: unknown): LoadFailure;
/**
 * Runs `read` now and whenever a reactive value it reads changes, and can poll. Call it while a
 * component is being set up. The component's end aborts the read.
 *
 * Svelte tracks `read` only up to its first `await`, so use route params and other inputs before
 * that.
 */
export declare function load<T>(read: (signal: AbortSignal) => Promise<T>, options?: LoadOptions<T>): Loaded<T>;
