<script lang="ts">
	import { ImageViewer, type ViewerImage } from 'ky-components/media';
	import { picture, type SceneName } from './pictures';

	const photo = (scene: SceneName, name: string, alt: string, caption: string): ViewerImage => ({
		src: picture(scene),
		preview: picture(scene, 160, 100),
		alt,
		name,
		caption,
		width: 1600,
		height: 1000
	});

	const images = [
		photo('noon', 'Meadow path', 'Green hills under a high sun', 'The long way round.'),
		photo('dusk', 'Evening', 'Purple hills under an orange sky', 'Ten minutes before dark.'),
		photo('night', 'Full moon', 'Blue hills under a pale moon', 'No lamp needed.'),
		photo('sand', 'Dunes', 'Brown dunes under a cream sky', 'Warm underfoot.'),
		photo('snow', 'First snow', 'White hills under a white sky', 'Before anyone walked on it.')
	];

	let open = $state(false);
	let index = $state(0);
</script>

<div class="flex flex-wrap gap-3">
	{#each images as image, i (image.name)}
		<button
			type="button"
			aria-label="Open {image.name}"
			class="min-h-touch overflow-hidden rounded-control border border-line"
			onclick={() => {
				index = i;
				open = true;
			}}
		>
			<img src={image.preview} alt="" class="h-16 w-26 object-cover" />
		</button>
	{/each}
</div>

<ImageViewer {images} bind:index bind:open />
