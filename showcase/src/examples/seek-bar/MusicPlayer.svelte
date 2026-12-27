<script lang="ts">
	import { IconButton, SegmentedControl } from 'ky-components';
	import {
		ChapterList,
		Cover,
		QueueRow,
		SeekBar,
		SkipButton,
		SyncedLyrics,
		VolumeControl,
		type Chapter,
		type LyricLine
	} from 'ky-components/media';
	import PauseIcon from 'phosphor-svelte/lib/PauseIcon';
	import PlayIcon from 'phosphor-svelte/lib/PlayIcon';

	const tracks = [
		{ title: 'Low Tide at Noon', sub: 'Ola Brenn', duration: 214 },
		{ title: 'Lantern on the Marsh', sub: 'Ola Brenn', duration: 187 },
		{ title: 'Sixteen Gulls', sub: 'Ola Brenn', duration: 158 },
		{ title: 'The Orchard Gate', sub: 'Pell & Daughter', duration: 242 }
	];
	const chapters: Chapter[] = [
		{ start: 0, title: 'Opening' },
		{ start: 24, title: 'First verse' },
		{ start: 69, title: 'Chorus' },
		{ start: 112, title: 'Second verse' },
		{ start: 164, title: 'Ending' }
	];
	const lines: LyricLine[] = [
		'',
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
	].map((text, i) => ({ text, start: i * 14 }));

	let track = $state(0);
	let position = $state(47);
	let playing = $state(false);
	let view = $state('Lyrics');
	const views = ['Lyrics', 'Queue', 'Chapters'].map((label) => ({ value: label, label }));

	const duration = $derived(tracks[track].duration);

	function play(i: number) {
		if (i === track) playing = !playing;
		else {
			track = i;
			position = 0;
			playing = true;
		}
	}

	const seek = (seconds: number) => (position = Math.min(duration, Math.max(0, seconds)));

	$effect(() => {
		if (!playing) return;
		const timer = setInterval(() => {
			position += 0.25;
			if (position >= duration) {
				track = (track + 1) % tracks.length;
				position = 0;
			}
		}, 250);
		return () => clearInterval(timer);
	});
</script>

<div class="grid w-full grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-2">
	<div class="flex min-w-0 flex-col items-center gap-3">
		<Cover title={tracks[track].title} shape="square" class="max-w-72" />
		<div class="w-full min-w-0 text-center">
			<p class="truncate text-lg font-semibold text-ink">{tracks[track].title}</p>
			<p class="truncate text-sm text-ink-muted">{tracks[track].sub}</p>
		</div>
		<SeekBar layout="below" {position} {duration} {chapters} onseek={seek} class="w-full" />
		<div class="flex items-center justify-center gap-4">
			<SkipButton seconds={-10} onskip={(s) => seek(position + s)} />
			<IconButton
				round
				class="size-14 bg-accent text-on-accent not-disabled:hover:bg-accent-hover not-disabled:hover:text-on-accent not-disabled:active:bg-accent-active [&_svg]:size-7"
				label={playing ? 'Pause' : 'Play'}
				icon={playing ? PauseIcon : PlayIcon}
				onclick={() => (playing = !playing)}
			/>
			<SkipButton seconds={30} onskip={(s) => seek(position + s)} />
		</div>
		<VolumeControl class="w-56" />
	</div>
	<div class="flex min-w-0 flex-col gap-3">
		<SegmentedControl items={views} bind:value={view} label="Show" class="self-center" />
		<div class="h-112 min-w-0">
			{#if view === 'Lyrics'}
				<SyncedLyrics {lines} {position} onseek={seek} />
			{:else if view === 'Queue'}
				<ul aria-label="Queue" class="h-full overflow-y-auto">
					{#each tracks as entry, i (entry.title)}
						<li>
							<QueueRow {...entry} current={i === track} {playing} onplay={() => play(i)} />
						</li>
					{/each}
				</ul>
			{:else}
				<ChapterList
					{chapters}
					{position}
					{duration}
					{playing}
					onpick={(chapter) => seek(chapter.start)}
					class="max-h-full"
				/>
			{/if}
		</div>
	</div>
</div>
