<script lang="ts">
	import { Message, MessageImages } from 'ky-components/chat';
	import { picture } from '../image-viewer/pictures';

	const photos = [
		{ src: picture('noon'), alt: 'The beds after weeding', width: 1600, height: 1000 }
	];
</script>

<div class="w-full max-w-chat">
	<Message own name="You" showName>
		{#snippet facts()}<time datetime="2027-03-06T09:12">09:12</time>{/snippet}
		{#snippet media()}<MessageImages images={photos} end />{/snippet}
		Is it too early to sow the broad beans?
	</Message>
	<Message name="Rosa">
		<p>Not at all. The soil in the raised beds is workable, and they shrug off a light frost.</p>
		<p class="mt-3">Put them in a hand's width apart and cover the row if the nights turn hard.</p>
	</Message>
	<Message own name="You">Saturday it is.</Message>
</div>
