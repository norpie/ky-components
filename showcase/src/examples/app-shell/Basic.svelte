<script lang="ts">
	import {
		AppShell,
		Breadcrumb,
		Menu,
		MenuItem,
		SidebarSwitcher,
		SidebarToggle
	} from 'ky-components';
	import {
		BuildingsIcon,
		ChartLineIcon,
		FilesIcon,
		HouseIcon,
		RocketIcon,
		TrayIcon
	} from 'phosphor-svelte';
	import type { SidebarGroup, SwitcherEntry } from 'ky-components';

	const groups: SidebarGroup[] = [
		{ links: [{ href: '#home', label: 'Home', icon: HouseIcon, active: true }] },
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
				{ href: '#reports', label: 'Reports', icon: ChartLineIcon }
			]
		}
	];

	const entries: SwitcherEntry[] = [
		{ id: 'northwind', label: 'Northwind', detail: 'Enterprise', icon: BuildingsIcon },
		{ id: 'globex', label: 'Globex', detail: 'Startup', icon: RocketIcon }
	];

	let workspace = $state('northwind');
</script>

<AppShell {groups} class="h-120 overflow-hidden rounded-panel border border-line">
	{#snippet sidebarHeader()}
		<SidebarSwitcher label="Workspaces" {entries} bind:value={workspace} />
	{/snippet}
	{#snippet sidebarFooter()}
		<SidebarToggle />
	{/snippet}
	{#snippet breadcrumb()}
		<Breadcrumb crumbs={[{ label: 'Home', href: '#home' }, { label: 'Overview' }]} />
	{/snippet}
	{#snippet account()}
		<Menu label="Account menu">
			{#snippet trigger()}Ada{/snippet}
			<MenuItem>Profile</MenuItem>
			<MenuItem>Sign out</MenuItem>
		</Menu>
	{/snippet}
	<div class="space-y-4 p-6 text-sm text-ink-muted">
		<h1 class="text-lg font-medium text-ink">Overview</h1>
		{#each [...Array(12).keys()] as i (i)}
			<p>Page content, long enough that the main area scrolls while the top bar stays.</p>
		{/each}
	</div>
</AppShell>
