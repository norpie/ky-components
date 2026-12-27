<script lang="ts">
	import { SeekBar } from 'ky-components/media';

	let film = $state(3725);
	let unknown = $state(0);
</script>

<div class="flex w-full max-w-md flex-col gap-4 pt-10">
	<SeekBar
		layout="below"
		position={film}
		duration={7325}
		remaining
		label="Seek in the film"
		onseek={(seconds) => (film = seconds)}
	/>
	<!-- A duration that isn't known yet. -->
	<SeekBar
		position={unknown}
		duration={Number.NaN}
		label="Seek in the next one"
		onseek={(seconds) => (unknown = seconds)}
	/>
</div>
