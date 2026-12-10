<script lang="ts">
	import { FileInput } from 'ky-components';

	let files = $state<FileList | null>(null);
	const picked = $derived(files ? Array.from(files) : []);
</script>

<div class="flex max-w-96 flex-col gap-3">
	<FileInput bind:files aria-label="Bound file input" />
	<p class="text-xs text-ink-muted">
		{#if picked.length}
			{picked.map((file) => `${file.name} (${file.size} bytes)`).join(', ')}
		{:else}
			Nothing chosen
		{/if}
	</p>
	<FileInput multiple accept=".csv,text/plain" aria-label="Several files" />
	<FileInput disabled aria-label="Disabled file input" />
</div>
