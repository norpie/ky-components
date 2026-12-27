<script lang="ts">
	import { Page, PageHeader, Panel, SegmentedControl } from 'ky-components';

	const widths = [
		{ value: 'narrow', label: 'Narrow' },
		{ value: 'default', label: 'Default' },
		{ value: 'wide', label: 'Wide' }
	];
	let width = $state('default');
</script>

<!-- The dashed line only marks the column here. -->
<Page
	as="main"
	width={width as 'narrow' | 'default' | 'wide'}
	class="rounded-panel border border-dashed border-line-strong p-3"
>
	<PageHeader title="Page widths" summary="The column is centred and no wider than its width.">
		{#snippet actions()}
			<SegmentedControl items={widths} bind:value={width} label="Width" />
		{/snippet}
	</PageHeader>
	<Panel title="Warehouse">
		<p class="text-sm text-ink-muted">Forty crates are in stock and six are on their way.</p>
	</Panel>
</Page>
