<script lang="ts">
	import { Button, PageHeader, Select } from 'ky-components';
	import { CubeIcon } from 'phosphor-svelte';

	const periods = [
		{ value: '7d', label: 'Last 7 days' },
		{ value: '30d', label: 'Last 30 days' },
		{ value: '90d', label: 'Last 90 days' }
	];
	let period = $state('30d');
</script>

<PageHeader title="Timber boards" summary="Trades, price and volume for one item.">
	{#snippet leading()}
		<span class="text-ink-muted"><CubeIcon size={26} weight="light" /></span>
	{/snippet}
	{#snippet actions()}
		<Select items={periods} bind:value={period} label="Period" class="w-40" />
		<Button variant="secondary">Export</Button>
	{/snippet}
	{#snippet about()}
		<p>
			Prices are the volume-weighted mean of the day's fills. Volume counts both sides of each trade
			once.
		</p>
	{/snippet}
</PageHeader>
