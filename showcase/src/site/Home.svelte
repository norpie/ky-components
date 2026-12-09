<script lang="ts">
	import { Eyebrow } from 'ky-components';
	import CodeBlock from './CodeBlock.svelte';
	import install from './snippets/install.sh?highlight&raw';
	import stylesheet from './snippets/stylesheet.css?highlight&raw';
	import provider from './snippets/provider.svelte?highlight&raw';
	import Prose from './Prose.svelte';
	import { docs, groups } from '../docs.js';

	const firstSentence = (text: string) => text.split(/(?<=[.!?])\s/)[0];
</script>

<h1 class="text-4xl font-semibold text-ink">K/Y Components</h1>
<p class="mt-2 text-base text-ink-muted">
	K/Y Group's Svelte component library: the primitives, the design tokens they are written in, and
	the colour-scheme mechanism that resolves them. Svelte 5 runes, Tailwind CSS 4, bits-ui for
	behaviour.
</p>

<h2 class="mt-8 text-2xl font-semibold text-ink">Using it</h2>
<CodeBlock {...install} class="mt-3 rounded-soft border border-line bg-surface" />
<!-- prettier-ignore -->
<p class="mt-3 text-sm text-ink-muted">
	Import the stylesheet after Tailwind. Anything that renders an <code class="font-mono text-xs">IconButton</code> needs the tooltip provider above it.
</p>
<CodeBlock {...stylesheet} class="mt-3 rounded-soft border border-line bg-surface" />
<CodeBlock {...provider} class="mt-3 rounded-soft border border-line bg-surface" />

<h2 class="mt-8 text-2xl font-semibold text-ink">Components</h2>
{#each groups as group (group)}
	{@const items = docs.filter((doc) => doc.group === group)}
	{#if items.length > 0}
		<Eyebrow class="mt-5 mb-2">{group}</Eyebrow>
		<ul class="grid grid-cols-2 gap-2 lg:grid-cols-3">
			{#each items as doc (doc.slug)}
				<li class="flex">
					<a
						href="/components/{doc.slug}"
						class="block w-full rounded-soft border border-line bg-surface px-3 py-2 transition-colors hover:border-line-strong"
					>
						<span class="block text-sm font-medium text-ink">{doc.name}</span>
						<span class="mt-0.5 block text-xs text-ink-muted">
							<Prose text={firstSentence(doc.summary)} />
						</span>
					</a>
				</li>
			{/each}
		</ul>
	{/if}
{/each}
