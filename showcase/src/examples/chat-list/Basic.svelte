<script lang="ts">
	import { IconButton } from 'ky-components';
	import { ChatGroup, ChatList, ChatRow } from 'ky-components/chat';
	import TrashIcon from 'phosphor-svelte/lib/TrashIcon';

	let chats = $state([
		{ id: 1, title: 'Which songs for the spring concert?', date: '12 March' },
		{ id: 2, title: 'Lifts to the rehearsal on Saturday', date: '9 March' },
		{
			id: 3,
			title: 'The hall is booked twice on the first Monday of May, who can ring the caretaker?',
			date: '2 March'
		},
		{ id: 4, title: 'New folders', date: '24 February' }
	]);
	let open = $state<number | undefined>(1);
	let made = 4;

	function start() {
		made += 1;
		chats.unshift({ id: made, title: 'Untitled', date: 'Today' });
		open = made;
	}
</script>

<ChatList onnew={start} class="w-full max-w-xs">
	<ChatGroup>
		{#each chats as chat (chat.id)}
			<ChatRow
				title={chat.title}
				href="#chat-{chat.id}"
				meta={[chat.date]}
				current={chat.id === open}
				onclick={(event) => {
					event.preventDefault();
					open = chat.id;
				}}
			>
				{#snippet action()}
					<IconButton
						icon={TrashIcon}
						size="md"
						label="Delete {chat.title}"
						onclick={() => (chats = chats.filter((other) => other.id !== chat.id))}
					/>
				{/snippet}
			</ChatRow>
		{/each}
	</ChatGroup>
</ChatList>
