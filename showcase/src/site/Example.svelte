<script lang="ts">
	import Prose from './Prose.svelte';
	import CodeBlock from './CodeBlock.svelte';
	import { createCopier } from './clipboard.svelte.js';
	import type { Component } from 'svelte';
	import { BitsConfig } from 'bits-ui';
	import { cn, Link, TextAction } from 'ky-components';

	interface Props {
		title: string;
		note?: string;
		loadComponent: () => Promise<{ default: Component }>;
		load: () => Promise<{ source: string; html: string }>;
		/** Render the preview with its overlays open, contained in the preview box. */
		open?: boolean;
		openHeight?: 'sm' | 'md' | 'lg';
		/** Keep wide content top-left and full width instead of centring it. */
		fill?: boolean;
		/** Where a whole-screen example opens on its own. The preview then shows a window onto it. */
		href?: string;
	}

	let {
		title,
		note,
		loadComponent,
		load,
		open = false,
		openHeight = 'md',
		fill = false,
		href
	}: Props = $props();

	const openHeights = { sm: 'min-h-24', md: 'min-h-64', lg: 'min-h-80' };

	let shown = $state(false);
	let code = $state<{ source: string; html: string }>();
	const codeId = $props.id();
	const copier = createCopier(() => code?.source ?? '');

	async function loadCode() {
		code ??= await load();
	}

	async function toggle() {
		shown = !shown;
		if (shown) await loadCode();
	}

	async function copy() {
		await loadCode();
		await copier.copy();
	}

	let box = $state<HTMLElement>();
	let Live = $state<Component>();

	$effect(() => {
		let current = true;
		loadComponent().then((module) => {
			if (current) Live = module.default;
		});
		return () => (current = false);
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
	<div data-example class="mt-3 overflow-hidden rounded-panel border border-line bg-canvas">
		{#if href}
			<div class="h-120 overflow-auto">
				{#if Live}<Live />{/if}
			</div>
		{:else if open}
			<!-- [contain:layout] makes the box the containing block of the overlays' position: fixed,
			     and what slides in from its edge stays inside it. -->
			<div
				bind:this={box}
				class={cn('overflow-clip p-6 [contain:layout]', openHeights[openHeight])}
			>
				{#if box && Live}
					<BitsConfig defaultPortalTo={box}><Live /></BitsConfig>
				{/if}
			</div>
		{:else}
			<div
				class={cn('overflow-x-auto p-6', !fill && 'flex min-h-32 items-center justify-center-safe')}
			>
				<!-- One block child, so an example of several elements stacks as it does when filled. -->
				<div class={fill ? undefined : 'max-w-full min-w-0'}>
					{#if Live}<Live />{/if}
				</div>
			</div>
		{/if}
		<div class="border-t border-line bg-chrome">
			<div class="flex items-center justify-between px-3 py-2">
				<TextAction aria-expanded={shown} aria-controls={codeId} onclick={toggle}>
					{shown ? 'Hide code' : 'Show code'}
				</TextAction>
				<div class="flex items-center gap-4">
					{#if href}<Link {href} class="text-sm">Open full page</Link>{/if}
					<TextAction onclick={copy}>{copier.copied ? 'Copied' : 'Copy'}</TextAction>
				</div>
			</div>
			<div id={codeId} hidden={!shown} class="border-t border-line">
				{#if code}<CodeBlock source={code.source} html={code.html} copyable={false} />{/if}
			</div>
		</div>
	</div>
</section>
