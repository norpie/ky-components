<script lang="ts">
	import { ChartTip, seriesColour } from 'ky-components/charts';

	const parts = [
		{ name: 'Images', size: 46 },
		{ name: 'Video', size: 31 },
		{ name: 'Documents', size: 23 }
	];

	let width = $state(0);
	let at = $state<{ part: (typeof parts)[number]; x: number; y: number }>();

	function read(event: PointerEvent, part: (typeof parts)[number]) {
		const box = (event.currentTarget as HTMLElement).parentElement!.getBoundingClientRect();
		at = { part, x: event.clientX - box.left, y: event.clientY - box.top };
	}
</script>

<p class="mb-2 text-xs text-ink-muted">Storage: 46% images, 31% video, 23% documents</p>
<div class="relative" bind:clientWidth={width}>
	<div
		class="flex h-6 gap-px overflow-hidden rounded-control"
		role="presentation"
		onpointerleave={() => (at = undefined)}
	>
		{#each parts as part, i (part.name)}
			<div
				role="presentation"
				class="forced-color-adjust-none"
				style:width="{part.size}%"
				style:background={seriesColour(i)}
				onpointermove={(event) => read(event, part)}
				onpointerdown={(event) => read(event, part)}
			></div>
		{/each}
	</div>
	{#if at}
		<ChartTip x={at.x} y={at.y} within={width}>
			<p class="text-2xs text-ink-muted">{at.part.name}</p>
			<p class="font-mono text-sm tabular-nums">{at.part.size}%</p>
		</ChartTip>
	{/if}
</div>
