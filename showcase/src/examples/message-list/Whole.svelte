<script lang="ts">
	import { onDestroy, tick } from 'svelte';
	import { IconButton } from 'ky-components';
	import {
		AttachmentStrip,
		ChatGroup,
		ChatList,
		ChatRow,
		Composer,
		FileDrop,
		Message,
		MessageActions,
		MessageAttempts,
		MessageImages,
		MessageList,
		ToolCall,
		ToolRun,
		type AttachmentItem,
		type MessageImage
	} from 'ky-components/chat';
	import ArrowsClockwiseIcon from 'phosphor-svelte/lib/ArrowsClockwiseIcon';
	import CopyIcon from 'phosphor-svelte/lib/CopyIcon';

	interface Row {
		id: string;
		own?: boolean;
		attempts: string[];
		shown: number;
		images?: MessageImage[];
		looked?: boolean;
		streaming?: boolean;
		stopped?: boolean;
	}

	const answers = [
		'Start with the beds along the wall, which warm up first. Rake them level, water the evening before, and sow the carrots thinly in rows a hand apart. Cover them with fleece until the seedlings stand as high as your thumb.\n\nThe lower beds can wait for two weeks. The soil there is still cold at a finger’s depth, and seed that lies in cold, wet ground rots before it comes up.',
		'Sow the carrots by the wall this week and leave the lower beds until the end of the month. A sheet of black plastic over those will warm them faster than waiting for the sun alone.'
	];

	let chats = $state([
		{
			id: 'beds',
			title: 'Which beds to sow first',
			date: 'Today',
			rows: [
				{
					id: 'beds-1',
					own: true,
					attempts: ['How many packets of carrot seed are left?'],
					shown: 0
				},
				{
					id: 'beds-2',
					attempts: ['Four: three of the early kind, and one for storing over the winter.'],
					shown: 0,
					looked: true
				}
			] as Row[]
		},
		{
			id: 'hose',
			title: 'The hose by the gate leaks',
			date: '9 March',
			rows: [
				{ id: 'hose-1', own: true, attempts: ['Can the hose by the gate be mended?'], shown: 0 },
				{
					id: 'hose-2',
					attempts: ['Yes. Cut out the split part and join the ends with a brass coupling.'],
					shown: 0
				}
			] as Row[]
		}
	]);
	let open = $state('beds');
	let drafts = $state<Record<string, string>>({
		beds: 'Which beds should be sown first this year?'
	});
	let files = $state<AttachmentItem[]>([]);
	let answering = $state<string>();
	let announcement = $state('');
	let list = $state<MessageList>();
	let timer: ReturnType<typeof setInterval> | undefined;
	let count = 0;

	const chat = $derived(chats.find((item) => item.id === open) ?? chats[0]);
	const urls: string[] = [];

	onDestroy(() => {
		clearInterval(timer);
		urls.forEach((url) => URL.revokeObjectURL(url));
	});

	function add(picked: File[]) {
		for (const file of picked) {
			const url = file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined;
			if (url) urls.push(url);
			files.push({ id: ++count, name: file.name, url });
		}
	}

	function answer(row: Row) {
		const shown = row.attempts.length;
		const words = answers[shown % answers.length].split(' ');
		let written = 0;
		row.attempts.push('');
		row.shown = shown;
		row.stopped = false;
		row.streaming = true;
		answering = chat.id;
		announcement = 'The helper is answering';
		timer = setInterval(() => {
			row.attempts[shown] = words.slice(0, ++written).join(' ');
			if (written === words.length) finish(row, row.attempts[shown]);
		}, 70);
	}

	function finish(row: Row, say: string) {
		clearInterval(timer);
		row.streaming = false;
		answering = undefined;
		announcement = say;
	}

	function stop() {
		const row = chats.flatMap((item) => item.rows).find((item) => item.streaming);
		if (!row) return;
		row.stopped = true;
		finish(row, 'The answer was stopped');
	}

	async function send(text: string) {
		const images = files.flatMap(({ url, name }) => (url ? [{ src: url, alt: name }] : []));
		const rest = files.filter((file) => !file.url).map((file) => file.name);
		const asked = [text.trim(), ...rest].filter(Boolean).join('\n');
		chat.rows.push({ id: `row-${++count}`, own: true, attempts: [asked], shown: 0, images });
		chat.rows.push({ id: `row-${++count}`, attempts: [], shown: 0 });
		drafts[chat.id] = '';
		files = [];
		answer(chat.rows[chat.rows.length - 1]);
		await tick();
		list?.toEnd();
	}

	async function copy(text: string) {
		await navigator.clipboard.writeText(text);
		announcement = 'Copied';
	}
</script>

<div class="flex h-dvh stacked:flex-col beside:flex-row">
	<ChatList
		fold
		count={chats.length}
		class="p-3 stacked:shrink-0 stacked:pb-0 beside:w-64 beside:shrink-0 beside:border-r beside:border-line"
	>
		<ChatGroup>
			{#each chats as item (item.id)}
				<ChatRow
					title={item.title}
					href="#{item.id}"
					meta={[item.date]}
					current={item.id === open}
					onclick={(event) => {
						if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
						event.preventDefault();
						open = item.id;
					}}
				/>
			{/each}
		</ChatGroup>
	</ChatList>
	<FileDrop onfiles={add} class="flex min-h-0 min-w-0 flex-1 flex-col">
		<div class="border-b border-line py-3">
			<h1 class="mx-auto w-full max-w-chat px-4 text-lg font-semibold wrap-anywhere">
				{chat.title}
			</h1>
		</div>
		{#key chat.id}
			<MessageList bind:this={list} {announcement} label={chat.title} class="flex-1">
				{#each chat.rows as row (row.id)}
					<Message
						id={row.id}
						own={row.own}
						name={row.own ? 'You' : 'Garden helper'}
						streaming={row.streaming}
						media={row.images?.length ? media : undefined}
						notice={row.stopped ? notice : undefined}
						attempts={row.attempts.length > 1 && !row.streaming ? attempts : undefined}
						actions={row.streaming ? undefined : actions}
					>
						{#if row.looked}
							<ToolRun count={2} label={(n) => `${n} lookups`} class="mb-2">
								<ToolCall name="Read" target="shed/seeds.txt" />
								<ToolCall name="Search" target="carrot" />
							</ToolRun>
						{/if}
						<span class="whitespace-pre-wrap">{row.attempts[row.shown]}</span>
					</Message>

					{#snippet media()}
						<MessageImages images={row.images ?? []} end />
					{/snippet}
					{#snippet notice()}
						<p class="text-sm text-ink-muted">You stopped this answer.</p>
					{/snippet}
					{#snippet attempts()}
						<MessageAttempts
							index={row.shown}
							count={row.attempts.length}
							onchange={(index) => (row.shown = index)}
						/>
					{/snippet}
					{#snippet actions()}
						<MessageActions align={row.own ? 'end' : 'start'}>
							<IconButton
								size="sm"
								icon={CopyIcon}
								label="Copy"
								onclick={() => copy(row.attempts[row.shown])}
							/>
							{#if !row.own}
								<IconButton
									size="sm"
									icon={ArrowsClockwiseIcon}
									label="Answer again"
									aria-disabled={answering ? 'true' : undefined}
									onclick={() => {
										if (!answering) answer(row);
									}}
								/>
							{/if}
						</MessageActions>
					{/snippet}
				{/each}
			</MessageList>
		{/key}
		<div class="mx-auto w-full max-w-chat px-4 pb-4">
			<Composer
				bind:value={() => drafts[chat.id], (text) => (drafts[chat.id] = text ?? '')}
				onsend={send}
				canSend={!!drafts[chat.id]?.trim() || files.length > 0}
				running={!!answering}
				onstop={stop}
				onfiles={add}
				placeholder="Ask about the garden"
			>
				{#snippet above()}
					<AttachmentStrip
						items={files}
						onremove={(item) => (files = files.filter((file) => file.id !== item.id))}
					/>
				{/snippet}
			</Composer>
		</div>
	</FileDrop>
</div>
