<script lang="ts">
	import Prose from './Prose.svelte';
	import type { Doc } from '../docs.js';
	import ApiList from './ApiList.svelte';
	import Example from './Example.svelte';
	import { exampleLoader } from './examples.js';
	import PropsTable from './PropsTable.svelte';

	let { doc }: { doc: Doc } = $props();

	// Not eager: each example's source and highlighted HTML are a chunk of their own, fetched when its
	// code is shown or copied. Together they would pass 500 kB.
	const sources = import.meta.glob<{ source: string; html: string }>('../examples/**/*.svelte', {
		query: '?highlight&raw',
		import: 'default'
	});
</script>

<h1 class="text-4xl font-semibold wrap-anywhere text-ink">{doc.name}</h1>
<p class="mt-2 text-base text-ink-muted"><Prose text={doc.summary} /></p>

{#if doc.examples.length > 0}
	<h2 id="examples" class="mt-8 text-2xl font-semibold text-ink">Examples</h2>
{/if}
{#each doc.examples as example (example.file)}
	{@const key = `../examples/${doc.slug}/${example.file}.svelte`}
	{@const live = exampleLoader(doc.slug, example.file)}
	{#if live && sources[key] !== undefined}
		<Example
			title={example.title}
			note={example.note}
			open={example.open}
			openHeight={example.openHeight}
			fill={example.fill}
			href={example.page ? `/examples/${doc.slug}/${example.file}` : undefined}
			loadComponent={live}
			load={sources[key]}
		/>
	{:else}
		<p class="mt-6 text-sm text-red">Missing example file {key}.</p>
	{/if}
{/each}

{#if doc.components.length > 0}
	<h2 id="props" class="mt-10 text-2xl font-semibold text-ink">Props</h2>
	{#each doc.components as component (component)}
		{#if doc.components.length > 1}
			<h3 id="props-{component}" class="mt-6 mb-2 font-mono text-base text-ink">{component}</h3>
		{:else}
			<div class="mt-3"></div>
		{/if}
		<PropsTable {component} />
	{/each}
{/if}

{#if doc.api || doc.apiFiles}
	<h2
		id={doc.components.length > 0 ? 'related-types' : 'api'}
		class="mt-10 text-2xl font-semibold text-ink"
	>
		{doc.components.length > 0 ? 'Related types' : 'API'}
	</h2>
	<ApiList names={doc.api} files={doc.apiFiles} />
{/if}
