<script lang="ts">
	import { Button } from 'ky-components';
	import { Equaliser } from 'ky-components/media';

	let playing = $state(true);
</script>

<div class="flex items-center gap-6">
	<span class="flex items-center gap-2 text-sm text-accent-ink">
		<Equaliser {playing} label={playing ? 'Playing' : 'Paused'} />
		Low Tide at Noon
	</span>
	<Equaliser {playing} class="size-7 text-ink" />
	<Button size="sm" onclick={() => (playing = !playing)}>{playing ? 'Pause' : 'Play'}</Button>
</div>
