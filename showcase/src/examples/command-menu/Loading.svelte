<script lang="ts">
	import { onDestroy } from 'svelte';
	import { CommandMenu, Composer, type CommandItem } from 'ky-components/chat';

	const commands: CommandItem[] = [
		{ id: 'order', name: 'order', args: '<loaves>', note: 'Add to the morning order' },
		{ id: 'opening', name: 'opening', note: 'Opening hours this week' },
		{ id: 'recipe', name: 'recipe', args: '<bread>', note: 'Show a recipe', tag: 'kitchen' }
	];

	let draft = $state('');
	let loaded = $state<CommandItem[]>([]);
	let loading = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	$effect(() => {
		if (!draft.startsWith('/') || timer !== undefined) return;
		loading = true;
		timer = setTimeout(() => {
			loaded = commands;
			loading = false;
		}, 2000);
	});

	onDestroy(() => clearTimeout(timer));

	const matches = $derived(
		draft.startsWith('/') && !draft.includes(' ')
			? loaded.filter((command) => command.name.startsWith(draft.slice(1).toLowerCase()))
			: []
	);
</script>

<div class="flex h-80 w-120 max-w-full flex-col justify-end">
	<Composer bind:value={draft} onsend={() => (draft = '')} placeholder="Type / for commands">
		{#snippet menu()}
			<CommandMenu
				items={matches}
				{loading}
				onrun={(command, complete) => (command.args ? complete() : (draft = ''))}
			/>
		{/snippet}
	</Composer>
</div>
