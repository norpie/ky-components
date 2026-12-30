<script lang="ts">
	import { Button, Sidebar, SidebarSwitcher } from 'ky-components';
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

	let open = $state(false);
</script>

<Button onclick={() => (open = true)}>Open menu</Button>

<Sidebar {groups} bind:open class="md:hidden">
	{#snippet corner()}
		<SidebarSwitcher label="Workspaces" {entries} bind:value={workspace} />
	{/snippet}
</Sidebar>
