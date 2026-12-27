<script lang="ts">
	import { decimals, PriceChart, type Candle } from 'ky-components/market';

	const DAY = 86_400_000;
	const START = Date.UTC(2026, 0, 1);

	// Made-up days of trade around `base`, moving in steps of `unit`.
	const days = (base: bigint, unit: bigint, volume?: bigint): Candle[] =>
		Array.from({ length: 40 }, (_, i) => {
			const at = (day: number) =>
				base + BigInt(Math.round(25 + 18 * Math.sin(day / 6) + 6 * Math.sin(day * 2))) * unit;
			const open = at(i);
			const close = at(i + 1);
			return {
				start: START + i * DAY,
				open,
				high: (open > close ? open : close) + 4n * unit,
				low: (open < close ? open : close) - 4n * unit,
				close,
				volume: volume === undefined ? undefined : volume + BigInt((i * 13) % 40)
			};
		});

	function fixed(value: bigint, scale: number, places: number): string {
		const unit = 10n ** BigInt(scale);
		const whole = (value / unit).toLocaleString('en');
		const fraction = String(value % unit).padStart(scale, '0');
		return places ? `${whole}.${fraction.slice(0, places)}` : whole;
	}

	// Prices past 2^53, with 18 decimals; then prices far below one.
	const large = days(123_456_789n * 10n ** 18n, 10n ** 16n, 9_007_199_254_740_993n);
	const small = days(12_000n, 3n, 500n);
	const cloth = days(1850n, 1n);
</script>

<div class="grid gap-6">
	<div class="min-w-0">
		<p class="mb-2 text-sm text-ink">Very large prices and volumes</p>
		<PriceChart
			candles={large}
			interval={DAY}
			label="Very large prices"
			formatPrice={(value) => fixed(value, 18, 2)}
			formatPriceAxis={(value, step) => fixed(value, 18, decimals(step, 18))}
			formatVolume={(volume) => volume.toLocaleString('en')}
			tick={10n ** 16n}
			height={240}
		/>
	</div>
	<div class="min-w-0">
		<p class="mb-2 text-sm text-ink">Very small prices</p>
		<PriceChart
			candles={small}
			interval={DAY}
			label="Very small prices"
			formatPrice={(value) => fixed(value, 12, 12)}
			formatPriceAxis={(value, step) => fixed(value, 12, decimals(step, 12))}
			formatVolume={(volume) => String(volume)}
			height={240}
		/>
	</div>
	<div class="min-w-0">
		<p class="mb-2 text-sm text-ink">No volume</p>
		<PriceChart
			candles={cloth}
			interval={DAY}
			label="Cloth, price a roll"
			formatPrice={(value) => fixed(value, 2, 2)}
			height={240}
		/>
	</div>
</div>
