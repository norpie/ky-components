<script lang="ts">
	import { Tabs } from 'bits-ui';
	import CaretLeftIcon from 'phosphor-svelte/lib/CaretLeftIcon';
	import CaretRightIcon from 'phosphor-svelte/lib/CaretRightIcon';
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';
	import { createMarker } from './marker.svelte.js';
	import { motion } from './motion.svelte.js';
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

	// Which ends of a scrolling strip have tabs out of sight.
	let more = $state({ start: false, end: false });

	// The width of the fade at an end with more tabs, which the chosen tab is kept clear of.
	const FADE = 40;
	const marker = createMarker(() => list, '[data-state="active"]', FADE);

	function measureEnds() {
		const strip = list;
		if (!strip) return;
		const start = strip.scrollLeft > 1;
		const end = strip.scrollLeft + strip.clientWidth < strip.scrollWidth - 1;
		if (start !== more.start || end !== more.end) more = { start, end };
	}

	function page(direction: 1 | -1) {
		list?.scrollBy({
			left: direction * list.clientWidth * 0.6,
			behavior: motion.duration(1) ? 'smooth' : 'auto'
		});
	}

	// A scroll container cuts off the focus ring around its tabs, so the strip is one only while
	// they don't fit.
	$effect(() => {
		const strip = list;
		if (!strip || items.length === 0) return;
		const observer = new ResizeObserver(() => {
			overflowing = strip.scrollWidth > strip.clientWidth;
			measureEnds();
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
{#snippet pager(direction: 1 | -1)}
	{@const Icon = direction === 1 ? CaretRightIcon : CaretLeftIcon}
	<!-- For a mouse without a sideways wheel. The keyboard has the arrow keys and a finger drags. -->
	<button
		type="button"
		tabindex="-1"
		aria-hidden="true"
		onclick={() => page(direction)}
		class={cn(
			'absolute inset-y-0 grid w-6 cursor-pointer place-items-center text-ink-muted hover:text-ink touch:hidden',
			direction === 1 ? 'right-0' : 'left-0'
		)}
	>
		<Icon size="0.875rem" weight="light" />
	</button>
{/snippet}

<Tabs.Root bind:value={() => current, (next) => (value = next)} class={className}>
	<!-- The line is here and not on the list, whose ends fade while it scrolls. -->
	<div class="relative border-b border-line">
		<Tabs.List
			bind:ref={list}
			aria-label={label}
			onscroll={measureEnds}
			style={scrolls
				? `--fade-start: ${more.start ? FADE : 0}px; --fade-end: ${more.end ? FADE : 0}px`
				: undefined}
			class={cn(
				'relative',
				variant === 'split' ? 'grid auto-cols-fr grid-flow-col' : 'flex gap-5',
				scrolls &&
					'[scrollbar-width:none] overflow-x-auto [mask-image:linear-gradient(to_right,transparent_calc(var(--fade-start)*0.45),black_var(--fade-start),black_calc(100%-var(--fade-end)),transparent_calc(100%-var(--fade-end)*0.45))]',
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
						variant === 'split' ? 'h-11' : 'shrink-0 pt-3.5 pb-2.5 whitespace-nowrap',
						scrolls && 'focus-visible:-outline-offset-2'
					)}
				>
					{#snippet child({ props })}
						<button {...props} tabindex={item.value === tabStop ? 0 : -1}>
							{item.label}
							{#if item.badge !== undefined}
								<span class="ml-1.5 text-xs text-ink-muted tabular-nums">
									{item.badge}
								</span>
							{/if}
						</button>
					{/snippet}
				</Tabs.Trigger>
			{/each}
		</Tabs.List>
		{#if scrolls && more.start}{@render pager(-1)}{/if}
		{#if scrolls && more.end}{@render pager(1)}{/if}
	</div>
	{@render children()}
</Tabs.Root>
