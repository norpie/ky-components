<script lang="ts">
	import { VolumeControl } from 'ky-components/media';

	const snow = `data:image/svg+xml,${encodeURIComponent(
		'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 240" preserveAspectRatio="xMidYMid slice"><rect width="640" height="240" fill="#f4f7fa"/><circle cx="500" cy="70" r="34" fill="#fffbea"/><path d="M0 180Q160 120 320 175T640 160V240H0Z" fill="#fff"/><path d="M0 215Q220 180 420 215T640 205V240H0Z" fill="#e8eef4"/></svg>'
	)}`;

	let value = $state(0.4);
</script>

<div class="relative w-full overflow-hidden rounded-panel">
	<img src={snow} alt="" class="h-40 w-full object-cover" />
	<div class="absolute inset-0 flex items-center justify-center">
		<VolumeControl tone="overlay" bind:value class="w-56" />
	</div>
</div>
