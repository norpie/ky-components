import type { BookLevel } from './types.js';

export interface DepthPoint {
	price: bigint;
	total: bigint;
}

/** Levels best first, to running totals. */
export function cumulative(levels: BookLevel<bigint>[]): DepthPoint[] {
	let total = 0n;
	return levels.map((level) => {
		total += level.amount;
		return { price: level.price, total };
	});
}

const MAX_REACH_PERCENT = 20n;

/**
 * The prices the chart spans: around the middle of the best bid and ask (or the best price of the
 * only side), a little past the furthest level but at most 20% each way, and wide enough that
 * both best prices show, also in a crossed book. `null` for an empty book.
 */
export function depthRange(
	bids: DepthPoint[],
	asks: DepthPoint[],
	tick: bigint
): { low: bigint; high: bigint } | null {
	const bestBid = bids[0]?.price;
	const bestAsk = asks[0]?.price;
	if (bestBid === undefined && bestAsk === undefined) return null;
	const unit = tick > 0n ? tick : 1n;
	const middle =
		bestBid !== undefined && bestAsk !== undefined
			? (bestBid + bestAsk) / 2n
			: (bestBid ?? bestAsk ?? 0n);
	const worstBid = bids[bids.length - 1]?.price ?? middle;
	const worstAsk = asks[asks.length - 1]?.price ?? middle;
	let reach = middle - worstBid > worstAsk - middle ? middle - worstBid : worstAsk - middle;
	// The furthest level needs some width past it, or its total is only a bare upright on the edge.
	reach += reach / 10n > unit ? reach / 10n : unit;
	const cap = (middle * MAX_REACH_PERCENT) / 100n;
	if (reach > cap) reach = cap;
	if (bestBid !== undefined && bestAsk !== undefined) {
		const spread = bestAsk > bestBid ? bestAsk - bestBid : bestBid - bestAsk;
		if (spread > reach) reach = spread;
	}
	if (reach < unit) reach = unit;
	const low = middle - reach;
	return { low: low < 0n ? 0n : low, high: middle + reach };
}

export interface DepthStop {
	side: 'bid' | 'ask';
	price: bigint;
}

/** One stop for each price of each side, lowest price first, and a bid before an ask. */
export function depthStops(bids: DepthPoint[], asks: DepthPoint[]): DepthStop[] {
	const stops: DepthStop[] = [];
	for (const [side, points] of [
		['bid', bids],
		['ask', asks]
	] as const) {
		for (const price of new Set(points.map((point) => point.price))) stops.push({ side, price });
	}
	return stops.sort((a, b) => (a.price < b.price ? -1 : a.price > b.price ? 1 : 0));
}

/**
 * The outline of one side on a box of `width` by `height`: from its best level outwards, a step at
 * each level, flat to `edge` after the last. `x` and `y` place a price and a total. With `area`
 * it closes along the bottom.
 */
export function depthPath(
	points: DepthPoint[],
	x: (price: bigint) => number,
	y: (total: bigint) => number,
	edge: number,
	bottom: number,
	area = false
): string {
	const first = points[0];
	if (!first) return '';
	const place = (value: number) => Math.round(value * 100) / 100;
	const start = place(x(first.price));
	let path = area
		? `M${start},${bottom}V${place(y(first.total))}`
		: `M${start},${place(y(first.total))}`;
	for (const point of points.slice(1)) {
		path += `H${place(x(point.price))}V${place(y(point.total))}`;
	}
	path += `H${edge}`;
	return area ? `${path}V${bottom}Z` : path;
}

/** What rests at `price` or better; `null` in the spread or when that side is empty. */
export function depthAt(
	bids: DepthPoint[],
	asks: DepthPoint[],
	price: bigint
): { side: 'bid' | 'ask'; total: bigint } | null {
	const bestBid = bids[0];
	if (bestBid && price <= bestBid.price) {
		let total = bestBid.total;
		for (const point of bids) {
			if (point.price < price) break;
			total = point.total;
		}
		return { side: 'bid', total };
	}
	const bestAsk = asks[0];
	if (bestAsk && price >= bestAsk.price) {
		let total = bestAsk.total;
		for (const point of asks) {
			if (point.price > price) break;
			total = point.total;
		}
		return { side: 'ask', total };
	}
	return null;
}
