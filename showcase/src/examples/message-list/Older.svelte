<script lang="ts">
	import { ChatNote, Message, MessageList } from 'ky-components/chat';

	const lines = [
		'The loaves for Saturday are up by six.',
		'Twelve rye, then. I will start the sourdough on Thursday evening so it has a long, cold night.',
		'The café wants its rolls an hour earlier.',
		'Fine by me.',
		'Flour arrives on Wednesday. Somebody has to be in to take it, since the mill will not leave it on the step.'
	];
	const all = Array.from({ length: 130 }, (_, i) => ({
		id: `order-${i + 1}`,
		own: i % 3 === 0,
		text: `${i + 1}. ${lines[i % lines.length]}`
	}));

	let from = $state(all.length - 20);
	let loading = $state(false);

	async function older() {
		loading = true;
		await new Promise((resolve) => setTimeout(resolve, 400));
		from = Math.max(0, from - 20);
		loading = false;
	}
</script>

<MessageList
	onolder={from > 0 ? older : undefined}
	class="h-[30rem] w-full max-w-chat rounded-panel border border-line"
	label="Bakery orders"
>
	{#if loading}
		<ChatNote busy>Fetching earlier messages</ChatNote>
	{:else if from === 0}
		<ChatNote>The first message</ChatNote>
	{/if}
	{#each all.slice(from) as row (row.id)}
		<Message id={row.id} own={row.own} name={row.own ? 'You' : 'Amira'}>{row.text}</Message>
	{/each}
</MessageList>
