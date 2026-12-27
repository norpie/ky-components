<script lang="ts">
	import { Table, Td, Th, Tr } from 'ky-components';

	const places = ['North yard', 'Mill road', 'Harbour', 'East shed', 'Station', 'Old quarry'];
	const rows = ['Pine planks', 'Glazed brick', 'Copper wire', 'Linen cloth', 'Lamp oil'].map(
		(name, row) => ({
			name,
			stock: places.map((_, place) => ((row + 2) * (place + 3) * 137) % 4800)
		})
	);
</script>

<Table class="overflow-visible" tableLabel="Stock by place">
	<thead>
		<tr>
			<Th>Item</Th>
			{#each places as place (place)}
				<Th align="right" class="whitespace-nowrap">{place}</Th>
			{/each}
		</tr>
	</thead>
	<tbody>
		{#each rows as row (row.name)}
			<Tr>
				<Th scope="row" class="text-xs whitespace-nowrap">{row.name}</Th>
				{#each row.stock as count, at (at)}
					<Td numeric class="text-xs">{count.toLocaleString('en')}</Td>
				{/each}
			</Tr>
		{/each}
	</tbody>
</Table>
