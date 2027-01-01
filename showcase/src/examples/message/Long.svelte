<script lang="ts">
	import { Message, type MessageForm } from 'ky-components/chat';

	const forms: MessageForm[] = ['plain', 'bubbles', 'rows', 'document'];
	const name = 'Wilhelmina Featherstonehaugh-Abernathy, honorary secretary of the garden club';
	const word = 'Lavandulaangustifolia'.repeat(6).slice(0, 120);
	const listing =
		'sow   broad-beans  --depth 5cm  --spacing 20cm  --rows 3  --cover fleece  # March';
</script>

<div class="w-full max-w-chat">
	{#each forms as form (form)}
		<p class="mt-6 text-xs text-ink-muted">{form}</p>
		<Message {form} {name} showName>
			{#snippet facts()}Saturday 09:30, from the shed{/snippet}
			<p>{word}</p>
			<pre class="mt-2 max-w-full overflow-x-auto font-mono text-xs">{listing}</pre>
		</Message>
		<Message {form} own name="You">{word}</Message>
	{/each}
</div>
