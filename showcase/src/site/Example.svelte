<script lang="ts">
	import Prose from './Prose.svelte';
	import CodeBlock from './CodeBlock.svelte';
	import type { Component } from 'svelte';
	import { TextAction } from 'ky-components';

	interface Props {
		title: string;
		note?: string;
		component: Component;
		source: string;
		html: string;
	}

	let { title, note, component: Live, source, html }: Props = $props();

	let shown = $state(false);
	const codeId = $props.id();
</script>

<section class="mt-6">
	<h3 class="text-base font-medium text-ink">{title}</h3>
	{#if note}
		<p class="mt-1 text-sm text-ink-muted"><Prose text={note} /></p>
	{/if}
	<div class="mt-3 overflow-hidden rounded-soft border border-line bg-surface">
		<div class="p-6"><Live /></div>
		<div class="border-t border-line bg-canvas">
			<div class="px-3 py-2">
				<TextAction aria-expanded={shown} aria-controls={codeId} onclick={() => (shown = !shown)}>
					{shown ? 'Hide code' : 'Show code'}
				</TextAction>
			</div>
			<div id={codeId} hidden={!shown} class="border-t border-line">
				<CodeBlock {source} {html} />
			</div>
		</div>
	</div>
</section>
