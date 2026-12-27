<script lang="ts">
	import { SearchField } from 'ky-components';

	const goods = ['Desk lamps', 'Office chairs', 'Paper reams', 'Printer toner', 'Coffee beans'];

	let filter = $state('');

	const shown = $derived(
		goods.filter((name) => name.toLowerCase().includes(filter.trim().toLowerCase()))
	);
</script>

<div class="w-72 max-w-full">
	<SearchField bind:value={filter} label="Search goods" placeholder="Search goods" shortcut />
	<ul class="mt-3 min-h-40 text-sm text-ink">
		{#each shown as name (name)}
			<li class="border-t border-line py-1">{name}</li>
		{:else}
			<li class="py-1 text-ink-muted">Nothing matches.</li>
		{/each}
	</ul>
</div>
