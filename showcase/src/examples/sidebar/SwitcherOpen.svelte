<script lang="ts">
	import { Sidebar, SidebarSwitcher, SidebarToggle } from 'ky-components';
	import {
		BuildingsIcon,
		ChartLineIcon,
		CreditCardIcon,
		FactoryIcon,
		HouseIcon,
		RocketIcon,
		TrayIcon,
		UsersIcon,
		UsersThreeIcon
	} from 'phosphor-svelte';
	import type { SidebarGroup, SwitcherEntry } from 'ky-components';

	const groups: SidebarGroup[] = [
		{
			links: [
				{ href: '#home', label: 'Home', icon: HouseIcon },
				{ href: '#inbox', label: 'Inbox', icon: TrayIcon }
			]
		},
		{
			label: 'Reports',
			links: [
				{ href: '#overview', label: 'Overview', icon: ChartLineIcon, active: true },
				{ href: '#revenue', label: 'Revenue', icon: CreditCardIcon },
				{ href: '#customers', label: 'Customers', icon: UsersIcon }
			]
		},
		{
			label: 'Settings',
			links: [
				{ href: '#members', label: 'Members', icon: UsersThreeIcon },
				{ href: '#billing', label: 'Billing', icon: CreditCardIcon }
			]
		}
	];

	const entries: SwitcherEntry[] = [
		{
			id: 'northwind',
			label: 'Northwind',
			detail: 'Enterprise',
			icon: BuildingsIcon,
			shortcut: 'Ctrl 1'
		},
		{ id: 'globex', label: 'Globex', detail: 'Startup', icon: RocketIcon, shortcut: 'Ctrl 2' },
		{ id: 'initech', label: 'Initech', icon: FactoryIcon, shortcut: 'Ctrl 3' }
	];

	let workspace = $state('northwind');
	// The sidebar is hidden on a phone.
	let open = $state(matchMedia('(min-width: 48rem)').matches);
</script>

<div class="flex h-120 overflow-hidden rounded-panel border border-line">
	<Sidebar {groups}>
		{#snippet corner()}
			<SidebarSwitcher
				label="Workspaces"
				{entries}
				bind:value={workspace}
				bind:open
				sheet={false}
				add={{ label: 'Add workspace', onselect: () => {} }}
			/>
		{/snippet}
		{#snippet footer()}
			<SidebarToggle />
		{/snippet}
	</Sidebar>
	<main class="flex-1 bg-canvas p-6 text-sm text-ink-muted">Page content sits here.</main>
</div>
