<script lang="ts">
	import { Message, MessageImages, type MessageImage } from 'ky-components/chat';
	import { picture, type SceneName } from '../image-viewer/pictures';

	const photo = (scene: SceneName, alt: string): MessageImage => ({
		src: picture(scene, 1600, 1000),
		alt,
		width: 1600,
		height: 1000
	});

	const beds = [
		photo('noon', 'The beds at noon'),
		photo('dusk', 'The beds at dusk'),
		photo('sand', 'The sand box')
	];
	const shed = [photo('night', 'The shed at night')];
</script>

<div class="w-full max-w-chat">
	<Message form="bubbles" name="Marta">
		{#snippet media()}<MessageImages images={beds} />{/snippet}
		All dug over.
	</Message>
	<Message form="bubbles" name="You" own>
		{#snippet media()}<MessageImages images={shed} end />{/snippet}
	</Message>
	<Message form="bubbles" name="You" own first={false}>
		{#snippet media()}<MessageImages images={beds.slice(0, 2)} end />{/snippet}
		The lamp works again.
	</Message>
</div>
