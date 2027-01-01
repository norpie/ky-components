<script lang="ts">
	import { onDestroy } from 'svelte';
	import { AttachmentStrip, Composer, FileDrop, type AttachmentItem } from 'ky-components/chat';

	let draft = $state('');
	let items = $state<AttachmentItem[]>([]);
	let last = $state('Pick, paste or drop a file.');
	let count = 0;

	function add(files: File[]) {
		for (const file of files) {
			const url = file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined;
			items.push({ id: ++count, name: file.name, url });
		}
	}

	function release(item: AttachmentItem) {
		if (item.url) URL.revokeObjectURL(item.url);
	}

	function remove(item: AttachmentItem) {
		release(item);
		items = items.filter((other) => other.id !== item.id);
	}

	function send() {
		last = `Sent with ${items.length} ${items.length === 1 ? 'file' : 'files'}.`;
		items.forEach(release);
		items = [];
		draft = '';
	}

	onDestroy(() => items.forEach(release));
</script>

<FileDrop onfiles={add} class="grid w-120 max-w-full gap-3 p-2">
	<p class="text-sm text-ink-muted">{last}</p>
	<Composer
		bind:value={draft}
		canSend={draft.trim() !== '' || items.length > 0}
		onsend={send}
		onfiles={add}
		placeholder="Share the sheet music"
	>
		{#snippet above()}
			<AttachmentStrip {items} onremove={remove} />
		{/snippet}
	</Composer>
</FileDrop>
