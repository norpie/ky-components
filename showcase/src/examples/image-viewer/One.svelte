<script lang="ts">
	import { Button } from 'ky-components';
	import { ImageViewer } from 'ky-components/media';
	import { picture } from './pictures';

	const images = [{ src: picture('dusk'), alt: 'Purple hills under an orange sky' }];

	let open = $state(false);
</script>

<Button onclick={() => (open = true)}>Show the picture</Button>

<ImageViewer {images} bind:open />
