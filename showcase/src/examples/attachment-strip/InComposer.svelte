<script lang="ts">
	import { onDestroy } from 'svelte';
	import { AttachmentStrip, Composer, FileDrop, type AttachmentItem } from 'ky-components/chat';

	let draft = $state('');
	let items = $state<AttachmentItem[]>([]);
	let error = $state<string | null>(null);
	let last = $state('Pick, paste or drop a file. One over 1 MB fails.');
	let count = 0;
	const timers: ReturnType<typeof setTimeout>[] = [];

	const uploading = $derived(items.some((item) => item.state === 'uploading'));
	const ready = $derived(items.filter((item) => item.state === 'ready'));

	function add(files: File[]) {
		for (const file of files) {
			const id = ++count;
			const url = file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined;
			items.push({ id, name: file.name, url, state: 'uploading' });
			timers.push(setTimeout(() => finish(id, file), 1500));
		}
	}

	function finish(id: number, file: File) {
		const item = items.find((other) => other.id === id);
		if (!item) return;
		if (file.size > 1_000_000) {
			item.state = 'failed';
			item.problem = 'It is over 1 MB.';
			error = `${file.name} is over 1 MB.`;
		} else {
			item.state = 'ready';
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
		last = `Sent with ${ready.length} ${ready.length === 1 ? 'file' : 'files'}.`;
		items.forEach(release);
		items = [];
		error = null;
		draft = '';
	}

	onDestroy(() => {
		timers.forEach(clearTimeout);
		items.forEach(release);
	});
</script>

<FileDrop onfiles={add} class="grid w-120 max-w-full gap-3 p-2">
	<p class="text-sm wrap-break-word text-ink-muted">{last}</p>
	<Composer
		bind:value={draft}
		canSend={!uploading && (draft.trim() !== '' || ready.length > 0)}
		onsend={send}
		onfiles={add}
		placeholder="Share the sheet music"
	>
		{#snippet above()}
			<AttachmentStrip {items} {error} onremove={remove} ondismiss={() => (error = null)} />
		{/snippet}
	</Composer>
</FileDrop>
