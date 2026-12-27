<script lang="ts">
	import { SegmentedControl } from 'ky-components';
	import { PriceChart, type Candle } from 'ky-components/market';

	// Timber: prices in cents a load, volumes in loads.
	const items = [
		{ value: '15m', label: '15m' },
		{ value: '1h', label: '1h' },
		{ value: '1d', label: '1d' }
	];
	const intervals: Record<string, number> = { '15m': 900_000, '1h': 3_600_000, '1d': 86_400_000 };
	let choice = $state('1h');
	let interval = $derived(intervals[choice]);

	// Made-up prices: the same walk for the same interval.
	function walk(interval: number): Candle[] {
		let seed = 7 + interval;
		const up = (below: number) => (seed = (seed * 48271) % 2147483647) % below;
		let close = 4100n;
		return Array.from({ length: 300 }, (_, i) => {
			const open = close;
			close = open + BigInt(up(41) - 20);
			return {
				start: Date.UTC(2026, 2, 1) - (300 - i) * interval,
				open,
				high: (open > close ? open : close) + BigInt(up(12)),
				low: (open < close ? open : close) - BigInt(up(12)),
				close,
				volume: BigInt(10 + up(200))
			};
		});
	}
	let candles = $derived(walk(interval));

	const money = (cents: bigint) => `${cents / 100n}.${String(cents % 100n).padStart(2, '0')}`;
</script>

<PriceChart
	{candles}
	{interval}
	label="Timber, price a load"
	formatPrice={money}
	formatVolume={(volume) => volume.toLocaleString('en')}
>
	{#snippet actions()}
		<SegmentedControl {items} label="Candle interval" bind:value={choice} />
	{/snippet}
</PriceChart>
