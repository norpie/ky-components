<script lang="ts">
	import { TextAction } from 'ky-components';
	import { MediaCard, VirtualGrid } from 'ky-components/media';

	const firsts = ['Paper', 'Salt', 'Night', 'Copper', 'Quiet', 'Lantern', 'Winter', 'Harbour'];
	const seconds = ['Boats', 'Orchard', 'Ferry', 'Hill', 'Hours', 'Street', 'Rain', 'Lights'];

	let first = $state(0);
	let grid = $state<VirtualGrid>();
</script>

<div class="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1">
	<p class="mr-auto text-sm text-ink-muted tabular-nums">First in view: {first + 1} of 5,000</p>
	<TextAction onclick={() => grid?.scrollToIndex(2500)}>Go to item 2,501</TextAction>
	<TextAction onclick={() => grid?.scrollToIndex(0)}>Back to the top</TextAction>
</div>
<div class="h-120 overflow-y-auto">
	<VirtualGrid
		bind:this={grid}
		onview={(item) => (first = item)}
		label="Films"
		count={5000}
		minItemWidth="calc(var(--spacing) * 26)"
		rowHeight={(width, spacing) => width * 1.5 + spacing * 13}
		class="p-1"
	>
		{#snippet item(i)}
			<MediaCard
				title="{firsts[i % 8]} {seconds[(i + Math.floor(i / 8)) % 8]}"
				sub="Number {i + 1}"
				href="#in-box"
			/>
		{/snippet}
	</VirtualGrid>
</div>
