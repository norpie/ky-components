<script lang="ts">
	import { Panel, TextAction } from 'ky-components';
	import { WarehouseIcon } from 'phosphor-svelte';

	let pinned = $state(false);
</script>

<div class="grid gap-4 md:grid-cols-3">
	<Panel title="North depot" href="#north-depot" description="Timber and masonry">
		{#snippet action()}
			<TextAction
				class="aria-pressed:font-semibold"
				aria-pressed={pinned}
				onclick={() => (pinned = !pinned)}
			>
				Pin
			</TextAction>
		{/snippet}
		<p class="text-sm text-ink-muted">1,284 items, 3 repairs open.</p>
	</Panel>
	<Panel title="South depot" href="#south-depot" description="Metal and fuel" icon={WarehouseIcon}>
		<p class="text-sm text-ink-muted">967 items, 1 repair open.</p>
	</Panel>
	<Panel
		title="River yard"
		href="#river-yard"
		target="_blank"
		rel="noreferrer"
		description="Sand and gravel"
	>
		<p class="text-sm text-ink-muted">655 items, nothing to repair.</p>
	</Panel>
</div>
