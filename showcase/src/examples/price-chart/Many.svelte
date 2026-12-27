<script lang="ts">
	import { PriceChart, type Candle } from 'ky-components/market';

	// Coal: 20,000 minutes, prices in cents a tonne.
	const MINUTE = 60_000;
	const END = Date.UTC(2026, 2, 1);

	let seed = 11;
	const up = (below: number) => (seed = (seed * 48271) % 2147483647) % below;
	let close = 40_000n;
	const candles: Candle[] = Array.from({ length: 20_000 }, (_, i) => {
		const open = close;
		close = open + BigInt(up(41) - 20);
		return {
			start: END - (20_000 - i) * MINUTE,
			open,
			high: (open > close ? open : close) + BigInt(up(12)),
			low: (open < close ? open : close) - BigInt(up(12)),
			close,
			volume: BigInt(1 + up(60))
		};
	});

	const money = (cents: bigint) => `${cents / 100n}.${String(cents % 100n).padStart(2, '0')}`;
</script>

<PriceChart
	{candles}
	interval={MINUTE}
	label="Coal, price a tonne"
	formatPrice={money}
	formatVolume={(volume) => String(volume)}
	wheelZoom
/>
