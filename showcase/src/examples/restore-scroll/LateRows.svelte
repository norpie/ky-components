<script lang="ts">
	import { Button, restoreScroll, scrollPlace } from 'ky-components';
	import { onDestroy, tick } from 'svelte';

	const all = Array.from({ length: 40 }, (_, i) => `Order ${i + 1}`);

	let rows = $state(all);
	let list = $state<HTMLElement>();
	let timer: ReturnType<typeof setTimeout> | undefined;

	onDestroy(() => clearTimeout(timer));

	async function reload() {
		if (!list) return;
		// Not `scrollTop`: pressed again before the rows are back, that is the top.
		const top = scrollPlace(list);
		rows = [];
		await tick();
		// The list is still empty here, so a plain `scrollTo` would stay at the top.
		restoreScroll(list, top);
		clearTimeout(timer);
		timer = setTimeout(() => (rows = all), 500);
	}
</script>

<div class="flex w-64 max-w-full flex-col gap-3">
	<div bind:this={list} class="h-48 overflow-y-auto rounded-panel border border-line">
		<ul>
			{#each rows as row (row)}
				<li class="border-b border-line px-3 py-2 text-sm text-ink">{row}</li>
			{:else}
				<li class="px-3 py-2 text-sm text-ink-muted">Loading…</li>
			{/each}
		</ul>
	</div>
	<Button variant="secondary" onclick={reload}>Load the rows again</Button>
</div>
