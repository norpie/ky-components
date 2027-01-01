<script lang="ts">
	import { Composer } from 'ky-components/chat';

	let draft = $state('');
	let asked = $state('');
</script>

<div class="grid w-120 max-w-full gap-3">
	{#if asked}
		<p class="text-sm wrap-break-word text-ink-muted">Asked: {asked}</p>
	{/if}
	<Composer
		bind:value={draft}
		onsend={(text) => {
			asked = text.trim();
			draft = '';
		}}
		rows={3}
		stacked
		showLabels
		sendLabel="Ask"
		label="Question"
		placeholder="Ask the garden club about your beds, your soil or this month's planting"
	/>
</div>
