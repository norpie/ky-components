<script lang="ts">
	import { Table, Td, Th } from 'ky-components';
	import { PriceLine } from 'ky-components/market';

	// Prices per unit, in cents.
	const goods = [
		{ name: 'Timber', prices: [4105n, 4098n, 4131n, 4162n, 4149n, 4188n] },
		{ name: 'Wheat', prices: [912n, 920n, 884n, 891n, 868n, 859n] },
		{ name: 'Wool', prices: [] },
		{ name: 'Salt', prices: [233n] }
	];

	const money = (cents: bigint) => `${cents / 100n}.${String(cents % 100n).padStart(2, '0')}`;
</script>

<Table label="Goods">
	<thead>
		<tr>
			<Th>Good</Th>
			<Th>6 days</Th>
			<Th align="right">Price</Th>
		</tr>
	</thead>
	<tbody>
		{#each goods as { name, prices } (name)}
			{@const last = prices.at(-1)}
			<tr>
				<Td class="text-ink">{name}</Td>
				<Td>
					<PriceLine
						{prices}
						label={last === undefined
							? `${name}, 6 days`
							: `${name}, 6 days, from ${money(prices[0])} to ${money(last)}`}
						class="w-24"
					/>
				</Td>
				<Td numeric>{last === undefined ? '–' : money(last)}</Td>
			</tr>
		{/each}
	</tbody>
</Table>
