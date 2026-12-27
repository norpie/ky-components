<script lang="ts">
	import { Checkbox, EmptyResults, Input } from 'ky-components';

	const items = [
		{ name: 'Pine beams', inStock: true },
		{ name: 'Copper pipe', inStock: true },
		{ name: 'Granite tiles', inStock: false }
	];

	let query = $state('granite');
	let inStock = $state(true);

	let found = $derived(
		items.filter(
			(item) =>
				(!inStock || item.inStock) && item.name.toLowerCase().includes(query.trim().toLowerCase())
		)
	);
</script>

<div class="flex flex-wrap items-center gap-x-4 gap-y-3">
	<Input bind:value={query} type="search" aria-label="Search items" class="w-64 max-w-full" />
	<Checkbox bind:checked={inStock} label="In stock only" />
</div>

<div class="mt-3 border-t border-line">
	{#if found.length > 0}
		<ul class="text-sm text-ink">
			{#each found as item (item.name)}
				<li class="border-b border-line py-2.5">{item.name}</li>
			{/each}
		</ul>
	{:else}
		<EmptyResults
			what="items"
			as="h4"
			{query}
			narrowed={inStock ? 'Only items in stock are searched.' : undefined}
			onclearquery={() => (query = '')}
			onclearfilters={inStock ? () => (inStock = false) : undefined}
			clearFiltersLabel="Search all items"
		/>
	{/if}
</div>
