<script lang="ts">
	import { CommandMenu, Composer, type CommandItem } from 'ky-components/chat';

	const commands: CommandItem[] = [
		{ id: 'next', name: 'next', note: 'When the next rehearsal is' },
		{ id: 'remind', name: 'remind', args: '<day>', note: 'Remind everyone on that day' },
		{ id: 'seating', name: 'seating', note: 'Who sits where' },
		{ id: 'minutes', name: 'minutes', note: 'Post the notes', off: 'After the rehearsal' }
	];

	let draft = $state('');
	let last = $state('Type / to see what the choir can do.');

	const typed = $derived(
		draft.startsWith('/') && !draft.includes(' ') ? draft.slice(1).toLowerCase() : null
	);
	const matches = $derived(
		typed === null ? [] : commands.filter((command) => command.name.startsWith(typed))
	);

	function send(text: string) {
		last = `Sent: ${text.trim()}`;
		draft = '';
	}
</script>

<div class="flex h-96 w-120 max-w-full flex-col justify-end gap-3">
	<p class="text-sm wrap-break-word text-ink-muted">{last}</p>
	<Composer bind:value={draft} onsend={send} placeholder="Write to the choir">
		{#snippet menu()}
			<CommandMenu
				items={matches}
				empty={typed && !matches.length ? `No command is called /${typed}` : null}
				onrun={(command, complete) => (command.args ? complete() : send(`/${command.name}`))}
			/>
		{/snippet}
	</Composer>
</div>
