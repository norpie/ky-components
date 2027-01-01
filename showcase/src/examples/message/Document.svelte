<script lang="ts">
	import { IconButton } from 'ky-components';
	import { Message, MessageActions, MessageAttempts } from 'ky-components/chat';
	import CopyIcon from 'phosphor-svelte/lib/CopyIcon';

	const closings = [
		'And someone should bring a flask of coffee.',
		'And someone should bring a second table, for the late packets.'
	];
	let index = $state(0);
</script>

<div class="w-full max-w-chat">
	<Message form="document" own name="You">
		How should the seed swap be run this year, now that the shed is too small for it?
	</Message>
	<Message form="document" name="Rosa" textClass="font-serif" {actions}>
		<p>Hold it in the orchard and set one table for each kind of seed, not one for each grower.</p>
		<p class="mt-4">
			People then walk along the beans, then the lettuces, and meet whoever else is looking at them.
			Bring envelopes and pencils, since half the packets go home unlabelled.
		</p>
		{#snippet footer()}Saturday 09:30{/snippet}
	</Message>
	<Message form="document" name="Rosa" first={false} {actions}>
		{closings[index]}
		{#snippet attempts()}
			<MessageAttempts {index} count={closings.length} onchange={(next) => (index = next)} />
		{/snippet}
	</Message>
</div>

{#snippet actions()}
	<MessageActions><IconButton size="sm" icon={CopyIcon} label="Copy" /></MessageActions>
{/snippet}
