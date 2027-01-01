<script lang="ts">
	import { Alert, Button, IconButton } from 'ky-components';
	import { Message, MessageActions } from 'ky-components/chat';
	import CopyIcon from 'phosphor-svelte/lib/CopyIcon';

	const reply =
		'The order for Friday is two dozen rye loaves, one tray of cardamom buns and six seeded rolls. The rye proves overnight, so the dough goes in on Thursday evening.'.split(
			' '
		);

	let shown = $state(reply.length);
	const streaming = $derived(shown < reply.length);

	$effect(() => {
		if (!streaming) return;
		const timer = setTimeout(() => (shown += 1), 120);
		return () => clearTimeout(timer);
	});
</script>

<div class="flex w-full max-w-chat flex-col">
	<Button class="self-start" disabled={streaming} onclick={() => (shown = 0)}>Play again</Button>
	<Message name="Bakery" {streaming}>
		<p>{reply.slice(0, shown).join(' ')}</p>
	</Message>
	<Message own name="You" dimmed>A note to myself: ask about the flour delivery.</Message>
	<Message name="Bakery">
		Press this message on a touch screen to show its button.
		{#snippet actions()}
			<MessageActions><IconButton size="sm" icon={CopyIcon} label="Copy" /></MessageActions>
		{/snippet}
	</Message>
	<Message name="Bakery">
		{#snippet notice()}No reply was written.{/snippet}
	</Message>
	<Message name="Bakery">
		The order is
		{#snippet notice()}
			<Alert tone="error" message="The reply stopped: the connection was lost." class="w-full" />
		{/snippet}
	</Message>
</div>
