<script lang="ts">
	import { QueueRow } from 'ky-components/media';

	const snow = `data:image/svg+xml,${encodeURIComponent(
		'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice"><rect width="640" height="360" fill="#f4f7fa"/><circle cx="500" cy="90" r="34" fill="#fffbea"/><path d="M0 250Q160 180 320 245T640 230V360H0Z" fill="#fff"/><path d="M0 320Q220 270 420 320T640 300V360H0Z" fill="#e8eef4"/></svg>'
	)}`;
	const titles = ['Low Tide at Noon', 'Lantern on the Marsh', 'Sixteen Gulls'];

	let current = $state(0);
</script>

<div class="relative w-full overflow-hidden rounded-panel">
	<img src={snow} alt="" class="absolute inset-0 size-full object-cover" />
	<ul class="relative flex flex-col gap-1 p-3" aria-label="Queue on a picture">
		{#each titles as title, i (i)}
			<li>
				<QueueRow
					tone="overlay"
					{title}
					sub="Ola Brenn"
					duration={150 + i * 37}
					current={i === current}
					playing
					onplay={() => (current = i)}
				/>
			</li>
		{/each}
	</ul>
</div>
