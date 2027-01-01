<script lang="ts">
	import { ChatGroup, ChatList, ChatRow } from 'ky-components/chat';

	const subjects = [
		'When do the sweet peas go out?',
		'Sharing a load of compost between everyone along the lower path',
		'Slugs in the cold frame',
		'Who has the long ladder?'
	];
	const chats = Array.from({ length: 18 }, (_, index) => ({
		id: index + 1,
		title: subjects[index % subjects.length],
		date: `${28 - index} April`
	}));

	let open = $state<number>();
	const chat = $derived(chats.find((item) => item.id === open));
</script>

<div class="flex h-dvh stacked:flex-col beside:flex-row">
	<ChatList
		fold
		count={chats.length}
		newHref="#new"
		newCurrent={open === undefined}
		onnew={() => (open = undefined)}
		class="p-3 stacked:shrink-0 stacked:pb-0 beside:w-72 beside:shrink-0 beside:border-r beside:border-line"
	>
		<ChatGroup>
			{#each chats as item (item.id)}
				<ChatRow
					title={item.title}
					titleClass="line-clamp-2"
					href="#chat-{item.id}"
					meta={[item.date]}
					current={item.id === open}
					onclick={(event) => {
						event.preventDefault();
						open = item.id;
					}}
				/>
			{/each}
		</ChatGroup>
	</ChatList>
	<div class="min-h-0 min-w-0 flex-1 overflow-y-auto p-4">
		<h1 class="text-lg font-semibold wrap-anywhere">{chat?.title ?? 'A new chat'}</h1>
		<p class="mt-1 max-w-prose text-sm text-ink-muted">
			{chat ? `Started on ${chat.date}.` : 'Ask the garden club something.'}
		</p>
	</div>
</div>
