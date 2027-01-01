<script lang="ts">
	import { Message, MessageAttempts } from 'ky-components/chat';

	const answers = [
		'Sing the slow one first, while everyone is still finding their breath.',
		'Open with the round: it is short, and the audience can join the second time.',
		'Begin with the folk song. The altos know it by heart.'
	];

	let index = $state(0);
</script>

<div class="w-full max-w-chat">
	<Message own name="You">What should the choir open with?</Message>
	<Message name="Marta">
		{answers[index]}
		{#snippet attempts()}
			<MessageAttempts {index} count={answers.length} onchange={(next) => (index = next)} />
		{/snippet}
	</Message>
</div>
