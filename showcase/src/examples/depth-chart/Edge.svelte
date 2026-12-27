<script lang="ts">
	import { DepthChart, type BookLevel } from 'ky-components/market';

	// Salt: prices in cents a bag, amounts in bags.
	const level = (price: bigint, amount: bigint): BookLevel<bigint> => ({ price, amount });
	const some = {
		bids: [level(232n, 40n), level(228n, 90n), level(220n, 60n)],
		asks: [level(236n, 70n), level(241n, 30n), level(250n, 110n)]
	};

	const books = [
		{ name: 'No asks', bids: some.bids, asks: [] },
		{ name: 'No bids', bids: [], asks: some.asks },
		{ name: 'One level a side', bids: [level(232n, 40n)], asks: [level(236n, 70n)] },
		{
			name: 'Crossed',
			bids: [level(240n, 50n), level(234n, 40n), level(228n, 90n)],
			asks: [level(231n, 30n), level(236n, 70n), level(246n, 60n)]
		},
		{ name: 'Empty', bids: [], asks: [] }
	];

	const money = (cents: bigint) => `${cents / 100n}.${String(cents % 100n).padStart(2, '0')}`;
</script>

<div class="grid gap-x-8 gap-y-6 md:grid-cols-2">
	{#each books as { name, bids, asks } (name)}
		<div class="min-w-0">
			<p class="mb-2 text-sm text-ink">{name}</p>
			<DepthChart
				{bids}
				{asks}
				label="Salt, {name.toLowerCase()}"
				formatPrice={money}
				formatAmount={(amount) => String(amount)}
				height={200}
			/>
		</div>
	{/each}
</div>
