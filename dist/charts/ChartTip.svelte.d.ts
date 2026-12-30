import type { Snippet } from 'svelte';
interface Props {
    /** Where the pointer is, in the coordinates of the positioned element around the tooltip. */
    x: number;
    y: number;
    /** The width of that element. The tooltip is kept inside it, unless it is too narrow for one. */
    within: number;
    /** How far over `y` the tooltip ends, in px. A finger needs more than a mouse. */
    above?: number;
    /** Puts it this many px beside `x` instead of over it, where it would cover what it describes. */
    beside?: number;
    /** Lets it grow wider, for so many rows that wrapping them would cover the chart. */
    wide?: boolean;
    children: Snippet;
    class?: string;
}
declare const ChartTip: import("svelte").Component<Props, {}, "">;
type ChartTip = ReturnType<typeof ChartTip>;
export default ChartTip;
