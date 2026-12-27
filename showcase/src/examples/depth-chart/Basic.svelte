<script lang="ts">
	import { DepthChart, type BookLevel } from 'ky-components/market';

	// Wheat: prices in cents a sack, amounts in sacks.
	const level = (price: bigint, amount: bigint): BookLevel<bigint> => ({ price, amount });
	const bids = [
		level(858n, 120n),
		level(856n, 340n),
		level(853n, 90n),
		level(850n, 610n),
		level(845n, 280n),
		level(838n, 450n),
		level(830n, 700n),
		level(640n, 900n)
	];
	const asks = [
		level(861n, 80n),
		level(862n, 260n),
		level(866n, 410n),
		level(870n, 150n),
		level(878n, 520n),
		level(885n, 230n),
		level(892n, 480n)
	];

	const money = (cents: bigint) => `${cents / 100n}.${String(cents % 100n).padStart(2, '0')}`;
	const sacks = (amount: bigint) => amount.toLocaleString('en');
</script>

<DepthChart {bids} {asks} label="Wheat, resting orders" formatPrice={money} formatAmount={sacks} />
