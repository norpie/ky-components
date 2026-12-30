<script lang="ts">
	import { IconButton } from 'ky-components';
	import PauseIcon from 'phosphor-svelte/lib/PauseIcon';
	import PlayIcon from 'phosphor-svelte/lib/PlayIcon';
	import { Equaliser } from 'ky-components/media';

	let playing = $state(true);
</script>

<div class="flex items-center gap-6">
	<span class="flex items-center gap-2 text-sm text-accent-ink">
		<Equaliser {playing} label={playing ? 'Playing' : 'Paused'} />
		Low Tide at Noon
	</span>
	<Equaliser {playing} class="size-7 text-ink" />
	<IconButton
		label={playing ? 'Pause' : 'Play'}
		icon={playing ? PauseIcon : PlayIcon}
		onclick={() => (playing = !playing)}
	/>
</div>
