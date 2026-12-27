import type { Candle, CandleHistory } from './types.js';

/** A candle on the grid of its interval: bucket `b` starts at `origin + b * interval`. */
export type Bucketed = Candle & { bucket: number; traded: boolean };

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
export function prependCandles(history: CandleHistory, older: CandleHistory): CandleHistory {
	const first = history.candles[0]?.start ?? Infinity;
	const added = older.candles.filter((candle) => candle.start < first);
	if (added.length === 0) {
		return older.candles.length === 0 ? { ...history, previousClose: null } : history;
	}
	return { candles: [...added, ...history.candles], previousClose: older.previousClose };
}

/**
 * Merges a poll of the newest candles, at most `limit` of them. The page replaces everything from
 * its first candle on, so the last held candle takes the page's version. `null` when the page is
 * full and starts after the last held candle: something may lie between, and the caller must
 * start over.
 */
export function refreshCandles(
	history: CandleHistory,
	newest: CandleHistory,
	limit: number
): CandleHistory | null {
	const first = newest.candles[0];
	if (!first) return history;
	const last = history.candles[history.candles.length - 1];
	if (last && first.start > last.start && newest.candles.length >= limit) return null;
	const kept = history.candles.filter((candle) => candle.start < first.start);
	return {
		candles: [...kept, ...newest.candles],
		previousClose: kept.length > 0 ? history.previousClose : newest.previousClose
	};
}

/**
 * Candles with their buckets, ascending. The grid runs through the first candle's start, and of
 * two candles in one bucket the later one stays.
 */
export function toBuckets(
	candles: Candle[],
	interval: number
): { origin: number; candles: Bucketed[] } {
	const sorted = candles.every((candle, i) => i === 0 || candles[i - 1].start <= candle.start)
		? candles
		: [...candles].sort((a, b) => a.start - b.start);
	const origin = sorted.length > 0 ? ((sorted[0].start % interval) + interval) % interval : 0;
	const out: Bucketed[] = [];
	for (const candle of sorted) {
		// Rounded: days that start at local midnight are an hour off the grid after a clock change.
		const bucket = Math.round((candle.start - origin) / interval);
		const next = { ...candle, bucket, traded: true };
		if (out[out.length - 1]?.bucket === bucket) out[out.length - 1] = next;
		else out.push(next);
	}
	return { origin, candles: out };
}

function lowerBound(candles: Bucketed[], bucket: number): number {
	let low = 0;
	let high = candles.length;
	while (low < high) {
		const mid = (low + high) >> 1;
		if (candles[mid].bucket < bucket) low = mid + 1;
		else high = mid;
	}
	return low;
}

/**
 * Candles for buckets `from..to` inclusive. Buckets without trades are flat at the last close
 * with zero volume; nothing is made up before the first known price or after `newest`.
 */
export function candlesIn(
	history: BucketedHistory,
	from: number,
	to: number,
	newest: number
): Bucketed[] {
	const { candles, previousClose, origin, interval } = history;
	let low = Math.ceil(from);
	const end = Math.min(Math.floor(to), newest);
	if (previousClose === null) {
		if (candles.length === 0) return [];
		low = Math.max(low, candles[0].bucket);
	}
	let index = lowerBound(candles, low);
	let before: Bucketed | undefined = candles[index - 1];
	let price = before ? before.close : previousClose;
	const out: Bucketed[] = [];
	for (let bucket = low; bucket <= end; bucket += 1) {
		const held = candles[index];
		if (held && held.bucket === bucket) {
			out.push(held);
			before = held;
			price = held.close;
			index += 1;
		} else if (price !== null) {
			out.push({
				bucket,
				start: before
					? before.start + (bucket - before.bucket) * interval
					: origin + bucket * interval,
				open: price,
				high: price,
				low: price,
				close: price,
				volume: 0n,
				traded: false
			});
		}
	}
	return out;
}

/**
 * The closes of every interval that starts in `from..to` (epoch milliseconds), for a price line.
 * An interval without trades closes at the last close.
 */
export function closes(
	history: CandleHistory,
	interval: number,
	from: number,
	to: number
): bigint[] {
	const { origin, candles } = toBuckets(history.candles, interval);
	const first = Math.ceil((from - origin) / interval);
	const last = Math.floor((to - origin) / interval);
	const series = { candles, previousClose: history.previousClose, origin, interval };
	// One more on each side, since a start can be off the grid.
	return candlesIn(series, first - 1, last + 1, last + 1)
		.filter((candle) => candle.start >= from && candle.start <= to)
		.map((candle) => candle.close);
}
