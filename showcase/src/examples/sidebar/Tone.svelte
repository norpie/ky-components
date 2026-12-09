<script lang="ts">
	import { Sidebar } from 'ky-components';
	import { ChartLineIcon, FlaskIcon, HouseIcon, TrayIcon } from 'phosphor-svelte';
	import type { SidebarGroup } from 'ky-components';

	const groups: SidebarGroup[] = [
		{
			links: [
				{ href: '#home', label: 'Home', icon: HouseIcon },
				{ href: '#inbox', label: 'Inbox', icon: TrayIcon },
				{ href: '#reports', label: 'Reports', icon: ChartLineIcon }
			]
		},
		{
			label: 'Practice',
			links: [{ href: '#sandbox', label: 'Sandbox', icon: FlaskIcon, active: true, tone: 'amber' }]
		}
	];
</script>

<div class="flex h-72 overflow-hidden rounded-panel border border-line">
	<Sidebar {groups} />
	<main class="flex-1 bg-canvas p-6 text-sm text-ink-muted">Orders placed here are not real.</main>
</div>
