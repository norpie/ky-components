<script lang="ts">
	import declarations from 'virtual:ky-types';
	import { StatusBadge } from 'ky-components';
	import CodeBlock from './CodeBlock.svelte';
	import Prose from './Prose.svelte';

	interface Props {
		names?: string[];
		files?: string[];
	}

	let { names = [], files = [] }: Props = $props();

	let shown = $derived([
		...names.map((name) => ({ name, found: declarations.find((d) => d.name === name) })),
		...declarations
			.filter((d) => files.includes(d.file))
			.map((d) => ({ name: d.name, found: d as (typeof declarations)[number] | undefined }))
	]);
</script>

{#each shown as { name, found } (name)}
	<section class="mt-6">
		{#if found}
			<h3
				id={name}
				data-contents-label={name}
				class="flex items-center gap-2 font-mono text-base text-ink"
			>
				{name}
				<StatusBadge>{found.kind}</StatusBadge>
			</h3>
			{#if found.doc}
				<p class="mt-1 text-sm text-ink-muted"><Prose text={found.doc} /></p>
			{/if}
			<CodeBlock
				source={found.source}
				html={found.html}
				class="mt-2 rounded-panel border border-line bg-chrome"
			/>
		{:else}
			<p class="text-sm text-red">No exported declaration named {name}.</p>
		{/if}
	</section>
{/each}
