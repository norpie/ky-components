<script lang="ts">
	import { LoadState, SegmentedControl, type LoadPhase } from 'ky-components';
	import { ChatGroup, ChatList, ChatRow } from 'ky-components/chat';

	const items = [
		{ value: 'loading', label: 'Loading' },
		{ value: 'empty', label: 'Empty' },
		{ value: 'failed', label: 'Failed' },
		{ value: 'ready', label: 'Ready' }
	];
	let choice = $state('loading');

	const phase = $derived((choice === 'empty' ? 'ready' : choice) as LoadPhase);
</script>

<SegmentedControl {items} bind:value={choice} label="State" />
<ChatList newHref="#new" newCurrent class="mt-3 w-full max-w-xs">
	<LoadState state={phase} onretry={() => (choice = 'ready')}>
		{#if choice === 'empty'}
			<p class="px-2.5 text-sm text-ink-muted">No chats yet.</p>
		{:else}
			<ChatGroup label="This week">
				<ChatRow
					title="Tenor parts for the second half, the ones with the corrected bar numbers"
					href="#parts"
					meta={['Tuesday', '6 messages']}
				/>
				<ChatRow title="Tea rota" href="#tea" meta={['Monday', '2 messages']} />
			</ChatGroup>
		{/if}
	</LoadState>
</ChatList>
