<script lang="ts">
	import Prose from './Prose.svelte';
	import CodeBlock from './CodeBlock.svelte';
	import { createCopier } from './clipboard.svelte.js';
	import type { Component } from 'svelte';
	import { BitsConfig } from 'bits-ui';
	import { TextAction } from 'ky-components';

	interface Props {
		title: string;
		note?: string;
		component: Component;
		source: string;
		html: string;
		/** Render the preview with its overlays open, contained in the preview box. */
		open?: boolean;
	}

	let { title, note, component: Live, source, html, open = false }: Props = $props();

	let shown = $state(false);
	const codeId = $props.id();
	const copier = createCopier(() => source);

	let box = $state<HTMLElement>();

	// Select, Combobox and IconButton have no `open` prop, so their triggers get the events bits-ui
	// opens them on. A library `open` prop would replace this.
	$effect(() => {
		if (!open || !box) return;
		const target = box;
		const timer = setTimeout(() => {
			const pointer = { pointerType: 'mouse', bubbles: true };
			for (const trigger of target.querySelectorAll(
				'[data-select-trigger], [data-combobox-trigger]'
			)) {
				trigger.dispatchEvent(new PointerEvent('pointerdown', { ...pointer, button: 0 }));
			}
			for (const trigger of target.querySelectorAll('[data-tooltip-trigger]')) {
				trigger.dispatchEvent(new PointerEvent('pointerenter', pointer));
			}
		}, 100);
		return () => clearTimeout(timer);
	});
</script>

<section class="mt-6">
	<h3
		id={title
			.toLowerCase()
			.replace(/[^a-z0-9]+/g, '-')
			.replace(/^-|-$/g, '')}
		class="text-base font-medium text-ink"
	>
		{title}
	</h3>
	{#if note}
		<p class="mt-1 text-sm text-ink-muted"><Prose text={note} /></p>
	{/if}
	<div class="mt-3 overflow-hidden rounded-soft border border-line bg-surface">
		{#if open}
			<!-- [contain:layout] makes the box the containing block of the overlays' position: fixed. -->
			<div bind:this={box} class="min-h-72 p-6 [contain:layout]">
				{#if box}
					<BitsConfig defaultPortalTo={box}><Live /></BitsConfig>
				{/if}
			</div>
		{:else}
			<div class="p-6"><Live /></div>
		{/if}
		<div class="border-t border-line bg-canvas">
			<div class="flex items-center justify-between px-3 py-2">
				<TextAction aria-expanded={shown} aria-controls={codeId} onclick={() => (shown = !shown)}>
					{shown ? 'Hide code' : 'Show code'}
				</TextAction>
				<TextAction onclick={copier.copy}>{copier.copied ? 'Copied' : 'Copy'}</TextAction>
			</div>
			<div id={codeId} hidden={!shown} class="border-t border-line">
				<CodeBlock {source} {html} copyable={false} />
			</div>
		</div>
	</div>
</section>
