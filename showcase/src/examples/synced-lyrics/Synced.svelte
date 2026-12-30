<script lang="ts">
	import { IconButton } from 'ky-components';
	import PauseIcon from 'phosphor-svelte/lib/PauseIcon';
	import PlayIcon from 'phosphor-svelte/lib/PlayIcon';
	import { SyncedLyrics, type LyricLine } from 'ky-components/media';

	const words = [
		'The kettle hums before the light',
		'I count the boats along the quay',
		'Your coat still hanging by the door',
		'The tide keeps time for you and me',
		'',
		'We left the lantern burning low',
		'and all the gulls came home to stay',
		'A paper map, a borrowed pen',
		'the names of streets we walked in May',
		'',
		'So hum it slowly, hum it twice',
		'until the morning knows the tune'
	];
	const lines: LyricLine[] = words.map((text, i) => ({ text, start: 4 + i * 5 }));

	let position = $state(0);
	let playing = $state(false);

	$effect(() => {
		if (!playing) return;
		const timer = setInterval(() => {
			position += 0.25;
			if (position >= 70) playing = false;
		}, 250);
		return () => clearInterval(timer);
	});
</script>

<div class="flex w-full max-w-md flex-col gap-3">
	<SyncedLyrics
		{lines}
		{position}
		onseek={(start) => (position = start)}
		class="h-80 rounded-panel border border-line"
	/>
	<div class="flex items-center gap-2">
		<IconButton
			label={playing ? 'Pause' : 'Play'}
			icon={playing ? PauseIcon : PlayIcon}
			onclick={() => (playing = !playing)}
		/>
		<span class="text-sm text-ink-muted tabular-nums">{Math.floor(position)} s</span>
	</div>
</div>
