<script lang="ts">
	import { UpNext } from 'ky-components/media';

	const snow = `data:image/svg+xml,${encodeURIComponent(
		'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice"><rect width="640" height="360" fill="#f4f7fa"/><circle cx="500" cy="90" r="34" fill="#fffbea"/><path d="M0 250Q160 180 320 245T640 230V360H0Z" fill="#fff"/><path d="M0 320Q220 270 420 320T640 300V360H0Z" fill="#e8eef4"/></svg>'
	)}`;
</script>

<div class="relative w-full overflow-hidden rounded-panel">
	<img src={snow} alt="" class="h-64 w-full object-cover" />
	<UpNext
		tone="overlay"
		title="Low Tide at Noon"
		sub="Ola Brenn"
		shape="square"
		label="Next track"
		seconds={6}
		total={10}
		onplay={() => {}}
		oncancel={() => {}}
		class="absolute right-3 bottom-3 w-80 max-w-[calc(100%-var(--spacing)*6)]"
	/>
</div>
