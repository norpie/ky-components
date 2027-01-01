/** "1:05", or "1:02:05" from an hour on. */
export declare function clock(seconds: number): string;
/** "1 minute 5 seconds", for a screen reader. */
export declare function spoken(seconds: number): string;
/** The index of the last of `items` that has started by `time`, or -1. */
export declare function startedBy(items: {
    start?: number;
}[], time: number): number;
