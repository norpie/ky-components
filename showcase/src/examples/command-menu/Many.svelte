<script lang="ts">
	import { CommandMenu, Composer, type CommandItem } from 'ky-components/chat';

	const names =
		'apples basil beans beetroot carrots celery chard chives compost courgettes dill fennel garlic hoses kale leeks lettuce mint mulch onions parsley peas plums radishes rhubarb seeds shed spinach squash thyme';

	const commands: CommandItem[] = names
		.split(' ')
		.map((name) => ({ id: name, name, note: `The club's notes on ${name}` }));

	let draft = $state('/');
	let last = $state('Nothing opened yet.');

	const matches = $derived(
		draft.startsWith('/')
			? commands.filter((command) => command.name.startsWith(draft.slice(1).toLowerCase()))
			: []
	);
</script>

<div class="flex h-96 w-120 max-w-full flex-col justify-end gap-3">
	<p class="text-sm text-ink-muted">{last}</p>
	<Composer bind:value={draft} onsend={() => (draft = '')} placeholder="Type / for commands">
		{#snippet menu()}
			<CommandMenu
				items={matches}
				onrun={(command) => {
					last = `Opened the notes on ${command.name}.`;
					draft = '';
				}}
			/>
		{/snippet}
	</Composer>
</div>
