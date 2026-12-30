<script lang="ts">
	import {
		AccountMenu,
		AppShell,
		Breadcrumb,
		Button,
		MenuItem,
		Page,
		PageHeader,
		Panel,
		SearchField,
		Section,
		SidebarBrand,
		SidebarToggle,
		StatRow
	} from 'ky-components';
	import { Logo } from 'ky-components/ky';
	import type { SidebarGroup } from 'ky-components';
	import {
		ArrowsLeftRightIcon,
		BankIcon,
		ChartLineIcon,
		FilesIcon,
		GearSixIcon,
		HouseIcon,
		ReceiptIcon,
		UsersThreeIcon,
		VaultIcon
	} from 'phosphor-svelte';

	const groups: SidebarGroup[] = [
		{
			links: [
				{ href: '#home', label: 'Home', icon: HouseIcon },
				{ href: '#portfolios', label: 'Portfolios', icon: VaultIcon, active: true },
				{ href: '#transfers', label: 'Transfers', icon: ArrowsLeftRightIcon, count: 3 }
			]
		},
		{
			label: 'Books',
			links: [
				{ href: '#accounts', label: 'Accounts', icon: BankIcon },
				{ href: '#statements', label: 'Statements', icon: ReceiptIcon },
				{ href: '#performance', label: 'Performance', icon: ChartLineIcon },
				{
					href: '#documents',
					label: 'Documents',
					icon: FilesIcon,
					count: 2,
					countTone: 'attention'
				}
			]
		},
		{
			label: 'Manage',
			links: [
				{ href: '#clients', label: 'Clients', icon: UsersThreeIcon },
				{ href: '#settings', label: 'Settings', icon: GearSixIcon }
			]
		}
	];

	let query = $state('');
</script>

<AppShell {groups}>
	{#snippet corner()}
		<SidebarBrand href="#home" aria-label="K/Y Assets, home">
			{#snippet children({ rail })}
				{#if rail}
					<Logo label="" class="h-5" />
				{:else}
					<Logo variant="wordmark" label="" class="h-5" />
					<span class="ml-2 truncate text-lg leading-none font-semibold tracking-tight">
						Assets
					</span>
				{/if}
			{/snippet}
		</SidebarBrand>
	{/snippet}
	{#snippet sidebarHeader()}
		<SearchField bind:value={query} label="Search" placeholder="Search" />
	{/snippet}
	{#snippet sidebarFooter()}
		<SidebarToggle />
	{/snippet}
	{#snippet breadcrumb()}
		<Breadcrumb
			crumbs={[{ label: 'Portfolios', href: '#portfolios' }, { label: 'Harbour fund' }]}
		/>
	{/snippet}
	{#snippet account()}
		<AccountMenu name="Ada Lindqvist" variant="icon">
			<MenuItem>Sign out</MenuItem>
		</AccountMenu>
	{/snippet}
	<Page>
		<PageHeader title="Harbour fund" summary="Holdings and movements of one portfolio.">
			{#snippet actions()}
				<Button variant="secondary">Statement</Button>
				<Button variant="primary">New transfer</Button>
			{/snippet}
		</PageHeader>
		<StatRow
			stats={[
				{ label: 'Value', value: '$1,284,000', note: 'at last close' },
				{ label: 'This month', value: '+2.4%', note: '$30,100' },
				{ label: 'Cash', value: '$96,400', note: '7.5% of the fund' }
			]}
		/>
		<Section title="Today" description="Orders and transfers since midnight.">
			<p class="text-sm text-ink-muted">Two orders filled and one transfer is waiting.</p>
		</Section>
		<Panel title="Waiting for you" description="Three transfers">
			<p class="text-sm text-ink-muted">The oldest was asked for on Monday.</p>
		</Panel>
	</Page>
</AppShell>
