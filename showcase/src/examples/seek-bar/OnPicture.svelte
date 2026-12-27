<script lang="ts">
	import { SeekBar, type Chapter } from 'ky-components/media';

	const snow = `data:image/svg+xml,${encodeURIComponent(
		'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice"><rect width="640" height="360" fill="#f4f7fa"/><circle cx="500" cy="90" r="34" fill="#fffbea"/><path d="M0 250Q160 180 320 245T640 230V360H0Z" fill="#fff"/><path d="M0 320Q220 270 420 320T640 300V360H0Z" fill="#e8eef4"/></svg>'
	)}`;
	const chapters: Chapter[] = [
		{ start: 0, title: 'First snow' },
		{ start: 140, title: 'The long climb' },
		{ start: 420, title: 'The hut' }
	];

	let position = $state(230);
</script>

<div class="relative w-full overflow-hidden rounded-panel">
	<img src={snow} alt="" class="h-72 w-full object-cover" />
	<div class="absolute inset-x-3 bottom-3 flex flex-col gap-3">
		<SeekBar
			tone="overlay"
			{position}
			duration={600}
			{chapters}
			buffered={position + 130}
			onseek={(seconds) => (position = seconds)}
		/>
		<SeekBar
			tone="overlay"
			layout="below"
			label="Seek, with the clocks below"
			{position}
			duration={600}
			{chapters}
			onseek={(seconds) => (position = seconds)}
		/>
	</div>
</div>
