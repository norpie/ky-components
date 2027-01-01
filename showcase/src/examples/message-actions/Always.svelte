<script lang="ts">
	import { IconButton } from 'ky-components';
	import { Message, MessageActions } from 'ky-components/chat';
	import ArrowsClockwiseIcon from 'phosphor-svelte/lib/ArrowsClockwiseIcon';

	let tries = $state(0);
</script>

<div class="w-full max-w-chat">
	<Message name="Bakery">
		{#snippet notice()}
			No reply was written.{tries ? ` Asked again ${tries === 1 ? 'once' : `${tries} times`}.` : ''}
		{/snippet}
		{#snippet actions()}
			<MessageActions always>
				<IconButton
					size="sm"
					icon={ArrowsClockwiseIcon}
					label="Try again"
					onclick={() => (tries += 1)}
				/>
			</MessageActions>
		{/snippet}
	</Message>
</div>
