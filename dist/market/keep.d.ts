/**
 * Returns what it made last while `key` is the same, and makes it anew for another key or none. For
 * the figures in texts that a screen reader may speak whenever they change; the words around them
 * are the caller's to add, so that a new format shows at once.
 */
export declare function keep<T>(): (key: string | undefined, make: () => T) => T;
