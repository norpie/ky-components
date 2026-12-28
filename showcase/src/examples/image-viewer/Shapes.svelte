<script lang="ts">
	import { Button } from 'ky-components';
	import { ImageViewer, type ViewerImage } from 'ky-components/media';
	import { picture, type SceneName } from './pictures';

	const shape = (name: string, scene: SceneName, width: number, height: number): ViewerImage => ({
		src: picture(scene, width, height),
		alt: `${name}: a landscape of ${width} by ${height} pixels`,
		name,
		caption: `${width} × ${height}`,
		width,
		height
	});

	const images = [
		shape('Very tall', 'night', 500, 3000),
		shape('Very wide', 'dusk', 3600, 600),
		shape('Tiny', 'noon', 48, 32),
		shape('Nearly white', 'snow', 1200, 900)
	];

	let open = $state(false);
	let index = $state(0);
</script>

<div class="flex flex-wrap gap-3">
	{#each images as image, i (image.name)}
		<Button
			onclick={() => {
				index = i;
				open = true;
			}}
		>
			{image.name}
		</Button>
	{/each}
</div>

<ImageViewer {images} bind:index bind:open />
