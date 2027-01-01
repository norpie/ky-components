<script lang="ts">
	import { Button, CommandPalette, createSearch, type PaletteItem } from 'ky-components';

	const pages: PaletteItem[] = [
		{ id: 'orders', label: 'Orders', href: '#orders' },
		{ id: 'deliveries', label: 'Deliveries', href: '#deliveries' }
	];

	let open = $state(false);

	const search = createSearch(
		(query) =>
			new Promise<PaletteItem[]>((_, reject) => setTimeout(() => reject(new Error(query)), 500))
	);

	const groups = $derived([
		{
			label: 'Go to',
			items: pages.filter((page) =>
				page.label.toLowerCase().includes(search.query.trim().toLowerCase())
			)
		},
		{ label: 'Products', items: search.results ?? [] }
	]);
</script>

<Button onclick={() => (open = true)}>Search without a server</Button>

<CommandPalette
	bind:open
	bind:query={search.query}
	{groups}
	shortcut={null}
	label="Search"
	placeholder="Page or product"
	loading={search.loading}
	error={search.error ? 'Products could not be searched.' : undefined}
/>
