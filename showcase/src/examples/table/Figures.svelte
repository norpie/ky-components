<script lang="ts">
	import { Menu, MenuItem, Table, Td, type TableColumn } from 'ky-components';
	import DotsThreeIcon from 'phosphor-svelte/lib/DotsThreeIcon';

	const columns: TableColumn[] = [
		{ key: 'name', label: 'Item', sortable: true, minWidth: 190 },
		{ key: 'trades', label: 'Trades', align: 'right', width: 96, sortable: true },
		{ key: 'change', label: '7 days', align: 'right', width: 96, sortable: true },
		{ key: 'buy', label: 'Buy', align: 'right', width: 80, sortable: true },
		{ key: 'sell', label: 'Sell', align: 'right', width: 80, sortable: true },
		{ key: 'actions', label: '', title: 'Actions', width: 52 }
	];
	const items = [
		{ name: 'Pine planks', group: 'Timber', trades: 1284, change: 2.4, buy: 0.42, sell: 0.38 },
		{ name: 'Glazed brick', group: 'Masonry', trades: 967, change: -1.1, buy: 1.85, sell: 1.62 },
		{ name: 'Copper wire', group: 'Metal', trades: 842, change: 6.8, buy: 3.2, sell: 2.95 },
		{ name: 'Linen cloth', group: 'Textile', trades: 731, change: 0, buy: 2.1, sell: 1.8 },
		{ name: 'Lamp oil', group: 'Fuel', trades: 688, change: -4.2, buy: 5.75, sell: 5.1 }
	];

	let sort = $state('trades');
	let descending = $state(true);

	let sorted = $derived(
		[...items].sort((a, b) => {
			const key = sort as keyof (typeof items)[number];
			const order = a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0;
			return descending ? -order : order;
		})
	);

	function onsort(key: string) {
		if (sort === key) descending = !descending;
		else {
			sort = key;
			descending = key !== 'name';
		}
	}

	const tone = (change: number) =>
		change > 0 ? 'text-green' : change < 0 ? 'text-red' : 'text-ink-muted';
	const signed = (change: number) => `${change > 0 ? '+' : ''}${change.toFixed(1)}%`;
</script>

<Table {columns} {sort} {descending} {onsort} bleed resizable={false} label="Items">
	<tbody>
		{#each sorted as item (item.name)}
			<tr class="hover:bg-chrome">
				<Td class="text-ink">
					{item.name}
					<span class="ml-2.5 text-xs text-ink-muted">{item.group}</span>
				</Td>
				<Td numeric>{item.trades.toLocaleString('en')}</Td>
				<Td numeric class={tone(item.change)}>{signed(item.change)}</Td>
				<Td numeric>{item.buy.toFixed(2)}</Td>
				<Td numeric>{item.sell.toFixed(2)}</Td>
				<Td align="right" class="overflow-visible py-0">
					<Menu
						label="Actions for {item.name}"
						class="size-8 justify-center border-transparent bg-transparent px-0 touch:min-h-touch touch:min-w-touch"
					>
						{#snippet trigger()}<DotsThreeIcon size={20} weight="bold" />{/snippet}
						<MenuItem>Open</MenuItem>
						<MenuItem>Set an alert</MenuItem>
						<MenuItem>Copy link</MenuItem>
					</Menu>
				</Td>
			</tr>
		{/each}
	</tbody>
</Table>
