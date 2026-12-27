/** Where `value` lies from `low` (0) to `high` (1); the middle when they are equal. */
export function fractionOf(value: bigint, low: bigint, high: bigint): number {
	if (high === low) return 0.5;
	// Subtracted first: two large prices close together are the same `number`.
	return Number(value - low) / Number(high - low);
}

/** The price `fraction` of the way down from `high` to `low`, rounded to `tick`. */
export function priceAt(fraction: number, low: bigint, high: bigint, tick: bigint): bigint {
	const parts = BigInt(Math.round(Math.min(Math.max(fraction, 0), 1) * 1_000_000));
	const price = high - ((high - low) * parts) / 1_000_000n;
	if (tick <= 1n) return price;
	return ((price + tick / 2n) / tick) * tick;
}
