<script lang="ts">
	import { cn, iconButtonClass, Menu, MenuItem } from 'ky-components';
	import { MediaCard } from 'ky-components/media';
	import DotsThreeIcon from 'phosphor-svelte/lib/DotsThreeIcon';

	let last = $state('Nothing picked yet.');
	const albums = ['Slow Sunday', 'The Garden Sessions, Volume Two'];
</script>

<div class="grid grid-cols-[repeat(2,minmax(0,calc(var(--spacing)*36)))] gap-4">
	{#each albums as title (title)}
		<MediaCard {title} sub="9 tracks" shape="square" onclick={() => (last = `Opened ${title}.`)}>
			{#snippet menu()}
				<Menu
					label="Actions for {title}"
					class={cn(iconButtonClass({ size: 'sm' }), 'border-0 bg-transparent px-0')}
				>
					{#snippet trigger()}
						<DotsThreeIcon class="size-5" weight="bold" aria-hidden="true" />
					{/snippet}
					<MenuItem onSelect={() => (last = `${title} plays next.`)}>Play next</MenuItem>
					<MenuItem onSelect={() => (last = `${title} is in the queue.`)}>Add to queue</MenuItem>
				</Menu>
			{/snippet}
		</MediaCard>
	{/each}
</div>
<p class="mt-3 text-sm text-ink-muted" role="status">{last}</p>
