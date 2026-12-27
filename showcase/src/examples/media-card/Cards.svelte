<script lang="ts">
	import { MediaCard } from 'ky-components/media';

	const films = [
		{ title: 'The Quiet Orchard', sub: '2019' },
		{ title: 'Salt and Cedar', sub: '2021 · 1 h 48 min' },
		{ title: 'A Year of Rain Over the Northern Harbour', sub: '2016' },
		{ title: 'Copper Hill', sub: ['Episode 4', 'The long way round'] }
	];
</script>

<div class="grid grid-cols-[repeat(auto-fill,minmax(calc(var(--spacing)*30),1fr))] gap-4">
	{#each films as film (film.title)}
		<MediaCard {...film} href="#cards" />
	{/each}
</div>
