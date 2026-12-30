<script lang="ts">
	import { Sidebar, SidebarToggle } from 'ky-components';
	import {
		ChartLineIcon,
		FilesIcon,
		HouseIcon,
		PulseIcon,
		TrayIcon,
		WarningIcon
	} from 'phosphor-svelte';
	import type { SidebarGroup } from 'ky-components';

	const groups: SidebarGroup[] = [
		{
			links: [{ href: '#home', label: 'Home', icon: HouseIcon, active: true }]
		},
		{
			label: 'Review',
			links: [
				{
					href: '#files',
					label: 'Files waiting',
					icon: FilesIcon,
					count: 3,
					countTone: 'attention'
				},
				{ href: '#inbox', label: 'Inbox', icon: TrayIcon, count: 12 },
				{ href: '#alerts', label: 'Alerts', icon: WarningIcon, count: 0 },
				{
					href: '#checks',
					label: 'Checks',
					icon: PulseIcon,
					count: '2 firing',
					countTone: 'critical'
				},
				{
					href: '#telemetry',
					label: 'Telemetry',
					icon: ChartLineIcon,
					count: "can't be evaluated",
					countTone: 'critical'
				}
			]
		}
	];
</script>

<div class="flex h-120 overflow-hidden rounded-panel border border-line">
	<Sidebar {groups}>
		{#snippet footer()}
			<SidebarToggle />
		{/snippet}
	</Sidebar>
	<main class="flex-1 bg-canvas p-6 text-sm text-ink-muted">Page content sits here.</main>
</div>
