<script lang="ts">
	import { SyncedLyrics, type LyricLine } from 'ky-components/media';

	const snow = `data:image/svg+xml,${encodeURIComponent(
		'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice"><rect width="640" height="360" fill="#f4f7fa"/><circle cx="500" cy="90" r="34" fill="#fffbea"/><path d="M0 250Q160 180 320 245T640 230V360H0Z" fill="#fff"/><path d="M0 320Q220 270 420 320T640 300V360H0Z" fill="#e8eef4"/></svg>'
	)}`;
	const lines: LyricLine[] = [
		'The kettle hums before the light',
		'I count the boats along the quay',
		'Your coat still hanging by the door',
		'The tide keeps time for you and me',
		'We left the lantern burning low'
	].map((text, i) => ({ text, start: i * 5 }));

	let position = $state(11);
</script>

<div class="relative w-full overflow-hidden rounded-panel">
	<img src={snow} alt="" class="h-72 w-full object-cover" />
	<SyncedLyrics
		tone="overlay"
		{lines}
		{position}
		onseek={(start) => (position = start)}
		class="absolute inset-3 h-auto text-2xl"
	/>
</div>
