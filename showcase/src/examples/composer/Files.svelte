<script lang="ts">
	import { TextAction } from 'ky-components';
	import { Composer, FileDrop } from 'ky-components/chat';

	let draft = $state('');
	let names = $state<string[]>([]);
	let last = $state('Pick, paste or drop a file.');

	function add(files: File[]) {
		names.push(...files.map((file) => file.name));
	}

	function send() {
		last = `Sent with ${names.length} ${names.length === 1 ? 'file' : 'files'}.`;
		names = [];
		draft = '';
	}
</script>

<FileDrop onfiles={add} class="grid w-120 max-w-full gap-3 p-2">
	<p class="text-sm text-ink-muted">{last}</p>
	<Composer
		bind:value={draft}
		canSend={draft.trim() !== '' || names.length > 0}
		onsend={send}
		onfiles={add}
		placeholder="Share the sheet music"
	>
		{#snippet above()}
			{#if names.length}
				<ul class="grid gap-1 text-sm">
					{#each names as name, i (i)}
						<li class="flex items-baseline justify-between gap-3">
							<span class="min-w-0 truncate">{name}</span>
							<TextAction tone="danger" onclick={() => names.splice(i, 1)}>Remove</TextAction>
						</li>
					{/each}
				</ul>
			{/if}
		{/snippet}
	</Composer>
</FileDrop>
