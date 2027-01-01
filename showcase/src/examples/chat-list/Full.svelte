<script lang="ts">
	import { Menu, MenuItem, MenuSeparator, SearchField } from 'ky-components';
	import { ChatGroup, ChatList, ChatRow } from 'ky-components/chat';
	import DotsThreeIcon from 'phosphor-svelte/lib/DotsThreeIcon';

	let chats = $state([
		{ id: 1, title: 'Saturday bake', people: ['Ana', 'Theo'], pinned: true, unread: 0 },
		{ id: 2, title: 'Flour order', people: ['Mira'], pinned: true, unread: 3 },
		{ id: 3, title: 'Rye starter is slow again', people: ['Theo'], pinned: false, unread: 0 },
		{
			id: 4,
			title: 'Which oven to fix first, and who is there to let the engineer in',
			people: ['Ana', 'Mira', 'Theo', 'Jo'],
			pinned: false,
			unread: 0
		},
		{ id: 5, title: 'Market stall rota', people: ['Jo', 'Ana'], pinned: false, unread: 1 }
	]);
	let open = $state(1);
	let query = $state('');

	const found = $derived(
		chats.filter((chat) => chat.title.toLowerCase().includes(query.trim().toLowerCase()))
	);
	const groups = $derived(
		[
			{ label: 'Pinned', chats: found.filter((chat) => chat.pinned) },
			{ label: 'Others', chats: found.filter((chat) => !chat.pinned) }
		].filter((group) => group.chats.length > 0)
	);
</script>

<ChatList onnew={() => (query = '')} class="w-full max-w-xs">
	{#snippet search()}
		<SearchField bind:value={query} label="Search chats" placeholder="Search" />
	{/snippet}
	{#each groups as group (group.label)}
		<ChatGroup label={group.label}>
			{#each group.chats as chat (chat.id)}
				<ChatRow
					title={chat.title}
					href="#chat-{chat.id}"
					meta={[chat.people.join(', ')]}
					current={chat.id === open}
					onclick={(event) => {
						event.preventDefault();
						open = chat.id;
						chat.unread = 0;
					}}
				>
					{#snippet lead()}
						<span
							aria-hidden="true"
							class="flex size-8 items-center justify-center rounded-full bg-surface-strong text-xs font-semibold text-ink"
						>
							{chat.people[0].slice(0, 1)}
						</span>
					{/snippet}
					{#snippet badge()}
						{#if chat.unread}
							<span class="text-xs font-medium text-accent-ink tabular-nums">
								{chat.unread} new
							</span>
						{/if}
					{/snippet}
					{#snippet action()}
						<Menu variant="ghost" square label="Actions for {chat.title}" title={chat.title}>
							{#snippet trigger()}<DotsThreeIcon size={22} weight="bold" />{/snippet}
							<MenuItem onSelect={() => (chat.pinned = !chat.pinned)}>
								{chat.pinned ? 'Unpin' : 'Pin'}
							</MenuItem>
							<MenuSeparator />
							<MenuItem
								danger
								onSelect={() => (chats = chats.filter((other) => other.id !== chat.id))}
							>
								Delete
							</MenuItem>
						</Menu>
					{/snippet}
				</ChatRow>
			{/each}
		</ChatGroup>
	{:else}
		<p class="px-2.5 text-sm wrap-anywhere text-ink-muted">No chat matches “{query}”.</p>
	{/each}
</ChatList>
