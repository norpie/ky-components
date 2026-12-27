<script lang="ts">
	import { JumpBar, MediaCard, VirtualGrid, type JumpMark } from 'ky-components/media';

	const words = ['Boats', 'Orchard', 'Ferry', 'Hill', 'Hours', 'Street', 'Rain', 'Lights'];
	const letters = 'ABCDEFGHIJKLMNOPRSTUVW';
	const count = 5000;

	// Sorted titles, the same number under each letter.
	const each = Math.ceil(count / letters.length);
	const title = (i: number) =>
		`${letters[Math.floor(i / each)]} is for ${words[i % words.length]} ${(i % each) + 1}`;

	const marks: JumpMark[] = [...'#ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((label) => {
		const at = letters.indexOf(label);
		return {
			label,
			title: label === '#' ? 'Numbers' : undefined,
			index: at * each,
			disabled: at < 0
		};
	});

	let end = $state(0);
	let grid = $state<VirtualGrid>();
</script>

<div class="flex h-120 gap-2">
	<div class="min-w-0 flex-1 overflow-y-auto">
		<VirtualGrid
			bind:this={grid}
			onview={(_, rowEnd) => (end = rowEnd)}
			{count}
			minItemWidth="calc(var(--spacing) * 22)"
			gap="calc(var(--spacing) * 3)"
			rowHeight={(width, spacing) => width * 1.5 + spacing * 13}
			class="p-1"
		>
			{#snippet item(i)}
				<MediaCard title={title(i)} sub={String(1990 + (i % 34))} href="#library" />
			{/snippet}
		</VirtualGrid>
	</div>
	<JumpBar
		{marks}
		activeIndex={end}
		onjump={(mark) => grid?.scrollToIndex(mark.index)}
		label="Jump to a letter"
	/>
</div>
