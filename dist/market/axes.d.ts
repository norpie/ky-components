import type { Candle } from './types.js';
/**
 * At most `most` round prices (1, 2 or 5 times a power of ten, never a step under `least`) within
 * `low..high`, which are not negative.
 */
export declare function priceTicks(low: bigint, high: bigint, most: number, least?: bigint): {
    step: bigint;
    values: bigint[];
};
/** How many decimals a label of a multiple of `step` needs, where a price has `scale` of them. */
export declare function decimals(step: bigint, scale: number): number;
/** Lowest low to highest high with about 6% room each side; `null` with no candles. */
export declare function priceRange(candles: Candle[], tick: bigint): {
    low: bigint;
    high: bigint;
} | null;
/**
 * `priceTicks`, with the step grown until no two neighbours read the same, the ticks just outside
 * the range among them: a lone label would otherwise stand at a price its text misstates.
 */
export declare function readableTicks(low: bigint, high: bigint, most: number, least: bigint, format: (value: bigint, step: bigint) => string): {
    step: bigint;
    values: bigint[];
};
export interface PriceLabel {
    /** Where along `low..high`, from 0 to 1. */
    x: number;
    text: string;
    value: bigint;
}
/** Labels for a price axis along `width` px: as many round prices as fit beside each other. */
export declare function priceLabels(low: bigint, high: bigint, width: number, least: bigint, format: (value: bigint, step: bigint) => string): PriceLabel[];
