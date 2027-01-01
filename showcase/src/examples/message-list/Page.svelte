<script lang="ts">
	import { Button } from 'ky-components';
	import { QuestionAnswer, MessageList } from 'ky-components/chat';
	import { tick } from 'svelte';

	const questions = [
		'When is the seed swap?',
		'Who has the key to the greenhouse?',
		'Can a guest come to the summer supper?'
	];
	const answer = [
		'It is on the first Saturday of April, from ten until noon, in the church room.',
		'Bring what you have too much of, in envelopes with the name and the year on them. Nobody is turned away for bringing nothing, and there is coffee.',
		'The tables are cleared at noon, so come early if you are after the tomatoes, which go first every year.'
	];

	let items = $state(
		questions.map((question, i) => ({
			id: `asked-${i + 1}`,
			question,
			paragraphs: answer,
			running: false
		}))
	);
	let list = $state<MessageList>();
	let announcement = $state('');
	let busy = $state(false);
	let timer: ReturnType<typeof setInterval> | undefined;

	$effect(() => () => clearInterval(timer));

	async function ask() {
		const id = `asked-${items.length + 1}`;
		items.push({
			id,
			question: questions[items.length % questions.length],
			paragraphs: [],
			running: true
		});
		const asked = items[items.length - 1];
		busy = true;
		announcement = 'Answering';
		await tick();
		list?.toMessage(id, { align: 'start' });
		timer = setInterval(() => {
			asked.paragraphs = answer.slice(0, asked.paragraphs.length + 1);
			if (asked.paragraphs.length < answer.length) return;
			clearInterval(timer);
			asked.running = false;
			busy = false;
			announcement = answer[0];
		}, 700);
	}
</script>

<main class="mx-auto max-w-chat py-6">
	<h1 class="px-4 text-2xl font-semibold">Questions to the garden club</h1>
	<MessageList bind:this={list} {announcement} page follow={false} label="Questions and answers">
		{#each items as item, i (item.id)}
			<!-- The last one is kept tall enough to reach the top of the window. -->
			<QuestionAnswer
				id={item.id}
				question={item.question}
				running={item.running}
				class={i === items.length - 1 && i >= questions.length ? 'mb-8 min-h-[85dvh]' : 'mb-8'}
			>
				{#each item.paragraphs as paragraph, n (n)}
					<p class="mt-3 first:mt-0">{paragraph}</p>
				{/each}
			</QuestionAnswer>
		{/each}
	</MessageList>
	<Button class="mx-4" variant="primary" disabled={busy} onclick={ask}>Ask another</Button>
</main>
