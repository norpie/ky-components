<script lang="ts">
	import { PriceLine } from 'ky-components/market';

	// A week of prices per unit, in cents.
	const goods = [
		{ name: 'Timber', prices: [4105n, 4120n, 4098n, 4131n, 4162n, 4149n, 4188n] },
		{ name: 'Wheat', prices: [912n, 920n, 897n, 884n, 891n, 868n, 859n] },
		{ name: 'Copper', prices: [9410n, 9446n, 9392n, 9371n, 9428n, 9455n, 9410n] }
	];

	const money = (cents: bigint) => `${cents / 100n}.${String(cents % 100n).padStart(2, '0')}`;
</script>

<ul class="grid gap-3">
	{#each goods as { name, prices } (name)}
		{@const first = prices[0]}
		{@const last = prices[prices.length - 1]}
		<li class="flex items-center gap-4">
			<span class="w-16 text-sm text-ink">{name}</span>
			<PriceLine {prices} label="{name} over a week, from {money(first)} to {money(last)}" />
			<span class="font-mono text-sm text-ink tabular-nums">{money(last)}</span>
		</li>
	{/each}
</ul>
