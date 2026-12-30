import type { Candle, CandleHistory } from './types.js';
/** A candle on the grid of its interval: bucket `b` starts at `origin + b * interval`. */
export type Bucketed = Candle & {
    bucket: number;
    traded: boolean;
};
export interface BucketedHistory {
    candles: Bucketed[];
    previousClose: bigint | null;
    origin: number;
    interval: number;
}
/**
 * Adds a page of older candles in front; candles it shares with the history are dropped from it.
 * An empty page means that nothing is older.
 */
export declare function prependCandles(history: CandleHistory, older: CandleHistory): CandleHistory;
/**
 * Merges a poll of the newest candles, at most `limit` of them. The page replaces everything from
 * its first candle on, so the last held candle takes the page's version. `null` when the page is
 * full and starts after the last held candle: something may lie between, and the caller must
 * start over.
 */
export declare function refreshCandles(history: CandleHistory, newest: CandleHistory, limit: number): CandleHistory | null;
/**
 * Candles with their buckets, ascending. The grid runs through the first candle's start, and of
 * two candles in one bucket the later one stays.
 */
export declare function toBuckets(candles: Candle[], interval: number): {
    origin: number;
    candles: Bucketed[];
};
/**
 * Candles for buckets `from..to` inclusive. Buckets without trades are flat at the last close
 * with zero volume; nothing is made up before the first known price or after `newest`.
 */
export declare function candlesIn(history: BucketedHistory, from: number, to: number, newest: number): Bucketed[];
/**
 * The closes of every interval that starts in `from..to` (epoch milliseconds), for a price line.
 * An interval without trades closes at the last close.
 */
export declare function closes(history: CandleHistory, interval: number, from: number, to: number): bigint[];
