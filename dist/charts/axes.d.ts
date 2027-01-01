/**
 * About four round gridlines spanning every value that is finite, with the range they cover.
 * `zero` takes 0 into the range. With `format`, no tick reads the same as the next: the step grows,
 * or, where that would more than double the range of values that differ, repeats are left out. All
 * zeros have a range of 0 to 1. Without any value it is that too, and there are no ticks.
 */
export declare function valueTicks(values: number[], { format, zero }?: {
    format?: (value: number) => string;
    zero?: boolean;
}): {
    low: number;
    high: number;
    ticks: number[];
};
/**
 * At most `most` round times between `first` and `last`, in epoch milliseconds, from
 * milliseconds to centuries apart. From an hour up they follow the reader's clock and calendar,
 * or UTC's with `utc`: days are at midnight and weeks start on Monday.
 */
export declare function timeTicks(first: number, last: number, most?: number, utc?: boolean): number[];
/**
 * A time as an axis writes it. `spacing` is the gap between ticks in milliseconds and sets how
 * fine the text is, from milliseconds to years. Without it, midnight is the date and any other
 * time the time of day. With `utc` it is written as UTC's clock and calendar have it.
 */
export declare function timeLabel(time: number, spacing?: number, utc?: boolean): string;
/**
 * The colour of the series at `index`, from 0. There are eight, never repeated: from the ninth on
 * a series is faint ink.
 */
export declare function seriesColour(index: number): string;
