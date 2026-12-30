<script lang="ts">
	import { Switch } from 'ky-components';
	import { PlayerPill, SkipButton } from 'ky-components/media';

	let playing = $state(false);
	let broken = $state(false);
	let position = $state(4210);
	const duration = 27_480;
</script>

<div class="flex w-full flex-col items-start gap-3">
	<PlayerPill
		class="w-full max-w-96"
		title="A Keeper of Small Harbours and the Winters That Came to Them"
		sub="Chapter 7: The ice goes out"
		error={broken ? 'Can’t play this: the file is out of reach.' : undefined}
		tint="#2f6f8f"
		{playing}
		progress={position / duration}
		onplaypause={() => (playing = !playing)}
		onopen={() => {}}
	>
		{#snippet actions()}
			<SkipButton
				size="md"
				seconds={30}
				onskip={(s) => (position = Math.min(duration, position + s))}
			/>
		{/snippet}
	</PlayerPill>
	<Switch
		bind:checked={() => broken, (next) => ((broken = next), (playing = false))}
		label="The file is out of reach"
	/>
</div>
