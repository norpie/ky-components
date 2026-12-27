<script lang="ts">
	import { decimals, priceTicks } from 'ky-components/market';

	/** A price with `scale` decimals in its unit, written with `places` of them. */
	function write(value: bigint, scale: number, places: number): string {
		const digits = String(value).padStart(scale + 1, '0');
		const point = digits.length - scale;
		const whole = digits.slice(0, point);
		return places ? `${whole}.${digits.slice(point, point + places)}` : whole;
	}

	function ticks(low: bigint, high: bigint, scale: number, tick = 1n) {
		const { step, values } = priceTicks(low, high, 5, tick);
		const places = decimals(step, scale);
		return values.map((value) => write(value, scale, places)).join(', ');
	}

	const rows = [
		{ range: 'Timber, 1.37 to 84.21 in cents', ticks: ticks(137n, 8421n, 2) },
		{ range: 'Copper, 9.412 to 9.431 in thousandths', ticks: ticks(9412n, 9431n, 3) },
		{ range: 'Wheat in steps of 5 cents at least', ticks: ticks(612n, 628n, 2, 5n) },
		{ range: 'Past 2^53', ticks: ticks(9_007_199_254_740_993n, 9_007_199_254_741_013n, 2) },
		{ range: 'Millionths, 0.000012 to 0.000019', ticks: ticks(12n, 19n, 6) }
	];
</script>

<dl class="grid gap-x-4 gap-y-2 text-sm sm:grid-cols-[auto_minmax(0,1fr)]">
	{#each rows as row (row.range)}
		<dt class="text-ink-muted">{row.range}</dt>
		<dd class="font-mono wrap-anywhere text-ink tabular-nums">{row.ticks}</dd>
	{/each}
</dl>
