<script lang="ts">
	import { Eyebrow } from 'ky-components';
	import { docs, groups } from '../docs.js';

	const stylesheet = `/* app.css */
@import 'tailwindcss';
@import 'ky-components/styles.css';`;

	const provider = `<script>
  import { TooltipProvider } from 'ky-components';
<\u002fscript>

<TooltipProvider>
  {@render children()}
</TooltipProvider>`;
</script>

<h1 class="text-4xl font-semibold text-ink">K/Y Components</h1>
<p class="mt-2 text-base text-ink-muted">
	K/Y Group's Svelte component library: the primitives, the design tokens they are written in, and
	the colour-scheme mechanism that resolves them. Svelte 5 runes, Tailwind CSS 4, bits-ui for
	behaviour.
</p>

<h2 class="mt-8 text-2xl font-semibold text-ink">Using it</h2>
<pre
	class="mt-3 overflow-x-auto rounded-soft border border-line bg-surface p-3 font-mono text-xs">npm install ../path/to/ky-components</pre>
<!-- prettier-ignore -->
<p class="mt-3 text-sm text-ink-muted">
	Import the stylesheet after Tailwind. Anything that renders an <code class="font-mono text-xs">IconButton</code> needs the tooltip provider above it.
</p>
<pre
	class="mt-3 overflow-x-auto rounded-soft border border-line bg-surface p-3 font-mono text-xs">{stylesheet}</pre>
<pre
	class="mt-3 overflow-x-auto rounded-soft border border-line bg-surface p-3 font-mono text-xs">{provider}</pre>

<h2 class="mt-8 text-2xl font-semibold text-ink">Components</h2>
{#each groups as group (group)}
	{@const items = docs.filter((doc) => doc.group === group)}
	{#if items.length > 0}
		<Eyebrow class="mt-5 mb-2">{group}</Eyebrow>
		<ul class="grid grid-cols-2 gap-2 lg:grid-cols-3">
			{#each items as doc (doc.slug)}
				<li>
					<a
						href="/components/{doc.slug}"
						class="block rounded-soft border border-line bg-surface px-3 py-2 text-sm text-ink transition-colors hover:border-line-strong"
					>
						{doc.name}
					</a>
				</li>
			{/each}
		</ul>
	{/if}
{/each}
