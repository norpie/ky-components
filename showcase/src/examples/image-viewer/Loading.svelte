<script lang="ts">
	import { Button } from 'ky-components';
	import { ImageViewer, type ViewerImage } from 'ky-components/media';
	import { picture } from './pictures';

	// Stands for a picture that has to be fetched first.
	const full = picture('noon');
	const preview = picture('noon', 160, 100);

	let images = $state.raw<ViewerImage[]>([]);
	let open = $state(false);

	function showSlow() {
		const slow = { alt: 'Green hills under a high sun', name: 'Meadow path', preview };
		images = [{ ...slow, src: '' }];
		open = true;
		setTimeout(() => (images = [{ ...slow, src: full }]), 2000);
	}

	function showBroken() {
		images = [
			{
				src: 'data:image/png;base64,broken',
				alt: 'A picture that is not there',
				name: 'Missing',
				preview: picture('dusk', 160, 100)
			}
		];
		open = true;
	}
</script>

<div class="flex flex-wrap gap-3">
	<Button onclick={showSlow}>A slow picture</Button>
	<Button onclick={showBroken}>A picture that fails</Button>
</div>

<ImageViewer {images} bind:open />
