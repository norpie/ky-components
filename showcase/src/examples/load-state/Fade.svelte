<script lang="ts">
	import { Button, Checkbox, LoadState, Skeleton, type LoadPhase } from 'ky-components';

	let phase = $state<LoadPhase>('ready');
	let tall = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	function read() {
		clearTimeout(timer);
		phase = 'loading';
		timer = setTimeout(() => (phase = 'ready'), 800);
	}

	$effect(() => () => clearTimeout(timer));
</script>

<div class="flex flex-wrap items-center gap-x-4 gap-y-3">
	<Button onclick={read}>Read again</Button>
	<Checkbox bind:checked={tall} label="A placeholder taller than the content" />
</div>

<div class="mt-3 rounded-panel border border-line">
	<LoadState state={phase} class="px-4">
		<ul class="py-4 text-sm text-ink">
			<li class="py-1">Granite tiles</li>
			<li class="py-1">Pine beams</li>
			<li class="py-1">Copper pipe</li>
			<li class="py-1">Copper wire</li>
			<li class="py-1">Glass panes</li>
		</ul>
		{#snippet loading()}
			<div class="flex flex-col gap-4 py-4">
				{#each { length: tall ? 10 : 2 }, row (row)}
					<Skeleton class={row % 2 ? 'w-2/3' : 'w-11/12'} />
				{/each}
			</div>
		{/snippet}
	</LoadState>
</div>
<p class="mt-3 text-xs text-ink-muted">The text under the box moves with it.</p>
