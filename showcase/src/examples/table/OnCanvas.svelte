<script lang="ts">
	import { Table, Td, Th } from 'ky-components';

	const rows = [
		{ name: 'Steel bolts', amount: 312 },
		{ name: 'Copper wire', amount: 88 },
		{ name: 'Hydraulic pumps', amount: 14 },
		{ name: 'Steel sheet', amount: 2048 },
		{ name: 'Brass fittings', amount: 640 },
		{ name: 'Rubber gaskets', amount: 975 }
	];
</script>

<!-- The box stands in for the page. -->
<div class="bg-canvas p-4">
	<Table surface="canvas" label="Items" class="h-40">
		<thead>
			<tr>
				<Th>Item</Th>
				<Th align="right">Amount</Th>
			</tr>
		</thead>
		<tbody>
			{#each rows as row (row.name)}
				<tr>
					<Td class="text-ink">{row.name}</Td>
					<Td numeric>{row.amount}</Td>
				</tr>
			{/each}
		</tbody>
	</Table>
</div>
