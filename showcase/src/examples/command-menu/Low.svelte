<script lang="ts">
	import { CommandMenu, Composer, type CommandItem } from 'ky-components/chat';

	const commands: CommandItem[] = [
		{ id: 'water', name: 'water', args: '<bed>', note: 'Note that a bed was watered' },
		{ id: 'harvest', name: 'harvest', args: '<crop>', note: 'Note what was picked' },
		{ id: 'rota', name: 'rota', note: 'Who looks after the greenhouse' },
		{ id: 'tools', name: 'tools', note: 'What is in the shed' },
		{ id: 'frost', name: 'frost', note: 'Warn about a cold night' }
	];

	let draft = $state('');
	let sent = $state<string[]>(['The gate code changes on Monday.']);

	const matches = $derived(
		draft.startsWith('/') && !draft.includes(' ')
			? commands.filter((command) => command.name.startsWith(draft.slice(1).toLowerCase()))
			: []
	);

	function send(text: string) {
		sent.push(text.trim());
		draft = '';
	}
</script>

<div class="flex h-dvh flex-col">
	<header class="border-b border-line px-4 py-3 text-base font-semibold">Garden club</header>
	<ul class="flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-y-auto p-4 text-sm">
		{#each sent as line, i (i)}
			<li class="wrap-break-word">{line}</li>
		{/each}
	</ul>
	<div class="p-3">
		<Composer bind:value={draft} onsend={send} placeholder="Type / for commands">
			{#snippet menu()}
				<CommandMenu
					items={matches}
					onrun={(command, complete) => (command.args ? complete() : send(`/${command.name}`))}
				/>
			{/snippet}
		</Composer>
	</div>
</div>
