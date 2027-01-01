/**
 * Marks where each run of consecutive messages with the same key starts and ends, for a
 * `Message`'s `first`. `by` gives the key, such as the speaker's name, and keys are compared with
 * `Object.is`.
 */
export declare function groupMessages<T>(items: T[], by: (item: T) => unknown): {
    item: T;
    first: boolean;
    last: boolean;
}[];
