<script lang="ts">
	import { Sidebar, SidebarToggle } from 'ky-components';
	import type { SidebarGroup } from 'ky-components';

	const groups: SidebarGroup[] = [
		{
			label: 'Records',
			links: [
				{ href: '#suppliers', label: 'Suppliers', active: true },
				{ href: '#parts', label: 'Parts' },
				{ href: '#teams', label: 'Teams' }
			]
		},
		{ links: [{ href: '#settings', label: 'Settings' }] }
	];
</script>

<div class="flex h-96 overflow-hidden rounded-panel border border-line">
	<Sidebar {groups}>
		{#snippet footer()}
			<SidebarToggle />
		{/snippet}
	</Sidebar>
	<main class="flex-1 bg-canvas p-6 text-sm text-ink-muted">Page content sits here.</main>
</div>
