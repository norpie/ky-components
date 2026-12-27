<script lang="ts">
	import { Button, CommandPalette, type PaletteItem } from 'ky-components';
	import ClockIcon from 'phosphor-svelte/lib/ClockIcon';
	import PackageIcon from 'phosphor-svelte/lib/PackageIcon';
	import PushPinIcon from 'phosphor-svelte/lib/PushPinIcon';

	let open = $state(false);
	let query = $state('');
	let pinned = $state(false);
	let last = $state('');

	const pages: PaletteItem[] = [
		{ id: 'orders', label: 'Orders', href: '#orders', icon: PackageIcon },
		{ id: 'history', label: 'History', href: '#history', icon: ClockIcon },
		{
			id: 'long',
			label: 'Deliveries held at the eastern warehouse until the paperwork has been checked',
			detail: 'Logistics, weekly',
			href: '#held',
			icon: PackageIcon
		}
	];

	const actions: PaletteItem[] = $derived([
		{
			id: 'pin',
			label: 'Pin this page',
			detail: pinned ? 'Pinned' : undefined,
			icon: PushPinIcon
		},
		{ id: 'export', label: 'Export as a sheet', detail: 'No rows yet', disabled: true },
		{ id: 'new', label: 'New order' }
	]);

	const groups = $derived(
		[
			{ label: 'Go to', items: pages },
			{ label: 'Actions', items: actions }
		].map((group) => ({
			...group,
			items: group.items.filter((item) =>
				item.label.toLowerCase().includes(query.trim().toLowerCase())
			)
		}))
	);

	function select(item: PaletteItem) {
		last = item.label;
		if (item.id !== 'pin') return;
		pinned = !pinned;
		return false;
	}
</script>

<div class="text-center">
	<Button onclick={() => (open = true)}>Open the palette</Button>
	<p class="mt-2 text-xs text-ink-muted">Or press Control K, Command K on a Mac.</p>
	<p class="mt-2 min-h-5 text-sm text-ink" role="status">{last && `Chosen: ${last}`}</p>
</div>

<CommandPalette
	bind:open
	bind:query
	{groups}
	label="Go to or do"
	placeholder="Page or action"
	hint="Type to narrow the list."
	onselect={select}
/>
