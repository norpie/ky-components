<script lang="ts">
	import {
		Checkbox,
		Menu,
		MenuItem,
		SkeletonRows,
		Table,
		Td,
		Th,
		Tr,
		type TableColumn
	} from 'ky-components';
	import DotsThreeIcon from 'phosphor-svelte/lib/DotsThreeIcon';

	const columns: TableColumn[] = [
		{ key: 'name', label: 'Item', minWidth: 160 },
		{ key: 'trades', label: 'Trades', align: 'right', width: 96 },
		{ key: 'buy', label: 'Buy', align: 'right', width: 80 },
		{ key: 'change', label: '7 days', align: 'right', width: 96 },
		{ key: 'sell', label: 'Sell', align: 'right', width: 80 },
		{ key: 'actions', label: '', title: 'Actions', width: 52 }
	];
	const items = [
		{ name: 'Pine planks', trades: 1284, change: 2.4, buy: 0.42, sell: 0.38 },
		{ name: 'Glazed brick, fired twice', trades: 967, change: -1.1, buy: 1.85, sell: 1.62 },
		{ name: 'Copper wire', trades: 842, change: 6.8, buy: 3.2, sell: 2.95 },
		{ name: 'Linen cloth', trades: 731, change: 0, buy: 2.1, sell: 1.8 }
	];

	let loading = $state(false);

	const tone = (change: number) =>
		change > 0 ? 'text-green' : change < 0 ? 'text-red' : 'text-ink-muted';
	const signed = (change: number) => `${change > 0 ? '+' : ''}${change.toFixed(1)}%`;
</script>

<Checkbox bind:checked={loading} label="Loading" />

<Table {columns} phone="rows" bleed resizable={false} tableLabel="Prices" class="mt-3">
	<tbody>
		{#if loading}
			<SkeletonRows {columns} rows={4} />
		{:else}
			{#each items as item (item.name)}
				<Tr pressable>
					<Th scope="row" phone="title">
						<a href="#{item.name}" class="text-ink" onclick={(event) => event.preventDefault()}>
							{item.name}
						</a>
					</Th>
					<Td numeric phone="detail" after="trades">{item.trades.toLocaleString('en')}</Td>
					<Td numeric phone="value" before="Buy">{item.buy.toFixed(2)}</Td>
					<Td numeric phone="note" class={tone(item.change)}>{signed(item.change)}</Td>
					<Td numeric>{item.sell.toFixed(2)}</Td>
					<Td phone="action" align="right" class="overflow-visible py-0">
						<Menu
							label="Actions for {item.name}"
							class="size-8 justify-center border-transparent bg-transparent px-0 touch:min-h-touch touch:min-w-touch"
						>
							{#snippet trigger()}<DotsThreeIcon size={20} weight="bold" />{/snippet}
							<MenuItem>Open</MenuItem>
							<MenuItem>Set an alert</MenuItem>
						</Menu>
					</Td>
				</Tr>
			{/each}
		{/if}
	</tbody>
</Table>
