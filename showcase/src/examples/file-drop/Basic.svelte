<script lang="ts">
	import { FileDrop } from 'ky-components/chat';

	let names = $state<string[]>([]);
</script>

<FileDrop
	onfiles={(files) => names.push(...files.map((file) => file.name))}
	label="Drop photos of the allotment"
	class="w-120 max-w-full rounded-panel border border-line p-4"
>
	<div class="grid min-h-40 content-start gap-2 text-sm">
		<p>Drag files from your computer anywhere over this box.</p>
		{#if names.length}
			<ul class="grid gap-1 text-ink-muted">
				{#each names as name, i (i)}
					<li class="truncate">{name}</li>
				{/each}
			</ul>
		{/if}
	</div>
</FileDrop>
