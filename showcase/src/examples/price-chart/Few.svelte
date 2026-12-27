<script lang="ts">
	import { PriceChart, type Candle } from 'ky-components/market';

	// Salt: prices in cents a bag.
	const HOUR = 3_600_000;
	const START = Date.UTC(2026, 2, 1);
	const flat = (i: number): Candle => ({
		start: START + i * HOUR,
		open: 232n,
		high: 232n,
		low: 232n,
		close: 232n,
		volume: 40n
	});

	const cases = [
		{ name: 'No trades', candles: [] },
		{
			name: 'One candle',
			candles: [{ start: START, open: 230n, high: 241n, low: 226n, close: 236n, volume: 90n }]
		},
		{ name: 'All equal', candles: Array.from({ length: 12 }, (_, i) => flat(i)) }
	];

	const money = (cents: bigint) => `${cents / 100n}.${String(cents % 100n).padStart(2, '0')}`;
</script>

<div class="grid gap-x-8 gap-y-6 md:grid-cols-2">
	{#each cases as { name, candles } (name)}
		<div class="min-w-0">
			<p class="mb-2 text-sm text-ink">{name}</p>
			<PriceChart
				{candles}
				interval={HOUR}
				label="Salt, {name.toLowerCase()}"
				formatPrice={money}
				formatVolume={(volume) => String(volume)}
				height={220}
			/>
		</div>
	{/each}
</div>
