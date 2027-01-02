/** Where `value` lies from `low` (0) to `high` (1); the middle when they are equal. */
export function fractionOf(value, low, high) {
    if (high === low)
        return 0.5;
    // Subtracted first: two large prices close together are the same `number`.
    return Number(value - low) / Number(high - low);
}
/** The price `fraction` of the way down from `high` to `low`, rounded to `tick`. */
export function priceAt(fraction, low, high, tick) {
    const parts = BigInt(Math.round(Math.min(Math.max(fraction, 0), 1) * 1_000_000));
    const price = high - ((high - low) * parts) / 1000000n;
    if (tick <= 1n)
        return price;
    return ((price + tick / 2n) / tick) * tick;
}
