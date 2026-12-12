<script lang="ts">
	import { LoadState, SkeletonRows, Table, type TableColumn } from 'ky-components';

	const columns: TableColumn[] = [
		{ key: 'name', label: 'Item' },
		{ key: 'amount', label: 'Amount', align: 'right', width: 110 },
		{ key: 'price', label: 'Price', align: 'right', width: 110 }
	];
</script>

<LoadState state="loading">
	<p>Loaded</p>
	{#snippet loading()}
		<Table {columns} resizable={false} label="Loading items">
			<tbody>
				<SkeletonRows {columns} rows={4} />
			</tbody>
		</Table>
	{/snippet}
</LoadState>
