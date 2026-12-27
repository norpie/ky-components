<script lang="ts">
	import { JumpBar, MediaCard, TvScreen, VirtualGrid, type JumpMark } from 'ky-components/media';

	const words = ['Boats', 'Orchard', 'Ferry', 'Hill', 'Hours', 'Street', 'Rain', 'Lights'];
	const letters = 'ABCDEFGHIJKLMNOPRSTUVW';
	const count = 5000;

	const each = Math.ceil(count / letters.length);
	const title = (i: number) =>
		`${letters[Math.floor(i / each)]} is for ${words[i % words.length]} ${(i % each) + 1}`;

	const marks: JumpMark[] = [...letters].map((label, at) => ({ label, index: at * each }));

	const tabs = ['All', 'Unwatched', 'Recently added'];
	let tab = $state('All');
	let end = $state(0);
	let grid = $state<VirtualGrid>();

	// A nearly white picture, to see the ring and the marks beside one.
	const snow = `data:image/svg+xml,${encodeURIComponent(
		'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 300"><rect width="200" height="300" fill="#f7f7f4"/><circle cx="142" cy="70" r="30" fill="#e8e6dc"/><path d="M0 230 80 170l60 50 60-40v120H0z" fill="#eceae2"/></svg>'
	)}`;
</script>

<TvScreen>
	{#snippet bar()}
		<!-- The row lands on the open tab when the arrows come up to it. -->
		<div data-tv-row="current" class="flex items-center gap-1">
			<h1 class="me-auto text-3xl font-semibold">Films</h1>
			{#each tabs as name (name)}
				<button
					type="button"
					aria-pressed={tab === name}
					onclick={() => (tab = name)}
					class="h-9 rounded-full px-4 text-sm font-medium aria-pressed:bg-ink/15"
				>
					{name}
				</button>
			{/each}
		</div>
	{/snippet}

	<div class="flex gap-6">
		<VirtualGrid
			bind:this={grid}
			{count}
			onview={(_, rowEnd) => (end = rowEnd)}
			minItemWidth="calc(var(--spacing) * 28)"
			gap="calc(var(--spacing) * 4)"
			rowHeight={(width, spacing) => width * 1.5 + spacing * 14}
			class="flex-1 scroll-mt-4 p-1"
			label="Films"
		>
			{#snippet item(i)}
				<MediaCard
					title={i === 2 ? 'C is for the Cellar Door Nobody Ever Thought to Open' : title(i)}
					sub={String(1990 + (i % 34))}
					src={i === 1 ? snow : undefined}
					done={i % 11 === 1}
					progress={i % 13 === 4 ? 0.4 : undefined}
					href="#film-{i}"
				/>
			{/snippet}
		</VirtualGrid>
		<!-- As tall as the screen leaves room for, and there while the grid scrolls. -->
		<div class="sticky top-0 h-[70vh] shrink-0">
			<JumpBar
				{marks}
				activeIndex={end}
				onjump={(mark) => grid?.scrollToIndex(mark.index)}
				label="Jump to a letter"
			/>
		</div>
	</div>
</TvScreen>
