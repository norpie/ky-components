<script lang="ts">
	import { Tabs } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';
	import { createMarker } from './marker.svelte.js';
	import type { TabItem } from './types.js';

	interface Props {
		items: TabItem[];
		/** The current tab's `value`. While it matches no item, no tab is current. */
		value?: string;
		/**
		 * `split` divides the strip evenly; `inline` packs tabs from the left, and scrolls while they
		 * don't fit.
		 */
		variant?: 'split' | 'inline';
		label: string;
		/** One TabPanel per item. Panels live inside the root so bits-ui can pair them. */
		children: Snippet;
		class?: string;
		listClass?: string;
	}

	let {
		items,
		value = $bindable(),
		variant = 'inline',
		label,
		children,
		class: className,
		listClass
	}: Props = $props();

	const current = $derived(value ?? '');
	// bits-ui takes every tab out of the Tab order when none is current.
	const tabStop = $derived(
		items.some((item) => item.value === current) ? current : items[0]?.value
	);

	let list = $state<HTMLElement | null>(null);
	let overflowing = $state(false);

	const marker = createMarker(() => list, '[data-state="active"]');

	// A scroll container cuts off the focus ring around its tabs, so the strip is one only while
	// they don't fit.
	$effect(() => {
		const strip = list;
		if (!strip || items.length === 0) return;
		const observer = new ResizeObserver(() => {
			overflowing = strip.scrollWidth > strip.clientWidth;
		});
		for (const element of [strip, ...strip.children]) observer.observe(element);
		return () => observer.disconnect();
	});
	const scrolls = $derived(variant === 'inline' && overflowing);
	// The strip can be scrolled only once it is a scroll container.
	$effect(() => {
		if (scrolls) marker.reveal();
	});
</script>

<!-- bits-ui supplies the roles, aria-controls pairing and arrow-key movement that the
     hand-rolled strips were missing. -->
<Tabs.Root bind:value={() => current, (next) => (value = next)} class={className}>
	<Tabs.List
		bind:ref={list}
		aria-label={label}
		class={cn(
			'relative border-b border-line',
			variant === 'split' ? 'grid auto-cols-fr grid-flow-col' : 'flex gap-5',
			scrolls && '[scrollbar-width:thin] overflow-x-auto',
			listClass
		)}
	>
		{#if marker.box}
			<span
				data-marker
				aria-hidden="true"
				class={cn(
					'pointer-events-none absolute top-0 left-0 border-b-2 border-accent',
					marker.box.moving &&
						'transition-[translate,width] duration-base ease-move motion-reduce:transition-none'
				)}
				style:width="{marker.box.width}px"
				style:translate="{marker.box.x}px calc({marker.box.y + marker.box.height}px - 100%)"
			></span>
		{/if}
		{#each items as item (item.value)}
			<Tabs.Trigger
				value={item.value}
				class={cn(
					'min-h-[var(--touch-size,auto)] border-b-2 border-transparent text-sm text-ink-muted transition-[color] data-[state=active]:text-ink',
					// Until the marker is measured, as on a server, the tab draws its own line.
					!marker.box && 'data-[state=active]:border-accent',
					// As wide as a finger at least. A `min-width` would let a long label shrink below its words.
					'before:block before:w-[var(--touch-size,0px)]',
					variant === 'split' ? 'h-11' : 'pt-3.5 pb-2.5',
					scrolls && 'focus-visible:-outline-offset-2'
				)}
			>
				{#snippet child({ props })}
					<button {...props} tabindex={item.value === tabStop ? 0 : -1}>
						{item.label}
						{#if item.badge !== undefined}
							<span
								class="ml-1 inline-grid min-w-4.25 place-items-center rounded-full bg-surface-strong px-1.25 font-mono text-2xs"
							>
								{item.badge}
							</span>
						{/if}
					</button>
				{/snippet}
			</Tabs.Trigger>
		{/each}
	</Tabs.List>
	{@render children()}
</Tabs.Root>
