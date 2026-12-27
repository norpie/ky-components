<script lang="ts">
	import { PlayerPill } from 'ky-components/media';

	// A nearly white picture, drawn here.
	const snow = `data:image/svg+xml,${encodeURIComponent(
		'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8"><rect width="8" height="8" fill="#fbfbf8"/><circle cx="5" cy="3" r="1.5" fill="#e9e6dc"/></svg>'
	)}`;

	const tints = [
		{ tint: '#ffffff', title: 'First Snow', sub: 'Tinted white', src: snow },
		{ tint: '#000000', title: 'Night Ferry', sub: 'Tinted black' },
		{ tint: '#e0a030', title: 'Marmalade Morning', sub: 'Tinted amber' },
		{ tint: 'rgb(20 120 200)', title: 'Low Tide', sub: 'Tinted blue' },
		{ tint: undefined, title: 'Plain Weather', sub: 'No tint' }
	];
</script>

<div class="flex w-full max-w-80 flex-col gap-3">
	{#each tints as { tint, title, sub, src } (title)}
		<PlayerPill
			{title}
			{sub}
			{tint}
			{src}
			progress={0.4}
			onplaypause={() => {}}
			onnext={() => {}}
			label="Player: {title}"
		/>
	{/each}
</div>
