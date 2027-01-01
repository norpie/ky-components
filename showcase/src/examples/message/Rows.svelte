<script lang="ts">
	import { IconButton, MenuItem } from 'ky-components';
	import { groupMessages, Message, MessageActions } from 'ky-components/chat';
	import CopyIcon from 'phosphor-svelte/lib/CopyIcon';

	const notes = [
		{ who: 'Priya', at: '07:40', text: 'Two dozen rye and a tray of cardamom buns for Friday.' },
		{ who: 'Priya', at: '07:41', text: 'The café wants them sliced.' },
		{ who: 'You', at: '08:15', text: 'Noted. The slicer is back from repair, so that is fine.' },
		{ who: 'Priya', at: '08:16', text: 'Lovely, thank you.' }
	];
</script>

<div class="w-full max-w-chat">
	{#each groupMessages(notes, (note) => note.who) as { item, first }, i (i)}
		<Message form="rows" name={item.who} own={item.who === 'You'} {first} {actions}>
			{#snippet avatar()}
				<span
					aria-hidden="true"
					class="flex items-center justify-center rounded-full bg-neutral-soft text-sm font-semibold text-ink"
				>
					{item.who[0]}
				</span>
			{/snippet}
			{#snippet facts()}{item.at}{/snippet}
			{item.text}
		</Message>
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
