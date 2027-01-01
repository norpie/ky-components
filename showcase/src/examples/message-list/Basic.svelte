<script lang="ts">
	import { Button, IconButton, Input } from 'ky-components';
	import {
		Message,
		MessageActions,
		MessageAttempts,
		MessageList,
		ToolCall,
		ToolRun
	} from 'ky-components/chat';
	import CopyIcon from 'phosphor-svelte/lib/CopyIcon';
	import { tick } from 'svelte';

	interface Row {
		id: string;
		own?: boolean;
		answers: string[];
		at: number;
		looked?: boolean;
		streaming?: boolean;
	}

	const answer =
		'Sow them in the second week of March, once the soil no longer sticks to your boots. Put two seeds to a hole, a hand apart, and thin to the stronger one when both have come up. If a hard frost is forecast, lay a sheet of fleece over the row for the night and take it off in the morning.';

	let rows = $state<Row[]>(
		[
			['When do the broad beans go in?', 'Early March in the raised beds, later in the clay.'],
			['And the peas?', 'Two weeks after the beans. They rot if the ground is cold and wet.'],
			[
				'Do we still have netting?',
				'One roll in the shed, behind the barrows. It has a few holes.'
			],
			['Who waters next week?', 'Jonas has Monday to Wednesday, and you have the rest.'],
			['Can the compost go on now?', 'Yes, if it is dark and crumbly and smells of earth.']
		].flatMap(([question, reply], i) => [
			{ id: `ask-${i}`, own: true, answers: [question], at: 0 },
			{
				id: `reply-${i}`,
				answers:
					i === 4 ? [reply, 'Give it another month if you can still see eggshells.'] : [reply],
				at: 0,
				looked: i === 2
			}
		])
	);
	let draft = $state('And how do I sow them?');
	let announcement = $state('');
	let sent = 0;
	let busy = $state(false);
	let timer: ReturnType<typeof setInterval> | undefined;
	let list = $state<MessageList>();

	$effect(() => () => clearInterval(timer));

	function send(event: SubmitEvent) {
		event.preventDefault();
		const question = draft.trim();
		if (!question || busy) return;
		draft = '';
		sent++;
		busy = true;
		rows.push({ id: `sent-${sent}`, own: true, answers: [question], at: 0 });
		rows.push({ id: `answer-${sent}`, answers: [''], at: 0, streaming: true });
		const reply = rows[rows.length - 1];
		announcement = 'Rosa is replying';
		// After the rows are drawn, so that the end is the new end.
		tick().then(() => list?.toEnd());

		const words = answer.split(' ');
		let count = 0;
		timer = setInterval(() => {
			reply.answers[0] = words.slice(0, ++count).join(' ');
			if (count < words.length) return;
			clearInterval(timer);
			reply.streaming = false;
			busy = false;
			announcement = `Rosa: ${answer}`;
		}, 90);
	}
</script>

<div class="flex w-full max-w-chat flex-col gap-3">
	<MessageList
		bind:this={list}
		{announcement}
		class="h-[30rem] rounded-panel border border-line"
		label="Garden club chat"
	>
		{#each rows as row (row.id)}
			<Message
				id={row.id}
				own={row.own}
				name={row.own ? 'You' : 'Rosa'}
				streaming={row.streaming}
				attempts={row.answers.length > 1 ? attempts : undefined}
				{actions}
			>
				{#if row.looked}
					<ToolRun count={2} label={(count) => `${count} lookups`} class="mb-2">
						<ToolCall name="Read" target="shed/inventory.txt" />
						<ToolCall name="Search" target="netting" />
					</ToolRun>
				{/if}
				{row.answers[row.at]}
			</Message>

			{#snippet attempts()}
				<MessageAttempts
					index={row.at}
					count={row.answers.length}
					onchange={(index) => (row.at = index)}
				/>
			{/snippet}
			{#snippet actions()}
				<MessageActions align={row.own ? 'end' : 'start'}>
					<IconButton
						size="sm"
						icon={CopyIcon}
						label="Copy"
						onclick={() => (announcement = 'Copied')}
					/>
				</MessageActions>
			{/snippet}
		{/each}
	</MessageList>
	<form class="flex gap-2" onsubmit={send}>
		<Input class="min-w-0 flex-1" aria-label="Message" bind:value={draft} />
		<Button type="submit" variant="primary" disabled={busy}>Send</Button>
	</form>
</div>
