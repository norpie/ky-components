<script lang="ts">
	import { Chip } from 'ky-components';
	import { SvelteSet } from 'svelte/reactivity';

	const genres = ['Drama', 'Comedy', 'Documentary', 'Science fiction', 'Crime', 'Animation'];
	const chosen = new SvelteSet(['Comedy']);
</script>

<div class="flex w-full max-w-72 flex-col gap-4">
	<div class="flex flex-wrap gap-2" role="group" aria-label="Genres">
		{#each genres as genre (genre)}
			<Chip
				pressed={chosen.has(genre)}
				onclick={() => (chosen.has(genre) ? chosen.delete(genre) : chosen.add(genre))}
			>
				{genre}
			</Chip>
		{/each}
	</div>
	<div class="flex flex-wrap gap-2">
		<Chip onclick={() => chosen.clear()}>Clear all</Chip>
	</div>
</div>
