<script lang="ts">
	import Prose from './Prose.svelte';
	import type { Component } from 'svelte';
	import { Eyebrow, TextAction } from 'ky-components';

	interface Props {
		title: string;
		note?: string;
		component: Component;
		source: string;
	}

	let { title, note, component: Live, source }: Props = $props();

	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	async function copy() {
		try {
			await navigator.clipboard.writeText(source);
		} catch {
			return;
		}
		copied = true;
		clearTimeout(timer);
		timer = setTimeout(() => (copied = false), 1500);
	}
</script>

<section class="mt-6">
	<h3 class="text-base font-medium text-ink">{title}</h3>
	{#if note}
		<p class="mt-1 text-sm text-ink-muted"><Prose text={note} /></p>
	{/if}
	<div class="mt-3 overflow-hidden rounded-soft border border-line bg-surface">
		<div class="p-6"><Live /></div>
		<div class="border-t border-line bg-canvas">
			<div class="flex items-center justify-between px-3 pt-2">
				<Eyebrow>Source</Eyebrow>
				<TextAction onclick={copy}>{copied ? 'Copied' : 'Copy'}</TextAction>
			</div>
			<pre
				class="overflow-x-auto px-3 pt-1 pb-3 font-mono text-xs text-ink"><code>{source}</code></pre>
		</div>
	</div>
</section>
