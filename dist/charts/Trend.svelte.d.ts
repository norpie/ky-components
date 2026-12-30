import type { TrendPoint } from './types.js';
interface Props {
    /** One a day, in order. They stand evenly, whatever the dates. */
    points: TrendPoint[];
    /** The chart's accessible name. */
    label: string;
    /** A value as the tooltip and a screen reader get it. */
    format: (value: number) => string;
    /** Any CSS colour. */
    colour?: string;
    /** A value as the axis writes it, where that is shorter than `format`. */
    formatAxis?: (value: number) => string;
    /** A day as the axis, the tooltip and a screen reader get it. */
    formatDay?: (day: string) => string;
    /** Of the plot and its axes, in px. */
    height?: number;
    /** Shown when there is no value to draw. */
    empty?: string;
    /** Stands for a day without a value. */
    noData?: string;
    /** Describes the data to a screen reader, instead of the lowest, highest and latest values. */
    summary?: string;
    class?: string;
}
declare const Trend: import("svelte").Component<Props, {}, "">;
type Trend = ReturnType<typeof Trend>;
export default Trend;
