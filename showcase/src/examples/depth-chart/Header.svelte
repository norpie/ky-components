<script lang="ts">
	import { DepthChart, type BookLevel } from 'ky-components/market';

	// Barley: prices in cents a sack, amounts in sacks.
	const level = (price: bigint, amount: bigint): BookLevel<bigint> => ({ price, amount });
	const bids = [level(1236n, 90n), level(1231n, 240n), level(1224n, 160n), level(1210n, 380n)];
	const asks = [level(1242n, 60n), level(1247n, 210n), level(1255n, 330n), level(1268n, 190n)];

	const money = (cents: bigint) => `${cents / 100n}.${String(cents % 100n).padStart(2, '0')}`;

	let spread = $derived(asks[0].price - bids[0].price);
	let percent = $derived((Number(spread) / Number(asks[0].price + bids[0].price)) * 200);
</script>

<dl class="mb-4 flex flex-wrap gap-x-5 gap-y-1 text-sm">
	{#each [{ name: 'Best bid', value: money(bids[0].price) }, { name: 'Best ask', value: money(asks[0].price) }, { name: 'Spread', value: `${money(spread)} (${percent.toFixed(2)}%)` }] as { name, value } (name)}
		<div class="flex items-baseline gap-1.5">
			<dt class="text-ink-muted">{name}</dt>
			<dd class="font-mono text-ink tabular-nums">{value}</dd>
		</div>
	{/each}
</dl>

<DepthChart
	{bids}
	{asks}
	label="Barley, resting orders"
	formatPrice={money}
	formatAmount={(amount) => String(amount)}
	height="var(--plot)"
	class="[--plot:260px] sm:[--plot:320px]"
/>
