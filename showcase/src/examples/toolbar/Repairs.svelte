<script lang="ts">
	import {
		Button,
		EmptyResults,
		PageHeader,
		RowItem,
		RowList,
		SegmentedControl,
		Select,
		StatusBadge,
		Toolbar
	} from 'ky-components';
	import { PlusIcon } from 'phosphor-svelte';

	const repairs = [
		['Loading ramp, north side', 'North depot', 'Parts due 14 Jan', 'open'],
		['Forklift 3, front tyre', 'South depot', 'Booked for 6 Jan', 'open'],
		['Roof light over bay 2', 'North depot', 'Finished 19 Dec', 'done']
	] as const;
	const depots = [
		{ value: '', label: 'Any depot' },
		{ value: 'North depot', label: 'North depot' },
		{ value: 'South depot', label: 'South depot' }
	];
	const statuses = [
		{ value: 'open', label: 'Open' },
		{ value: 'done', label: 'Done' },
		{ value: 'all', label: 'All' }
	];

	let search = $state('');
	let depot = $state('');
	let status = $state('all');

	const shown = $derived(
		repairs.filter(
			([title, where, , state]) =>
				title.toLowerCase().includes(search.trim().toLowerCase()) &&
				(!depot || where === depot) &&
				(status === 'all' || state === status)
		)
	);

	function clearFilters() {
		depot = '';
		status = 'all';
	}
</script>

<div class="grid gap-4">
	<PageHeader title="Repairs">
		{#snippet actions()}
			<Button variant="primary" class="gap-2">
				<PlusIcon size={16} weight="bold" />New repair
			</Button>
		{/snippet}
	</PageHeader>

	<Toolbar
		bind:search
		searchLabel="Search repairs by title"
		searchPlaceholder="Search"
		filterCount={depot ? 1 : 0}
		count="{shown.length} {shown.length === 1 ? 'repair' : 'repairs'}"
	>
		{#snippet filters()}
			<Select label="Depot" items={depots} bind:value={depot} />
		{/snippet}
		{#snippet order()}
			<SegmentedControl label="Status" items={statuses} bind:value={status} />
		{/snippet}
	</Toolbar>

	{#if shown.length > 0}
		<RowList class="border-y border-line">
			{#each shown as [title, where, next, state] (title)}
				<RowItem {title} href="#{title}" meta={[where, next]}>
					{#snippet action()}
						<StatusBadge tone={state === 'done' ? 'good' : 'neutral'}>
							{state === 'done' ? 'Done' : 'Open'}
						</StatusBadge>
					{/snippet}
				</RowItem>
			{/each}
		</RowList>
	{:else}
		<EmptyResults
			what="repairs"
			query={search}
			onclearquery={() => (search = '')}
			onclearfilters={depot || status !== 'all' ? clearFilters : undefined}
			class="border-t border-line py-12"
		/>
	{/if}
</div>
