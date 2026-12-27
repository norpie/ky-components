<script lang="ts">
	import { Button } from 'ky-components';
	import { UpNext } from 'ky-components/media';

	const total = 10;
	let seconds = $state<number>();
	let said = $state('');

	$effect(() => {
		if (seconds === undefined) return;
		const timer = setTimeout(() => {
			if (seconds! > 1) seconds = seconds! - 1;
			else play();
		}, 1000);
		return () => clearTimeout(timer);
	});

	function play() {
		seconds = undefined;
		said = 'Playing the next one';
	}
</script>

<div class="flex w-full max-w-md flex-col items-start gap-3">
	<Button
		size="sm"
		onclick={() => {
			seconds = total;
			said = '';
		}}
	>
		End the episode
	</Button>
	{#if seconds !== undefined}
		<UpNext
			title="The Ferry Does Not Wait"
			sub="The Tin Lighthouse · Episode 4"
			{seconds}
			{total}
			onplay={play}
			oncancel={() => {
				seconds = undefined;
				said = 'Staying here';
			}}
			class="w-full"
		/>
	{:else}
		<p class="text-sm text-ink-muted">{said}</p>
	{/if}
</div>
