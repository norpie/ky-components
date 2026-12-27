<script lang="ts">
	import { exampleLoader } from './examples.js';
	import NotFound from './NotFound.svelte';

	/** One example by itself. Without `slug` and `file` there is none at this address. */
	let { slug, file }: { slug?: string; file?: string } = $props();

	let load = $derived(slug && file ? exampleLoader(slug, file) : undefined);
</script>

{#if load}
	{#await load() then { default: Live }}
		<Live />
	{/await}
{:else}
	<main class="p-6"><NotFound /></main>
{/if}
