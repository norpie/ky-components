<script lang="ts">
	import { MediaCard, Shelf } from 'ky-components/media';

	const words = ['Tide', 'Meadow', 'Ember', 'Granite', 'Cedar', 'Signal', 'Juniper', 'Atlas'];
	const rows = ['Continue watching', 'Short films', 'From the garden'];
</script>

<main class="min-h-dvh bg-canvas py-6 text-ink">
	<h1 class="px-6 pb-4 text-2xl font-semibold max-md:px-4">Tonight</h1>
	<div
		class="flex flex-col gap-6 [--page:calc(var(--spacing)*6)] max-md:[--page:calc(var(--spacing)*4)]"
	>
		{#each rows as row, r (row)}
			<Shelf title={row} count={40} inset="var(--page)">
				{#snippet item(i)}
					<MediaCard
						title="{words[(i + r * 3) % 8]} {i + 1}"
						sub="{12 + ((i * 7) % 80)} min"
						shape="landscape"
						href="#page"
						progress={r === 0 ? ((i * 37) % 90) / 100 + 0.05 : undefined}
					/>
				{/snippet}
			</Shelf>
		{/each}
	</div>
</main>
