<script lang="ts">
	import { IconButton } from 'ky-components';
	import {
		ChapterList,
		SeekBar,
		SkipButton,
		UpNext,
		VolumeControl,
		type Chapter
	} from 'ky-components/media';
	import ListIcon from 'phosphor-svelte/lib/ListIcon';
	import PauseIcon from 'phosphor-svelte/lib/PauseIcon';
	import PlayIcon from 'phosphor-svelte/lib/PlayIcon';

	// A winter afternoon, mostly white.
	const picture = `data:image/svg+xml,${encodeURIComponent(
		'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" preserveAspectRatio="xMidYMid slice"><rect width="960" height="540" fill="#eef3f8"/><circle cx="720" cy="150" r="56" fill="#fff6d5"/><path d="M0 340L180 190L330 330L470 240L660 380L820 280L960 350V540H0Z" fill="#c3d1dd"/><path d="M0 410Q240 330 480 400T960 380V540H0Z" fill="#fff"/><path d="M250 430l26-78 26 78zM305 445l18-55 18 55z" fill="#2f4a44"/></svg>'
	)}`;
	const duration = 1520;
	const chapters: Chapter[] = [
		{ start: 0, title: 'The pass is closed' },
		{ start: 310, title: 'Two on one sled' },
		{ start: 760, title: 'A light in the hut' },
		{ start: 1180, title: 'Morning' },
		{ start: 1440, title: 'Credits' }
	];

	let position = $state(318);
	let playing = $state(false);
	let listed = $state(false);
	let volume = $state(0.8);
	let muted = $state(false);
	let count = $state<number>();
	let stayed = $state(false);

	const credits = $derived(position >= 1440);

	const seek = (seconds: number) => {
		position = Math.min(duration, Math.max(0, seconds));
		if (position < 1440) stayed = false;
	};

	$effect(() => {
		if (!playing) return;
		const timer = setInterval(() => {
			position = Math.min(duration, position + 0.25);
			if (position === duration) playing = false;
		}, 250);
		return () => clearInterval(timer);
	});

	$effect(() => {
		count = credits && !stayed ? 10 : undefined;
		if (count === undefined) return;
		const timer = setInterval(() => (count = Math.max(0, count! - 1)), 1000);
		return () => clearInterval(timer);
	});

	function next() {
		stayed = false;
		position = 0;
		playing = true;
	}
</script>

<div
	class="relative flex min-h-96 w-full flex-col justify-end overflow-hidden rounded-panel md:aspect-video"
>
	<img src={picture} alt="" class="absolute inset-0 size-full object-cover" />
	{#if listed}
		<ChapterList
			tone="overlay"
			{chapters}
			{position}
			{duration}
			{playing}
			onpick={(chapter) => seek(chapter.start)}
			class="absolute top-3 right-3 max-h-[calc(100%-var(--spacing)*34)] w-72 max-w-[calc(100%-var(--spacing)*6)]"
		/>
	{/if}
	{#if count !== undefined && !listed}
		<UpNext
			tone="overlay"
			title="The Ferry Does Not Wait"
			sub="The Tin Lighthouse · Episode 4"
			seconds={count}
			total={10}
			onplay={next}
			oncancel={() => (stayed = true)}
			class="relative mx-3 mb-2 w-88 max-w-[calc(100%-var(--spacing)*6)] self-end"
		/>
	{/if}
	<div class="relative flex flex-col gap-2 p-3">
		<SeekBar
			tone="overlay"
			{position}
			{duration}
			{chapters}
			buffered={Math.min(duration, position + 180)}
			onseek={seek}
		/>
		<div class="flex items-center gap-2">
			<IconButton
				variant="overlay"
				round
				class="size-12 [&_svg]:size-6"
				label={playing ? 'Pause' : 'Play'}
				icon={playing ? PauseIcon : PlayIcon}
				onclick={() => (playing = !playing)}
			/>
			<SkipButton tone="overlay" seconds={-10} onskip={(s) => seek(position + s)} />
			<SkipButton tone="overlay" seconds={30} onskip={(s) => seek(position + s)} />
			<!-- A phone has keys for its volume. -->
			<VolumeControl tone="overlay" bind:value={volume} bind:muted class="w-44 max-sm:hidden" />
			<IconButton
				variant="overlay"
				round
				class="ml-auto [&_svg]:size-6"
				label="Chapters"
				icon={ListIcon}
				aria-expanded={listed}
				onclick={() => (listed = !listed)}
			/>
		</div>
	</div>
</div>
