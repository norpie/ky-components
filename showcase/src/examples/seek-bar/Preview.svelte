<script lang="ts">
	import { IconButton } from 'ky-components';
	import { SeekBar, SkipButton, type Chapter, type SeekImages } from 'ky-components/media';
	import PauseIcon from 'phosphor-svelte/lib/PauseIcon';
	import PlayIcon from 'phosphor-svelte/lib/PlayIcon';
	import { onDestroy } from 'svelte';

	const duration = 754;
	const chapters: Chapter[] = [
		{ start: 0, title: 'The harbour wakes' },
		{ start: 96, title: 'Out past the wall' },
		{ start: 271, title: 'A net full of weed' },
		{ start: 282, title: 'The second cast' },
		{ start: 468, title: 'Fog' },
		{ start: 640, title: 'Home on the evening tide' }
	];

	// Two sheets of 25 pictures, one for every 16 seconds: a sun crossing a bay.
	function sheet(from: number) {
		const tiles = Array.from({ length: 25 }, (_, i) => {
			const n = from + i;
			const x = (i % 5) * 160;
			const y = Math.floor(i / 5) * 90;
			return `<g transform="translate(${x} ${y})"><rect width="160" height="90" fill="hsl(${210 - n * 4} 55% ${70 - n / 2}%)"/><circle cx="${14 + n * 2.7}" cy="${52 - Math.sin((n / 47) * Math.PI) * 34}" r="11" fill="#ffe9a8"/><path d="M0 62Q40 ${48 + (n % 5) * 3} 80 62T160 60V90H0Z" fill="#1f3d52"/></g>`;
		});
		return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450">${tiles.join('')}</svg>`)}`;
	}

	const preview: SeekImages = {
		sheets: [sheet(0), sheet(25)],
		columns: 5,
		rows: 5,
		width: 160,
		height: 90,
		interval: 16,
		// The last two tiles of the second sheet are spare.
		count: 48
	};

	let position = $state(130);
	let playing = $state(false);
	let remaining = $state(false);
	let last = $state<string>();

	// Where a button took it, for the bar to show for a moment.
	let jumped = $state<number>();
	let fade: ReturnType<typeof setTimeout> | undefined;
	onDestroy(() => clearTimeout(fade));

	function jump(by: number) {
		position = Math.min(duration, Math.max(0, position + by));
		jumped = position;
		clearTimeout(fade);
		fade = setTimeout(() => (jumped = undefined), 1500);
	}

	$effect(() => {
		if (!playing) return;
		const timer = setInterval(() => {
			position = Math.min(duration, position + 0.25);
			if (position === duration) playing = false;
		}, 250);
		return () => clearInterval(timer);
	});
</script>

<!-- Room above the bar for the bubble and its picture. -->
<div class="w-full pt-50">
	<SeekBar
		{position}
		{duration}
		{chapters}
		{preview}
		previewAt={jumped}
		buffered={Math.min(duration, position + 150)}
		bind:remaining
		onseek={(seconds) => {
			position = seconds;
			last = `Sought to ${Math.round(seconds)} s`;
		}}
		oncancel={() => (last = 'The drag was taken away')}
	/>
	<div class="mt-2 flex flex-wrap items-center gap-1">
		<SkipButton size="sm" seconds={-30} onskip={jump} />
		<IconButton
			label={playing ? 'Pause' : 'Play'}
			icon={playing ? PauseIcon : PlayIcon}
			onclick={() => (playing = !playing)}
		/>
		<SkipButton size="sm" seconds={30} onskip={jump} />
		<p class="ml-2 text-sm text-ink-muted" data-last>{last}</p>
	</div>
</div>
