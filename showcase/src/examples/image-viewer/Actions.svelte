<script lang="ts">
	import { Button, IconButton, Menu, MenuItem, Toaster, toast } from 'ky-components';
	import { ImageViewer } from 'ky-components/media';
	import DotsThreeIcon from 'phosphor-svelte/lib/DotsThreeIcon';
	import DownloadSimpleIcon from 'phosphor-svelte/lib/DownloadSimpleIcon';
	import { picture } from './pictures';

	const images = [
		{ src: picture('sand'), alt: 'Brown dunes under a cream sky', name: 'Dunes' },
		{ src: picture('night'), alt: 'Blue hills under a pale moon', name: 'Full moon' }
	];

	let open = $state(false);
</script>

<Button onclick={() => (open = true)}>Open with actions</Button>
<!-- An app has one of these already. -->
<Toaster />

<ImageViewer {images} bind:open>
	{#snippet actions(image)}
		<IconButton
			variant="overlay"
			round
			size="md"
			label="Save"
			icon={DownloadSimpleIcon}
			onclick={() => toast.success(`Saved "${image.name}"`)}
		/>
		<Menu
			label="More"
			variant="ghost"
			square
			class="rounded-full border border-on-overlay/40 bg-overlay-strong text-on-overlay hover:bg-overlay-strong focus-visible:outline-on-overlay data-[state=open]:bg-overlay-strong"
		>
			{#snippet trigger()}
				<DotsThreeIcon class="size-4.5" weight="light" aria-hidden="true" />
			{/snippet}
			<MenuItem onSelect={() => toast.success(`Set "${image.name}" as the background`)}>
				Set as background
			</MenuItem>
			<MenuItem onSelect={() => toast.success(`Copied a link to "${image.name}"`)}>
				Copy link
			</MenuItem>
		</Menu>
	{/snippet}
</ImageViewer>
