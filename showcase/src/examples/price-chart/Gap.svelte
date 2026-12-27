<script lang="ts">
	import { PriceChart, type Candle } from 'ky-components/market';

	// Wool: prices in cents a bale. Nothing traded for 18 hours, nor in the last 6.
	const HOUR = 3_600_000;
	const START = Date.UTC(2026, 2, 1);

	const price = (hour: number) =>
		BigInt(Math.round(5200 + 60 * Math.sin(hour / 9) + 20 * Math.sin(hour * 2)));

	const candles: Candle[] = [...Array(60).keys()]
		.filter((hour) => hour < 24 || hour >= 42)
		.map((hour) => {
			const open = price(hour);
			const close = price(hour + 1);
			return {
				start: START + hour * HOUR,
				open,
				high: (open > close ? open : close) + 14n,
				low: (open < close ? open : close) - 14n,
				close,
				volume: BigInt(3 + ((hour * 17) % 30))
			};
		});

	const money = (cents: bigint) => `${cents / 100n}.${String(cents % 100n).padStart(2, '0')}`;
</script>

<PriceChart
	{candles}
	interval={HOUR}
	now={START + 65 * HOUR}
	label="Wool, price a bale"
	formatPrice={money}
	formatVolume={(volume) => String(volume)}
/>
