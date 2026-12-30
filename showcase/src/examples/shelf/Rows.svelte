<script lang="ts">
	import { TextAction } from 'ky-components';
	import { MediaCard, Shelf } from 'ky-components/media';

	const firsts = ['Paper', 'Salt', 'Night', 'Copper', 'Quiet', 'Lantern', 'Winter', 'Harbour'];
	const seconds = ['Boats', 'Orchard', 'Ferry', 'Hill', 'Hours', 'Street', 'Rain', 'Lights'];
	const film = (i: number) => ({
		title: `${firsts[i % 8]} ${seconds[(i + Math.floor(i / 8)) % 8]}`,
		sub: String(1990 + (i % 34))
	});

	let loaded = $state('');
	// Kept by the host, such as for the way back to the page.
	let position = $state(0);
</script>

<div class="flex flex-col gap-6">
	<Shelf
		title="Recently added"
		count={5000}
		href="#rows"
		onrange={(a, b) => (loaded = `${a}–${b}`)}
	>
		{#snippet item(i)}
			<MediaCard {...film(i)} href="#rows" progress={i % 5 === 1 ? 0.4 : 0} done={i % 7 === 3} />
		{/snippet}
	</Shelf>
	<p class="-mt-4 text-xs text-ink-muted">In the page: {loaded}</p>

	<Shelf
		title="Albums for a long drive"
		count={24}
		itemWidth="calc(var(--spacing) * 40)"
		itemWidthPhone="42vw"
		bind:position
	>
		{#snippet actions()}
			<TextAction onclick={() => (position = 0)} disabled={position < 1}>
				Back to the first
			</TextAction>
		{/snippet}
		{#snippet item(i)}
			<MediaCard title={film(i + 3).title} sub="{8 + (i % 5)} tracks" shape="square" href="#rows" />
		{/snippet}
	</Shelf>

	<Shelf title="Three, so nothing scrolls" count={3}>
		{#snippet item(i)}
			<MediaCard {...film(i + 11)} href="#rows" />
		{/snippet}
	</Shelf>
</div>
