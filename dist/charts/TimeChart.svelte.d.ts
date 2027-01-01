import type { TimePoint } from './types.js';
interface Props {
    points: TimePoint[];
    /** The chart's accessible name. */
    label: string;
    /** A value as the axis and the tooltip write it. */
    format: (value: number) => string;
    /** A value on the axis, where that is shorter than `format`. */
    formatAxis?: (value: number) => string;
    /** Two points further apart than this many milliseconds aren't joined. */
    maxGap?: number;
    /** What the shaded band means, shown in the tooltip beside its ends. */
    rangeLabel?: string;
    /** A dashed horizontal line, such as a target, named under the chart. */
    reference?: {
        value: number;
        label: string;
    };
    /** Names the main line, needed once there is a second. */
    seriesLabel?: string;
    /** A second line on the same axes. */
    compare?: {
        points: TimePoint[];
        label: string;
        colour?: string;
    };
    /** Of the plot and its axes, in px. The legend comes under it. */
    height?: number;
    /** Any CSS colour for the main line. */
    colour?: string;
    /** Takes 0 into the value axis. */
    zero?: boolean;
    /** A time as the tooltip and a screen reader get it. */
    formatTime?: (time: number) => string;
    /** A time on the axis. `spacing` is the gap between ticks in milliseconds. */
    formatTick?: (time: number, spacing: number) => string;
    /** Shows the legend, which there is with a second line or a reference. */
    legend?: boolean;
    /** Shown when there is no value to draw. */
    empty?: string;
    /** Stands for a time at which a line has no value. */
    noData?: string;
    /** Describes the data to a screen reader, instead of the lowest, highest and latest values. */
    summary?: string;
    class?: string;
}
declare const TimeChart: import("svelte").Component<Props, {}, "">;
type TimeChart = ReturnType<typeof TimeChart>;
export default TimeChart;
