import type { BookLevel, DepthChartLabels } from './types.js';
interface Props {
    /** Best first, in the host's smallest units. */
    bids: BookLevel<bigint>[];
    asks: BookLevel<bigint>[];
    /** The chart's accessible name. */
    label: string;
    formatPrice: (price: bigint) => string;
    formatAmount: (amount: bigint) => string;
    /** A price on the axis, where that differs. `step` is the gap between the axis's prices. */
    formatPriceAxis?: (price: bigint, step: bigint) => string;
    formatAmountAxis?: (amount: bigint, step: bigint) => string;
    /** The smallest step between two prices. */
    tick?: bigint;
    /** Of the plot and its price axis: px, or a CSS length such as a variable a class sets. */
    height?: number | string;
    labels?: Partial<DepthChartLabels>;
    /** Describes the book to a screen reader, instead of its levels, best prices and totals. */
    summary?: string;
    class?: string;
}
/**
 * What rests in an order book, as running totals out from the best price of each side: bids to the
 * left, asks to the right. A level is read by pointer, finger or keyboard.
 */
declare const DepthChart: import("svelte").Component<Props, {}, "">;
type DepthChart = ReturnType<typeof DepthChart>;
export default DepthChart;
