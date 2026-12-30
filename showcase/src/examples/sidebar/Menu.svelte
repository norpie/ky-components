<script lang="ts">
	import { Sidebar, SidebarMenu, SidebarToggle, ThemeMenuGroup } from 'ky-components';
	import { HouseIcon, PaletteIcon, TrayIcon } from 'phosphor-svelte';
	import type { SidebarGroup } from 'ky-components';

	const groups: SidebarGroup[] = [
		{
			links: [
				{ href: '#home', label: 'Home', icon: HouseIcon, active: true },
				{ href: '#inbox', label: 'Inbox', icon: TrayIcon }
			]
		}
	];
</script>

<div class="flex h-120 overflow-hidden rounded-panel border border-line">
	<Sidebar {groups}>
		{#snippet footer()}
			<SidebarMenu label="Theme" icon={PaletteIcon}>
				<ThemeMenuGroup label="" />
			</SidebarMenu>
			<SidebarToggle />
		{/snippet}
	</Sidebar>
	<main class="flex-1 bg-canvas p-6 text-sm text-ink-muted">Page content sits here.</main>
</div>
