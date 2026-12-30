/**
 * One price level of an order book. `price` is whatever unit the host's formatter reads.
 * Use `bigint` for values past 2^53, such as minor units at a large scale; `OrderBook`
 * sums the totals in the amount's type, so bigint amounts total exactly.
 */
export interface BookLevel<P extends number | bigint = number, A extends number | bigint = P> {
    price: P;
    amount: A;
    /** A short marker drawn beside the price, such as who is quoting the level. */
    tag?: string;
}
/** The side a picked level trades on: picking an ask buys. */
export type BookSide = 'buy' | 'sell';
/** The words of a `DepthChart`. */
export interface DepthChartLabels {
    bids: string;
    asks: string;
    noBids: string;
    noAsks: string;
    /** Shown when both sides are empty. */
    empty: string;
    /** What a bid level's total rests at; `price` is already formatted. */
    orMore: (price: string) => string;
    /** What an ask level's total rests at. */
    orLess: (price: string) => string;
    /** Says how many levels lie beyond the prices the chart spans. */
    outside: (count: number) => string;
}
/** The words of a `PriceChart`. */
export interface PriceChartLabels {
    open: string;
    high: string;
    low: string;
    close: string;
    volume: string;
    up: string;
    down: string;
    noTrades: string;
    /** Shown when there is no price at all. */
    empty: string;
    earlier: string;
    latest: string;
    zoomIn: string;
    zoomOut: string;
    loadingOlder: string;
    olderFailed: string;
    retry: string;
    /** Shown once nothing is older than what shows. */
    start: string;
}
/** What traded in one interval. Prices and volume are in the host's smallest unit. */
export interface Candle {
    /** When the interval starts, in epoch milliseconds. */
    start: number;
    open: bigint;
    high: bigint;
    low: bigint;
    close: bigint;
    volume?: bigint;
}
/** Candles read so far. */
export interface CandleHistory {
    /** Oldest first; intervals without trades left out. */
    candles: Candle[];
    /** The close before the first candle. `null` when nothing is older. */
    previousClose: bigint | null;
}
