<script lang="ts">
	import { MediaCard, Shelf, TvScreen } from 'ky-components/media';

	const words = ['Tide', 'Meadow', 'Ember', 'Granite', 'Cedar', 'Signal', 'Juniper', 'Atlas'];
	const rows = [
		{ title: 'Carry on', count: 30 },
		{ title: 'Short films', count: 5000 },
		{ title: 'From the garden', count: 24 }
	];

	const title = (i: number, row: number) => `${words[(i + row * 3) % 8]} ${i + 1}`;
</script>

<TvScreen>
	<div class="-mx-(--tv-margin) flex flex-col gap-2 pt-[5vh]">
		{#each rows as row, r (row.title)}
			<Shelf
				title={row.title}
				count={row.count}
				inset="var(--tv-margin)"
				itemWidth="calc(var(--spacing) * 48)"
			>
				{#snippet item(i)}
					<MediaCard
						title={title(i, r)}
						sub="{12 + ((i * 7) % 80)} min"
						shape="landscape"
						progress={r === 0 ? ((i * 37) % 80) / 100 + 0.1 : undefined}
						href="#{r}-{i}"
					/>
				{/snippet}
			</Shelf>
		{/each}
	</div>
</TvScreen>
