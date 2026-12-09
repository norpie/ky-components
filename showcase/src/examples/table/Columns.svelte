<script lang="ts">
	import { Table, Td, type TableColumn } from 'ky-components';

	const columns: TableColumn[] = [
		{ key: 'name', label: 'Item', sortable: true },
		{ key: 'amount', label: 'Amount', align: 'right', width: 110, sortable: true },
		{ key: 'price', label: 'Price', align: 'right', width: 110, sortable: true }
	];
	const rows = [
		{ name: 'Steel bolts', amount: 312, price: 41.5 },
		{ name: 'Copper wire', amount: 88, price: 12.25 },
		{ name: 'Hydraulic pumps', amount: 14, price: 230 },
		{ name: 'Steel sheet', amount: 2048, price: 1.1 },
		{ name: 'Brass fittings', amount: 640, price: 4.8 },
		{ name: 'Aluminium rod', amount: 4096, price: 0.4 },
		{ name: 'Rubber gaskets', amount: 975, price: 0.9 },
		{ name: 'PVC pipe', amount: 1210, price: 0.7 }
	];

	let sort = $state<string | null>('name');
	let descending = $state(false);
	let widths = $state<Record<string, number>>({});

	let sorted = $derived(
		[...rows].sort((a, b) => {
			const key = sort as keyof (typeof rows)[number];
			const order = a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0;
			return descending ? -order : order;
		})
	);

	function onsort(key: string) {
		if (sort === key) descending = !descending;
		else {
			sort = key;
			descending = false;
		}
	}
</script>

<div class="relative">
	<Table {columns} {sort} {descending} {onsort} bind:widths label="Items" class="h-56">
		<tbody>
			{#each sorted as row (row.name)}
				<tr>
					<Td class="text-ink">{row.name}</Td>
					<Td numeric>{row.amount}</Td>
					<Td numeric>{row.price.toFixed(2)}</Td>
				</tr>
			{/each}
		</tbody>
	</Table>
	<div
		class="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-linear-to-t from-surface to-transparent"
	></div>
</div>
