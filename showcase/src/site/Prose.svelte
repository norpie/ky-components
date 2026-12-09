<script lang="ts">
	let { text }: { text: string } = $props();

	// Backtick spans in descriptions and doc comments render as code.
	let parts = $derived(text.split(/`([^`]+)`/));
</script>

<!-- prettier-ignore -->
{#each parts as part, i (i)}{#if i % 2 === 1}<code class="font-mono text-xs text-ink">{part}</code>{:else}{part}{/if}{/each}
