<script lang="ts">
	import { QueueRow } from 'ky-components/media';
	import { tick } from 'svelte';

	const hint = $props.id();
	let tracks = $state(['Low Tide at Noon', 'Lantern on the Marsh', 'Sixteen Gulls']);
	let current = $state('Low Tide at Noon');
	let moved = $state('');

	async function move(event: KeyboardEvent, at: number) {
		const by = { ArrowUp: -1, ArrowDown: 1 }[event.key];
		if (!event.altKey || by === undefined) return;
		event.preventDefault();
		const to = at + by;
		if (to < 0 || to >= tracks.length) return;
		const row = event.target as HTMLElement;
		const [track] = tracks.splice(at, 1);
		tracks.splice(to, 0, track);
		moved = `${track}, ${to + 1} of ${tracks.length}`;
		// A node that is moved loses the focus.
		await tick();
		row.focus();
	}
</script>

<div class="w-full max-w-md">
	<p id={hint} class="px-2 pb-1 text-xs text-ink-muted">Alt and an arrow key move a row.</p>
	<ul aria-label="Queue to put in order">
		{#each tracks as title, i (title)}
			<li>
				<QueueRow
					{title}
					sub="Ola Brenn"
					current={title === current}
					aria-describedby={hint}
					onplay={() => (current = title)}
					onkeydown={(event) => move(event, i)}
				/>
			</li>
		{/each}
	</ul>
	<p role="status" class="sr-only top-0 left-0">{moved}</p>
</div>
