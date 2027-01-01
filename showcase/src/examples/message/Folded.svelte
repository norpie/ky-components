<script lang="ts">
	import { TextAction } from 'ky-components';
	import { Message } from 'ky-components/chat';

	let opened = $state('');
</script>

<div class="w-full max-w-chat">
	<Message name="Treasurer" summary="Spring accounts: 214.50 in the tin, nothing owed.">
		{#snippet facts()}Monday{/snippet}
		<p>Spring accounts: 214.50 in the tin, nothing owed.</p>
		<p class="mt-3">Seed orders came to 38.00 and the new hose to 22.75.</p>
	</Message>
	<Message name="Allotment committee" summary="Minutes of the meeting about the water butts">
		{#snippet nameTag()}
			<TextAction onclick={() => (opened = 'Opened the committee’s page.')}>
				Allotment committee
			</TextAction>
		{/snippet}
		Four butts along the north fence, filled from the shed roof. Work party on the first Sunday.
	</Message>
	<p class="mt-2 text-sm text-ink-muted" role="status">{opened}</p>
</div>
