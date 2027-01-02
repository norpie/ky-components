import type { LineSeries } from './types.js';
interface Props {
    /** Coloured in this order unless a series says its `colour`. */
    series: LineSeries[];
    /** The chart's accessible name. */
    label: string;
    /** A value as the axis and the tooltip write it. */
    format: (value: number) => string;
    /** A value on the axis, where that is shorter than `format`. */
    formatAxis?: (value: number) => string;
    /** Two points further apart than this many milliseconds aren't joined. */
    maxGap?: number;
    /** A dashed horizontal line, such as a limit, named under the chart. */
    reference?: {
        value: number;
        label: string;
    };
    /** Takes 0 into the value axis. */
    zero?: boolean;
    /** A time as the tooltip and a screen reader get it. */
    formatTime?: (time: number) => string;
    /** A time on the axis. `spacing` is the gap between ticks in milliseconds. */
    formatTick?: (time: number, spacing: number) => string;
    /** Shows the legend, which there is with two series or a reference. */
    legend?: boolean;
    /** Shown when there is no value to draw. */
    empty?: string;
    /** Stands for a time at which a series has no value. */
    noData?: string;
    /** Describes the data to a screen reader, instead of each series' lowest, highest and latest. */
    summary?: string;
    /** Of the plot and its axes, in px. The legend comes under it. */
    height?: number;
    class?: string;
}
declare const LineChart: import("svelte").Component<Props, {}, "">;
type LineChart = ReturnType<typeof LineChart>;
export default LineChart;
