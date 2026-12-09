<script lang="ts">
	import { Sidebar, SidebarToggle } from 'ky-components';
	import { GearIcon, HouseIcon } from 'phosphor-svelte';
	import type { SidebarGroup } from 'ky-components';

	const groups: SidebarGroup[] = [
		{ links: [{ href: '#home', label: 'Home', icon: HouseIcon }] },
		{
			label: 'Records',
			links: [
				{ href: '#suppliers', label: 'Suppliers', active: true },
				{ href: '#parts', label: 'parts' },
				{ href: '#equipes', label: 'équipes' }
			]
		},
		{ links: [{ href: '#settings', label: 'Settings', icon: GearIcon }] }
	];

	let collapsed = $state(true);
</script>

<div class="flex h-96 overflow-hidden rounded-panel border border-line">
	<Sidebar {groups} bind:collapsed>
		{#snippet footer()}
			<SidebarToggle />
		{/snippet}
	</Sidebar>
	<main class="flex-1 bg-canvas p-6 text-sm text-ink-muted">Page content sits here.</main>
</div>
