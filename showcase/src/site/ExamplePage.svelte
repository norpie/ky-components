<script lang="ts">
	import type { Component } from 'svelte';
	import NotFound from './NotFound.svelte';

	/** One example by itself. Without `slug` and `file` there is none at this address. */
	let { slug, file }: { slug?: string; file?: string } = $props();

	const live = import.meta.glob<{ default: Component }>('../examples/**/*.svelte');

	let load = $derived(slug && file ? live[`../examples/${slug}/${file}.svelte`] : undefined);
</script>

{#if load}
	{#await load() then { default: Live }}
		<Live />
	{/await}
{:else}
	<main class="p-6"><NotFound /></main>
{/if}
