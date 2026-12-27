<script lang="ts">
	import { Button } from 'ky-components';
	import { ChapterList, type Chapter } from 'ky-components/media';

	const names = ['The mill', 'Spring water', 'A borrowed cart', 'Market day', 'The long field'];
	const chapters: Chapter[] = Array.from({ length: 30 }, (_, i) => ({
		start: i * 310,
		title:
			i === 7
				? 'In which the miller counts every sack twice and still comes up short'
				: names[i % 5]
	}));
	const duration = 30 * 310;

	let position = $state(3 * 310 + 20);
	let playing = $state(false);

	$effect(() => {
		if (!playing) return;
		const timer = setInterval(() => (position = Math.min(duration, position + 10)), 250);
		return () => clearInterval(timer);
	});
</script>

<div class="flex w-full max-w-sm flex-col gap-3">
	<ChapterList
		{chapters}
		{position}
		{duration}
		{playing}
		onpick={(chapter) => (position = chapter.start)}
		class="h-72 rounded-panel border border-line"
	/>
	<Button size="sm" class="self-start" onclick={() => (playing = !playing)}>
		{playing ? 'Pause' : 'Play fast'}
	</Button>
</div>
