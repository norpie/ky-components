import type { BookLevel } from './types.js';
export interface DepthPoint {
    price: bigint;
    total: bigint;
}
/** Levels best first, to running totals. */
export declare function cumulative(levels: BookLevel<bigint>[]): DepthPoint[];
/**
 * The prices the chart spans: around the middle of the best bid and ask (or the best price of the
 * only side), a little past the furthest level but at most 20% each way, and wide enough that
 * both best prices show, also in a crossed book. `null` for an empty book.
 */
export declare function depthRange(bids: DepthPoint[], asks: DepthPoint[], tick: bigint): {
    low: bigint;
    high: bigint;
} | null;
export interface DepthStop {
    side: 'bid' | 'ask';
    price: bigint;
}
/** One stop for each price of each side, lowest price first, and a bid before an ask. */
export declare function depthStops(bids: DepthPoint[], asks: DepthPoint[]): DepthStop[];
/**
 * The outline of one side on a box of `width` by `height`: from its best level outwards, a step at
 * each level, flat to `edge` after the last. `x` and `y` place a price and a total. With `area`
 * it closes along the bottom.
 */
export declare function depthPath(points: DepthPoint[], x: (price: bigint) => number, y: (total: bigint) => number, edge: number, bottom: number, area?: boolean): string;
/** What rests at `price` or better; `null` in the spread or when that side is empty. */
export declare function depthAt(bids: DepthPoint[], asks: DepthPoint[], price: bigint): {
    side: 'bid' | 'ask';
    total: bigint;
} | null;
