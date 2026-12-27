<script lang="ts">
	import { SegmentedControl } from 'ky-components';
	import { SeekBar, type Chapter } from 'ky-components/media';

	const duration = 27_480;
	const chapter: Chapter = { start: 0, title: 'The road to the lighthouse' };
	const speeds = ['1', '1.25', '1.5', '2'].map((value) => ({ value, label: `${value}×` }));

	let position = $state(19_830);
	let speed = $state('1.5');
	let remaining = $state(true);
	const rate = $derived(Number(speed));

	function left(seconds: number) {
		const minutes = Math.ceil((duration - seconds) / rate / 60);
		return minutes < 60
			? `${minutes} min left`
			: `${Math.floor(minutes / 60)} h ${minutes % 60} min left`;
	}
</script>

<div class="flex w-full max-w-md flex-col gap-3 pt-14">
	<SeekBar
		layout="below"
		{position}
		{duration}
		{rate}
		chapters={[chapter]}
		bind:remaining
		buffered={[
			[0, 2400],
			[position - 60, position + 2700],
			[25_200, 26_400]
		]}
		label="Seek in the book"
		onseek={(seconds) => (position = seconds)}
	>
		{#snippet middle(seconds)}
			{left(seconds)}
		{/snippet}
	</SeekBar>
	<SegmentedControl items={speeds} bind:value={speed} label="Speed" class="self-center" />
</div>
