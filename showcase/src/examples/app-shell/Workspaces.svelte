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
		Section,
		SidebarSwitcher,
		SidebarToggle,
		StatRow
	} from 'ky-components';
	import { Logo } from 'ky-components/ky';
	import type { SidebarGroup, SwitcherEntry } from 'ky-components';
	import {
		BinocularsIcon,
		BuildingsIcon,
		ChartLineIcon,
		DatabaseIcon,
		FlaskIcon,
		GearSixIcon,
		HouseIcon,
		PlayIcon,
		UserIcon
	} from 'phosphor-svelte';

	const groups: SidebarGroup[] = [
		{
			links: [
				{ href: '#home', label: 'Home', icon: HouseIcon },
				{ href: '#runs', label: 'Runs', icon: PlayIcon, active: true, count: 4 },
				{ href: '#watches', label: 'Watches', icon: BinocularsIcon }
			]
		},
		{
			label: 'Workspace',
			links: [
				{ href: '#sources', label: 'Sources', icon: DatabaseIcon },
				{ href: '#experiments', label: 'Experiments', icon: FlaskIcon },
				{ href: '#reports', label: 'Reports', icon: ChartLineIcon },
				{ href: '#settings', label: 'Settings', icon: GearSixIcon }
			]
		}
	];

	const entries: SwitcherEntry[] = [
		{ id: 'research', label: 'Research desk', detail: '12 members', icon: BuildingsIcon },
		{ id: 'lab', label: 'Pricing lab', detail: '4 members', icon: FlaskIcon },
		{ id: 'own', label: 'Ada Lindqvist', detail: 'Personal', icon: UserIcon }
	];

	let workspace = $state('research');
</script>

<AppShell {groups}>
	{#snippet corner()}
		<SidebarSwitcher
			label="Workspaces"
			{entries}
			bind:value={workspace}
			add={{ label: 'New workspace', onselect: () => {} }}
		>
			{#snippet mark()}<Logo label="" class="h-5" />{/snippet}
		</SidebarSwitcher>
	{/snippet}
	{#snippet sidebarFooter()}
		<SidebarToggle />
	{/snippet}
	{#snippet breadcrumb()}
		<Breadcrumb crumbs={[{ label: 'Runs', href: '#runs' }, { label: 'Nightly forecast' }]} />
	{/snippet}
	{#snippet account()}
		<AccountMenu name="Ada Lindqvist" variant="icon">
			<MenuItem>Sign out</MenuItem>
		</AccountMenu>
	{/snippet}
	<Page>
		<PageHeader title="Nightly forecast" summary="One run of the forecast, and what it read.">
			{#snippet actions()}
				<Button variant="secondary">Compare</Button>
				<Button variant="primary">Run again</Button>
			{/snippet}
		</PageHeader>
		<StatRow
			stats={[
				{ label: 'Took', value: '4 min 12 s', note: 'median 3 min 50 s' },
				{ label: 'Rows read', value: '1.28 M', note: 'from three sources' },
				{ label: 'Error', value: '2.1%', note: 'against last week' }
			]}
		/>
		<Section title="Steps" description="In the order they ran.">
			<p class="text-sm text-ink-muted">Five steps, all finished.</p>
		</Section>
		<Panel title="Output" description="Two files">
			<p class="text-sm text-ink-muted">The forecast and its residuals.</p>
		</Panel>
	</Page>
</AppShell>
