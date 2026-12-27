<script lang="ts">
	import { Slider } from 'ky-components';

	const duration = 214;
	let position = $state(65);
	let sliding = $state<number>();
	let playing = $state(false);

	const time = (s: number) =>
		`${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
	const spoken = (s: number) => `${Math.floor(s / 60)} minutes ${Math.floor(s % 60)} seconds`;

	$effect(() => {
		if (!playing) return;
		const timer = setInterval(() => (position = (position + 1) % duration), 1000);
		return () => clearInterval(timer);
	});
</script>

<div class="rounded-panel bg-on-overlay">
	<div
		class="rounded-panel bg-linear-100 from-overlay-strong via-series-3 to-on-overlay px-4 pt-24 pb-2"
	>
		<Slider
			tone="overlay"
			label="Seek"
			max={duration}
			value={position}
			valueText={spoken}
			onslide={(value) => (sliding = value)}
			oncommit={(value) => {
				position = value;
				sliding = undefined;
			}}
			oncancel={() => (sliding = undefined)}
		/>
		<div class="flex items-center justify-between gap-3 text-xs text-on-overlay">
			<button
				type="button"
				class="rounded-control bg-overlay-strong px-2 py-1 touch:min-h-touch"
				onclick={() => (playing = !playing)}
			>
				{playing ? 'Pause' : 'Play'}
			</button>
			<span class="rounded-control bg-overlay-strong px-2 py-1 font-mono">
				{time(sliding ?? position)} / {time(duration)}
			</span>
		</div>
	</div>
</div>
