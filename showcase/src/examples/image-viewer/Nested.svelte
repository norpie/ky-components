<script lang="ts">
	import { Button, Modal, Sheet } from 'ky-components';
	import { ImageViewer } from 'ky-components/media';
	import { picture } from './pictures';

	const images = [
		{ src: picture('night'), alt: 'Blue hills under a pale moon', name: 'Full moon' },
		{ src: picture('sand'), alt: 'Brown dunes under a cream sky', name: 'Dunes' }
	];

	let modal = $state(false);
	let sheet = $state(false);
	let inModal = $state(false);
	let inSheet = $state(false);
</script>

<div class="flex flex-wrap gap-3">
	<Button onclick={() => (modal = true)}>A modal with a picture</Button>
	<Button onclick={() => (sheet = true)}>A sheet with a picture</Button>
</div>

<!-- It may stand anywhere in the page, or inside what opens it. -->
<ImageViewer {images} bind:open={inModal} />
<Modal bind:open={modal} title="Trip notes">
	<Button onclick={() => (inModal = true)}>See the pictures</Button>
</Modal>

<Sheet bind:open={sheet} title="Trip notes">
	<Button onclick={() => (inSheet = true)}>See the pictures</Button>
	<ImageViewer {images} bind:open={inSheet} />
</Sheet>
