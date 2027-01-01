<script lang="ts">
	import { Button } from 'ky-components';
	import { DepthChart, type BookLevel } from 'ky-components/market';

	// Copper: prices in thousandths a metre, amounts in metres.
	let step = $state(0);
	let running = $state(false);

	const level = (price: bigint, amount: number): BookLevel<bigint> => ({
		price,
		amount: BigInt(amount)
	});

	// The best bid comes and goes, the amounts change and now and then a large ask arrives.
	let bids = $derived(
		[
			level(9410n, 40 + ((step * 37) % 90)),
			level(9400n, 120),
			level(9385n, 60 + ((step * 53) % 140)),
			level(9370n, 210),
			level(9340n, 90)
		].slice(step % 4 === 3 ? 1 : 0)
	);
	let asks = $derived([
		level(9425n, 70 + ((step * 29) % 80)),
		level(9440n, 160),
		level(9455n, 50 + ((step * 71) % 120)),
		level(9480n, step % 5 === 4 ? 620 : 140),
		level(9500n, 200)
	]);

	$effect(() => {
		if (!running) return;
		const timer = setInterval(() => (step += 1), 1500);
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
	Live changes
</Button>

<DepthChart
	{bids}
	{asks}
	label="Copper, resting orders"
	formatPrice={money}
	formatAmount={(amount) => amount.toLocaleString('en')}
/>
