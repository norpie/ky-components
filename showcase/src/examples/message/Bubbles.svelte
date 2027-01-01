<script lang="ts">
	import { IconButton, MenuItem } from 'ky-components';
	import { groupMessages, Message, MessageActions } from 'ky-components/chat';
	import CopyIcon from 'phosphor-svelte/lib/CopyIcon';

	const lines = [
		{ who: 'Marta', text: 'The choir hall is free on Thursday after all.', at: '18:02' },
		{ who: 'Marta', text: 'Shall we move the rehearsal back?', at: '18:02' },
		{ who: 'You', text: 'Yes please, the church was freezing.', at: '18:05' },
		{ who: 'You', text: 'I will tell the altos.', at: '18:05' },
		{ who: 'Jonas', text: 'Tenors are told. Seven o’clock?', at: '18:11' }
	];
</script>

<div class="w-full max-w-chat">
	{#each groupMessages(lines, (line) => line.who) as { item, first, last }, i (i)}
		<Message
			form="bubbles"
			name={item.who}
			own={item.who === 'You'}
			{first}
			footer={last ? time : undefined}
			{actions}
		>
			{#snippet avatar()}
				<span
					aria-hidden="true"
					class="flex items-center justify-center rounded-full bg-neutral-soft text-sm font-semibold text-ink"
				>
					{item.who[0]}
				</span>
			{/snippet}
			{item.text}
		</Message>
		{#snippet time()}{item.at}{/snippet}
	{/each}
</div>

{#snippet actions()}
	<MessageActions>
		<IconButton size="sm" icon={CopyIcon} label="Copy" />
		{#snippet more()}
			<MenuItem>Reply</MenuItem>
			<MenuItem>Delete</MenuItem>
		{/snippet}
	</MessageActions>
{/snippet}
