/** A value at a time. A `value` of `null` or `NaN` is a gap in the line. */
export interface TimePoint {
    /** An ISO string, epoch milliseconds or a `Date`. A point with an invalid time is left out. */
    at: string | number | Date;
    value: number | null;
    /** The bottom of the band around the value. */
    low?: number | null;
    /** The top of the band around the value. */
    high?: number | null;
}
/** One line of a `LineChart`. */
export interface LineSeries {
    id: string;
    label: string;
    points: TimePoint[];
    /** Any CSS colour. Without one it has the series colour of its position. */
    colour?: string;
}
/** One part of a `Donut`. */
export interface Slice {
    id: string;
    label: string;
    value: number;
    /** Any CSS colour. Without one it has the series colour of its position. */
    colour?: string;
    /** Makes the slice a link. */
    href?: string;
}
/** One part of a bar in `Columns`. */
export interface Segment {
    id: string;
    value: number;
    colour?: string;
    href?: string;
    label?: string;
}
/** One bar of `Columns`, stacked from its segments. */
export interface Column {
    key: string;
    /** Names the column in the tooltip and to a screen reader. The `key` does when it is blank. */
    label: string;
    /** The text on the axis, where that isn't the label. Empty for none. */
    tick?: string;
    segments: Segment[];
}
/** One day of a `Trend`. */
export interface TrendPoint {
    day: string;
    /** `null` is a gap in the line. */
    value: number | null;
}
