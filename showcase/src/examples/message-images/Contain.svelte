<script lang="ts">
	import { MessageImages, type MessageImage } from 'ky-components/chat';
	import { picture, type SceneName } from '../image-viewer/pictures';

	const photo = (scene: SceneName, alt: string, width: number, height: number): MessageImage => ({
		src: picture(scene, width, height),
		alt,
		width,
		height
	});

	const mixed = [
		photo('noon', 'Beds in the morning', 1600, 1000),
		photo('dusk', 'The shed at dusk', 900, 1400),
		photo('sand', 'The whole wall of pears', 2400, 600),
		photo('night', 'A very tall view of the night sky', 400, 2400)
	];

	let opened = $state('');
</script>

<div class="flex w-full max-w-chat flex-col gap-4">
	<MessageImages images={mixed} fit="contain" onopen={(i) => (opened = mixed[i].alt)} />
	<MessageImages images={mixed.slice(1, 3)} fit="contain" end />
	<p class="text-sm text-ink-muted" role="status">{opened && `Opened: ${opened}`}</p>
</div>
