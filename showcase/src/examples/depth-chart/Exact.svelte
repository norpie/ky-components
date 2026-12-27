<script lang="ts">
	import { decimals, DepthChart, type BookLevel } from 'ky-components/market';

	// Prices have 18 decimals, and the amounts are past 2^53.
	const SCALE = 18;
	const unit = 10n ** 18n;
	const tick = unit / 10_000n;
	const lot = 9_007_199_254_740_993n;

	const level = (ticks: bigint, amount: bigint): BookLevel<bigint> => ({
		price: ticks * tick,
		amount
	});
	const bids = [level(12_344n, lot), level(12_341n, lot + 2n), level(12_336n, 3n * lot)];
	const asks = [level(12_347n, 2n * lot), level(12_351n, lot), level(12_358n, 2n * lot + 1n)];

	function price(value: bigint, places = 4): string {
		const fraction = String(value % unit).padStart(SCALE, '0');
		return places ? `${value / unit}.${fraction.slice(0, places)}` : String(value / unit);
	}
</script>

<DepthChart
	{bids}
	{asks}
	{tick}
	label="Resting orders, 18 decimals"
	formatPrice={(value) => price(value)}
	formatPriceAxis={(value, step) => price(value, decimals(step, SCALE))}
	formatAmount={(amount) => amount.toLocaleString('en')}
	formatAmountAxis={(amount) => `${(amount / 1_000_000_000_000_000n).toLocaleString('en')} q`}
/>
