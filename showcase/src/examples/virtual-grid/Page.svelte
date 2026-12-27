<script lang="ts">
	import { MediaCard, VirtualGrid } from 'ky-components/media';
	import { SvelteSet } from 'svelte/reactivity';

	const words = ['Tide', 'Meadow', 'Ember', 'Granite', 'Cedar', 'Signal', 'Juniper', 'Atlas'];

	// Pages of 50 that arrive a moment after they are asked for, as from a server.
	const loaded = new SvelteSet<number>();
	const asked: number[] = [];

	function load(first: number, last: number) {
		for (let page = Math.floor(first / 50); page <= Math.floor(last / 50); page++) {
			if (asked.includes(page)) continue;
			asked.push(page);
			setTimeout(() => loaded.add(page), 400);
		}
	}
</script>

<main class="min-h-dvh bg-canvas p-6 text-ink max-md:p-4">
	<h1 class="mb-4 text-2xl font-semibold">All albums</h1>
	<VirtualGrid count={5000} onrange={load} rowHeight={(width, spacing) => width + spacing * 13}>
		{#snippet item(i)}
			{#if loaded.has(Math.floor(i / 50))}
				<MediaCard
					title="{words[i % 8]} {i + 1}"
					sub="{6 + (i % 9)} tracks"
					shape="square"
					href="#page"
				/>
			{:else}
				<div class="aspect-square animate-pulse rounded-control bg-surface-strong"></div>
			{/if}
		{/snippet}
	</VirtualGrid>
</main>
