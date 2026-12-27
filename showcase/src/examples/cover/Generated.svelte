<script lang="ts">
	import { Cover } from 'ky-components/media';

	const titles = [
		'The Quiet Orchard',
		'Salt and Cedar',
		'A Year of Rain',
		'Copper Hill',
		'Lantern Street',
		'Tidewater'
	];
</script>

<div class="grid grid-cols-[repeat(auto-fill,minmax(calc(var(--spacing)*28),1fr))] gap-4">
	{#each titles as title (title)}
		<Cover {title} />
	{/each}
</div>
<div class="mt-4 flex items-center gap-3">
	{#each titles.slice(0, 3) as title (title)}
		<Cover {title} shape="square" class="w-11" />
	{/each}
	<p class="text-sm text-ink-muted">Too small for a title, they show its first letter.</p>
</div>
