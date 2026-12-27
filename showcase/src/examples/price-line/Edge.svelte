<script lang="ts">
	import { PriceLine } from 'ky-components/market';

	// Past 2^53, where neighbouring numbers are one and the same as a `number`.
	const big = 9_007_199_254_740_993n;

	const cases = [
		{ name: 'One price', prices: [412n] },
		{ name: 'All equal', prices: [412n, 412n, 412n, 412n] },
		{ name: 'No prices', prices: [] },
		{ name: 'Past 2^53', prices: [big, big + 2n, big + 1n, big + 4n, big + 3n, big + 6n] }
	];
</script>

<dl class="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-3 text-sm">
	{#each cases as { name, prices } (name)}
		<dt class="text-ink-muted">{name}</dt>
		<dd><PriceLine {prices} label={name} /></dd>
	{/each}
</dl>
