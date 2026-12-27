<script lang="ts">
	import {
		AppShell,
		Breadcrumb,
		Button,
		Page,
		PageHeader,
		Panel,
		Section,
		StatRow
	} from 'ky-components';
	import type { SidebarGroup } from 'ky-components';
	import { HouseIcon, PackageIcon, TruckIcon } from 'phosphor-svelte';

	const groups: SidebarGroup[] = [
		{
			links: [
				{ href: '#home', label: 'Home', icon: HouseIcon },
				{ href: '#warehouses', label: 'Warehouses', icon: PackageIcon, active: true },
				{ href: '#shipments', label: 'Shipments', icon: TruckIcon }
			]
		}
	];
</script>

<AppShell {groups}>
	{#snippet breadcrumb()}
		<Breadcrumb crumbs={[{ label: 'Warehouses', href: '#warehouses' }, { label: 'North depot' }]} />
	{/snippet}
	<Page>
		<PageHeader title="North depot" summary="Stock and movements for one warehouse.">
			{#snippet actions()}
				<Button variant="secondary">Export</Button>
				<Button variant="primary">Add stock</Button>
			{/snippet}
		</PageHeader>
		<StatRow
			stats={[
				{ label: 'In stock', value: '1,284', note: 'crates' },
				{ label: 'On the way', value: '96', note: 'two shipments' },
				{ label: 'Free space', value: '18%', note: 'of 3,200 m²' }
			]}
		/>
		<Section title="Today" description="What arrived and what left since midnight.">
			<p class="text-sm text-ink-muted">Two shipments arrived and one left.</p>
		</Section>
		<Panel title="Loading dock" description="Three bays">
			<p class="text-sm text-ink-muted">One bay is free.</p>
		</Panel>
	</Page>
</AppShell>
