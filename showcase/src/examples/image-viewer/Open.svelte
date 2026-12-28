<script lang="ts">
	import { Button } from 'ky-components';
	import { ImageViewer, type ViewerImage } from 'ky-components/media';
	import { picture } from './pictures';

	const images: ViewerImage[] = [
		{
			src: picture('noon'),
			alt: 'Green hills under a high sun',
			name: 'Meadow path',
			caption: 'The long way round, on a clear day.',
			width: 1600,
			height: 1000
		},
		{
			src: picture('dusk'),
			alt: 'Purple hills under an orange sky',
			name: 'Evening',
			width: 1600,
			height: 1000
		}
	];

	let open = $state(true);
</script>

<Button onclick={() => (open = true)}>Open viewer</Button>

<ImageViewer {images} bind:open trapFocus={false} />
