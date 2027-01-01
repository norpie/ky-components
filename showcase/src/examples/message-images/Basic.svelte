<script lang="ts">
	import { MessageImages, type MessageImage } from 'ky-components/chat';
	import { picture, type SceneName } from '../image-viewer/pictures';

	const photo = (scene: SceneName, alt: string, width = 1600, height = 1000): MessageImage => ({
		src: picture(scene, width, height),
		alt,
		width,
		height
	});

	const one = [photo('noon', 'The path to the orchard')];
	const four = [
		photo('noon', 'Beds in the morning'),
		photo('dusk', 'The shed at dusk'),
		photo('night', 'Frost under the moon'),
		photo('sand', 'The sand box for carrots')
	];
	const tall = [photo('night', 'A very tall view of the night sky', 500, 3000)];
	const broken = [
		{
			src: 'data:image/png;base64,broken',
			alt: 'A photo of the greenhouse',
			width: 800,
			height: 600
		}
	];

	let opened = $state('');
	const open = (alt: string) => (opened = `Opened: ${alt}`);
</script>

<div class="flex w-full max-w-chat flex-col gap-4">
	<MessageImages images={one} onopen={(i) => open(one[i].alt)} />
	<MessageImages images={four} onopen={(i) => open(four[i].alt)} />
	<MessageImages images={tall} end />
	<MessageImages images={broken} />
	<p class="text-sm text-ink-muted" role="status">{opened}</p>
</div>
