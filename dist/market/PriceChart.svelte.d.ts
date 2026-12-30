import type { Snippet } from 'svelte';
import type { LoadPhase } from '../types.js';
import type { Candle, PriceChartLabels } from './types.js';
interface Props {
    /** Oldest first, in the host's smallest units; intervals without trades left out. */
    candles: Candle[];
    /** How long each candle is, in milliseconds. */
    interval: number;
    /** The close before the first candle. `null` when nothing is older. */
    previousClose?: bigint | null;
    /** The chart's accessible name. */
    label: string;
    formatPrice: (price: bigint) => string;
    /** A price on the axis, where that differs. `step` is the gap between the axis's prices. */
    formatPriceAxis?: (price: bigint, step: bigint) => string;
    /** Shows a volume strip, where the candles have volumes. */
    formatVolume?: (volume: bigint) => string;
    /** The smallest step between two prices. */
    tick?: bigint;
    /**
     * The time now, in epoch milliseconds: intervals up to it are drawn, flat without trades.
     * Without it the last candle is the newest.
     */
    now?: number;
    /** Whether there is older history, and where asking for it stands. */
    older?: 'more' | 'loading' | 'failed' | 'end';
    /** Asks for the candles before the first one. */
    onolder?: () => void;
    /** Which candle is read, whenever that or its figures change. `undefined` when none is. */
    onread?: (candle: Candle | undefined) => void;
    /** Where the host's first fetch stands. */
    state?: LoadPhase;
    /** Replaces the sentence of the `failed` state. */
    failure?: string;
    onretry?: () => void;
    /** Times on UTC's calendar, not the reader's. On from a day's interval up. */
    utc?: boolean;
    /** A candle's time as the tooltip and a screen reader get it. */
    formatTime?: (time: number) => string;
    /** A time on the axis. `spacing` is the gap between ticks in milliseconds. */
    formatTick?: (time: number, spacing: number) => string;
    /** Shown over the plot, at the left, such as a choice of interval. */
    actions?: Snippet;
    /** Buttons to go earlier, to the latest and to zoom. */
    controls?: boolean;
    /** Says under the plot how up and down candles look. */
    legend?: boolean;
    /** Makes a plain wheel zoom. Without it that takes Ctrl or Cmd, and the page scrolls. */
    wheelZoom?: boolean;
    /** Of the plot and its time axis: px, or a CSS length such as a variable a class sets. */
    height?: number | string;
    labels?: Partial<PriceChartLabels>;
    /** Describes the candles to a screen reader, instead of their count, span and prices. */
    summary?: string;
    class?: string;
}
/**
 * Candles over time, with a volume strip, that pan and zoom and ask for older history as the user
 * goes back. A candle is read by mouse, tap, hold and slide, or keyboard. It fetches nothing: the
 * host passes the candles and answers `onolder`.
 *
 * The view starts over when `interval` changes. For another market, recreate the chart with
 * `{#key}`.
 */
declare const PriceChart: import("svelte").Component<Props, {}, "">;
type PriceChart = ReturnType<typeof PriceChart>;
export default PriceChart;
