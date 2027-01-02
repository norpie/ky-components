import { type PlotSeries, type XLabel } from './plot.js';
interface Props {
    label: string;
    height: number;
    series: PlotSeries[];
    format: (value: number) => string;
    /** A value on the axis, where that differs. */
    formatAxis?: (value: number) => string;
    /** A position on the x axis in words, for the tooltip and a screen reader. */
    formatX: (x: number) => string;
    /** Names a stop whose x can change with new data. Without it the x is what stays. */
    stopKey?: (x: number) => string;
    xLabels: (first: number, last: number, width: number) => XLabel[];
    zero?: boolean;
    /** Fills between each line and the baseline. */
    area?: boolean;
    /** Round ticks with their lines. Without it only the lowest and highest value. */
    grid?: boolean;
    reference?: {
        value: number;
        label: string;
    };
    rangeLabel?: string;
    /** Points further apart than this aren't joined. */
    maxGap?: number;
    legend?: boolean;
    empty?: string;
    /** Stands for a value that a series doesn't have. */
    noData?: string;
    summary?: string;
    class?: string;
}
/**
 * The drawing and reading of a chart of lines over a numeric axis. `TimeChart` and `LineChart`
 * turn their data into its series.
 */
declare const Plot: import("svelte").Component<Props, {}, "">;
type Plot = ReturnType<typeof Plot>;
export default Plot;
