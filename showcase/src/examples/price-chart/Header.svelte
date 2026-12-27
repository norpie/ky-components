<script lang="ts">
	import { PriceChart, type Candle } from 'ky-components/market';

	// Barley: prices in cents a sack, volumes in sacks.
	const HOUR = 3_600_000;
	const price = (i: number) => BigInt(Math.round(1240 + 60 * Math.sin(i / 13) + 14 * Math.sin(i)));
	const candles: Candle[] = Array.from({ length: 120 }, (_, i) => {
		const open = price(i);
		const close = price(i + 1);
		return {
			start: Date.UTC(2026, 2, 1) + i * HOUR,
			open,
			high: (open > close ? open : close) + 5n,
			low: (open < close ? open : close) - 5n,
			close,
			volume: BigInt(40 + ((i * 47) % 160))
		};
	});

	let read = $state.raw<Candle>();
	let shown = $derived(read ?? candles[candles.length - 1]);

	const money = (cents: bigint) => `${cents / 100n}.${String(cents % 100n).padStart(2, '0')}`;
	const time = (start: number) =>
		new Date(start).toLocaleString([], {
			day: 'numeric',
			month: 'short',
			hour: '2-digit',
			minute: '2-digit'
		});

	let figures = $derived([
		{ name: 'Open', value: money(shown.open) },
		{ name: 'High', value: money(shown.high) },
		{ name: 'Low', value: money(shown.low) },
		{ name: 'Close', value: money(shown.close) },
		{ name: 'Volume', value: String(shown.volume) }
	]);
</script>

<p class="text-sm text-ink-muted">{read ? time(shown.start) : 'Latest hour'}</p>
<dl class="mt-1 mb-4 flex flex-wrap gap-x-5 gap-y-1 text-sm">
	{#each figures as { name, value } (name)}
		<div class="flex items-baseline gap-1.5">
			<dt class="text-ink-muted">{name}</dt>
			<dd class="font-mono text-ink tabular-nums">{value}</dd>
		</div>
	{/each}
</dl>

<PriceChart
	{candles}
	interval={HOUR}
	label="Barley, price a sack"
	formatPrice={money}
	formatVolume={(volume) => String(volume)}
	onread={(candle) => (read = candle)}
	height="var(--plot)"
	class="[--plot:300px] sm:[--plot:360px]"
/>
