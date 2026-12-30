/** Where `value` lies from `low` (0) to `high` (1); the middle when they are equal. */
export declare function fractionOf(value: bigint, low: bigint, high: bigint): number;
/** The price `fraction` of the way down from `high` to `low`, rounded to `tick`. */
export declare function priceAt(fraction: number, low: bigint, high: bigint, tick: bigint): bigint;
