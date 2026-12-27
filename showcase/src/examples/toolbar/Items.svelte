<script lang="ts">
	import {
		EmptyResults,
		Menu,
		MenuItem,
		MenuSeparator,
		Page,
		PageHeader,
		Pager,
		SegmentedControl,
		Select,
		Table,
		Td,
		Th,
		Toolbar
	} from 'ky-components';
	import { DotsThreeIcon } from 'phosphor-svelte';

	const items = [
		['Pine planks', 'Timber', 1284, 120, 2.4, 400, 0.42],
		['Glazed brick', 'Masonry', 967, 250, -1.1, 500, 1.85],
		['Copper wire', 'Metal', 842, 60, 6.8, 200, 3.2],
		['Linen cloth', 'Textile', 731, 0, 0, 150, 2.1],
		['Lamp oil', 'Fuel', 688, 45, -4.2, 700, 5.75],
		['River sand', 'Masonry', 655, 300, 0.6, 250, 0.08],
		['Wool, dyed blue', 'Textile', 540, 18, 1.9, 100, 1.35],
		['Steel hinge', 'Metal', 498, 72, -0.7, 600, 8.4]
	] as const;

	const materials = [
		{ value: '', label: 'Any material' },
		...['Fuel', 'Masonry', 'Metal', 'Textile', 'Timber'].map((name) => ({
			value: name,
			label: name
		}))
	];
	const stocks = [
		{ value: '', label: 'Any stock' },
		{ value: 'in', label: 'In stock' },
		{ value: 'low', label: 'Running low' }
	];
	const periods = [
		{ value: '1', label: '24 h' },
		{ value: '7', label: '7 days' },
		{ value: '30', label: '30 days' }
	];

	let search = $state('');
	let material = $state('');
	let stock = $state('in');
	let period = $state('7');
	let page = $state(1);

	const shown = $derived(
		items.filter(
			([name, group, onHand, , , reorderAt]) =>
				name.toLowerCase().includes(search.trim().toLowerCase()) &&
				(!material || group === material) &&
				(stock !== 'low' || onHand < reorderAt)
		)
	);
	const filterCount = $derived([material, stock].filter(Boolean).length);
	const count = $derived(search || material || stock === 'low' ? shown.length : 214);

	function clearFilters() {
		material = '';
		stock = '';
	}

	const whole = new Intl.NumberFormat('en');
	const price = (value: number) => value.toFixed(2);
	const change = (value: number) =>
		value === 0 ? '0.0%' : `${value > 0 ? '+' : '−'}${Math.abs(value).toFixed(1)}%`;
</script>

<Page as="main" gap="tight">
	<PageHeader title="Items" />

	<Toolbar
		bind:search
		searchLabel="Search items"
		{filterCount}
		count="{count} {count === 1 ? 'item' : 'items'}{count > 1 ? ', most in stock first' : ''}"
	>
		{#snippet filters()}
			<Select label="Material" items={materials} bind:value={material} />
			<Select label="Stock" items={stocks} bind:value={stock} />
		{/snippet}
		{#snippet order()}
			<SegmentedControl label="Period" items={periods} bind:value={period} />
		{/snippet}
	</Toolbar>

	{#if shown.length > 0}
		<Table bleed tableLabel="Items">
			<thead>
				<tr>
					<Th>Item</Th>
					<Th align="right" class="text-ink" aria-sort="descending">On hand ↓</Th>
					<Th align="right" class="max-md:hidden">Reserved</Th>
					<Th align="right">{period === '1' ? '24 h' : `${period} days`}</Th>
					<Th align="right" class="max-md:hidden">Reorder at</Th>
					<Th align="right">Unit cost</Th>
					<Th class="max-md:hidden"><span class="sr-only top-0 left-0">Actions</span></Th>
				</tr>
			</thead>
			<tbody>
				{#each shown as [name, group, onHand, reserved, moved, reorderAt, cost] (name)}
					<tr>
						<Td class="text-ink">
							{name}
							<span class="ml-2.5 text-xs text-ink-muted max-md:hidden">{group}</span>
						</Td>
						<Td numeric>{whole.format(onHand)}</Td>
						<Td numeric class="max-md:hidden">{whole.format(reserved)}</Td>
						<Td
							numeric
							class={moved > 0 ? 'text-green' : moved < 0 ? 'text-red' : 'text-ink-muted'}
						>
							{change(moved)}
						</Td>
						<Td numeric class="max-md:hidden">{whole.format(reorderAt)}</Td>
						<Td numeric>{price(cost)}</Td>
						<Td align="right" class="w-px py-0.5 max-md:hidden">
							<Menu label="Actions for {name}" variant="ghost" square class="size-8">
								{#snippet trigger()}<DotsThreeIcon size={20} weight="bold" />{/snippet}
								<MenuItem>Open</MenuItem>
								<MenuItem>Order more</MenuItem>
								<MenuItem>Copy link</MenuItem>
								<MenuSeparator />
								<MenuItem danger>Remove from stock</MenuItem>
							</Menu>
						</Td>
					</tr>
				{/each}
			</tbody>
		</Table>

		<Pager
			class="justify-end"
			{page}
			pages={count === 214 ? 27 : 1}
			previous={page > 1 ? () => page-- : null}
			next={count === 214 && page < 27 ? () => page++ : null}
		/>
	{:else}
		<EmptyResults
			what="items"
			query={search}
			onclearquery={() => (search = '')}
			onclearfilters={filterCount ? clearFilters : undefined}
			class="border-t border-line py-12"
		/>
	{/if}
</Page>
