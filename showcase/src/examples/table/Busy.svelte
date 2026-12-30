<script lang="ts">
	import { Switch, Table, Td, type TableColumn } from 'ky-components';

	const columns: TableColumn[] = [
		{ key: 'name', label: 'Item' },
		{ key: 'amount', label: 'Amount', align: 'right', width: 110 }
	];
	let busy = $state(true);
</script>

<Switch bind:checked={busy} label="Loading" class="mb-3" />
<Table {columns} {busy} resizable={false} label="Items">
	<tbody>
		<tr><Td class="text-ink">Steel bolts</Td><Td numeric>312</Td></tr>
		<tr><Td class="text-ink">Copper wire</Td><Td numeric>88</Td></tr>
	</tbody>
</Table>
