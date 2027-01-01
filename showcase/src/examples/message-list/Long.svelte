<script lang="ts">
	import {
		ChatDivider,
		ChatNote,
		Message,
		MessageList,
		ToolCall,
		ToolOutput,
		ToolRun
	} from 'ky-components/chat';

	const words =
		'the beans peas compost shed rain frost seed row bed water barrow netting soil spring early late cover lift sow thin net path gate key rota supper swap'.split(
			' '
		);
	const kinds = ['own', 'reply', 'reply', 'reply', 'long', 'list', 'tool', 'run', 'note', 'day'];

	interface Row {
		id: string;
		kind: string;
		text: string;
	}

	/** The same rows every time, so that two runs can be compared. */
	function make(count: number): Row[] {
		let seed = 7;
		const below = (limit: number) => {
			seed = (seed * 48271) % 2147483647;
			return seed % limit;
		};
		const sentence = (length: number) => {
			const text = Array.from({ length }, () => words[below(words.length)]).join(' ');
			return `${text[0].toUpperCase()}${text.slice(1)}.`;
		};
		return Array.from({ length: count }, (_, i) => {
			const kind = kinds[below(kinds.length)];
			const sentences = kind === 'long' ? 6 + below(10) : 1 + below(3);
			const text = Array.from({ length: sentences }, () => sentence(3 + below(12))).join(' ');
			return { id: `row-${i + 1}`, kind, text };
		});
	}

	let rows = $state.raw<Row[]>([]);
	let reply = $state('');
	let streaming = $state(false);

	$effect(() => {
		const asked = Number(new URLSearchParams(location.search).get('rows'));
		performance.mark('rows');
		const made = make(asked > 0 ? asked : 300);
		rows = made;

		const coming = make(40)
			.map((row) => row.text)
			.join(' ')
			.split(' ');
		let count = 0;
		reply = '';
		streaming = true;
		const timer = setInterval(() => {
			reply = coming.slice(0, ++count).join(' ');
			if (count < coming.length) return;
			clearInterval(timer);
			streaming = false;
		}, 60);
		return () => clearInterval(timer);
	});
</script>

<main class="px-0 py-4">
	<MessageList page label="A long chat">
		{#each rows as row, i (row.id)}
			{#if row.kind === 'note'}
				<ChatNote id={row.id}>{row.text}</ChatNote>
			{:else if row.kind === 'day'}
				<ChatDivider id={row.id} label={`Day ${i + 1}`} />
			{:else if row.kind === 'tool'}
				<ToolCall id={row.id} name="Read" target={`notes/${i + 1}.txt`}>
					<ToolOutput label="Output" text={row.text} />
				</ToolCall>
			{:else if row.kind === 'run'}
				<ToolRun id={row.id} count={2} detail={row.text}>
					<ToolCall name="Search" target={row.text.split(' ')[0]} />
					<ToolCall name="Read" target={`notes/${i + 1}.txt`} />
				</ToolRun>
			{:else}
				<Message
					id={row.id}
					own={row.kind === 'own'}
					name={row.kind === 'own' ? 'You' : 'Rosa'}
					facts={row.kind === 'own' ? undefined : number}
					showName={row.kind !== 'own'}
				>
					{#if row.kind === 'list'}
						<p>{row.text}</p>
						<ul class="mt-2 list-disc pl-5">
							{#each row.text.split('. ') as item, n (n)}
								<li>{item}</li>
							{/each}
						</ul>
					{:else}
						{row.text}
					{/if}
				</Message>
				{#snippet number()}{i + 1}{/snippet}
			{/if}
		{/each}
		{#if rows.length}
			<Message id="streaming" name="Rosa" showName {streaming}>{reply}</Message>
		{/if}
	</MessageList>
</main>
