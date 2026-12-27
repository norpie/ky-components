<script lang="ts">
	import Prose from './Prose.svelte';

	let { items }: { items: { term: string; text: string }[] } = $props();
</script>

<dl class="mt-3 border-b border-line text-sm">
	{#each items as { term, text } (term)}
		<div class="grid gap-x-6 gap-y-0.5 border-t border-line py-2.5 sm:grid-cols-[13rem_1fr]">
			<dt class="font-medium text-ink"><Prose text={term} /></dt>
			<dd class="min-w-0 text-ink-muted"><Prose {text} /></dd>
		</div>
	{/each}
</dl>
