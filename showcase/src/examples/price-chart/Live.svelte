<script lang="ts">
	import { Button } from 'ky-components';
	import { PriceChart, type Candle } from 'ky-components/market';

	// Copper: prices in thousandths a metre. Each trade moves the clock on by 20 seconds.
	const MINUTE = 60_000;
	const END = Date.UTC(2026, 2, 1, 12);

	const before = (i: number) => BigInt(Math.round(9400 + 40 * Math.sin(i / 11) + 14 * Math.sin(i)));
	let candles = $state.raw<Candle[]>(
		Array.from({ length: 90 }, (_, i) => {
			const open = before(i);
			const close = before(i + 1);
			return {
				start: END - (90 - i) * MINUTE,
				open,
				high: (open > close ? open : close) + 6n,
				low: (open < close ? open : close) - 6n,
				close,
				volume: BigInt(30 + ((i * 53) % 140))
			};
		})
	);
	let now = $state(END - 1);
	let running = $state(false);
	let step = 0;

	function trade() {
		step += 1;
		now += 20_000;
		const last = candles[candles.length - 1];
		const price = last.close + BigInt(((step * 37) % 23) - 11);
		const amount = BigInt(5 + ((step * 71) % 40));
		const start = now - (now % MINUTE);
		if (start > last.start) {
			const open = price;
			candles = [...candles, { start, open, high: open, low: open, close: open, volume: amount }];
		} else {
			candles = [
				...candles.slice(0, -1),
				{
					...last,
					high: price > last.high ? price : last.high,
					low: price < last.low ? price : last.low,
					close: price,
					volume: (last.volume ?? 0n) + amount
				}
			];
		}
	}

	$effect(() => {
		if (!running) return;
		const timer = setInterval(trade, 1000);
		return () => clearInterval(timer);
	});

	const money = (value: bigint) => `${value / 1000n}.${String(value % 1000n).padStart(3, '0')}`;
</script>

<Button
	variant="secondary"
	size="sm"
	class="mb-4 aria-pressed:bg-surface-selected"
	aria-pressed={running}
	onclick={() => (running = !running)}
>
	Live trades
</Button>

<PriceChart
	{candles}
	{now}
	interval={MINUTE}
	label="Copper, price a metre"
	formatPrice={money}
	formatVolume={(volume) => volume.toLocaleString('en')}
/>
