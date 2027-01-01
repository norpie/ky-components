<script lang="ts" module>
	import type { Snippet } from 'svelte';

	/** What `Tabs` and `LinkTabs` put on the strip and on each item of it. */
	export interface TabStripParts {
		/** For the strip, which holds the marker and the items as its own children. */
		class: string;
		style: string | undefined;
		onscroll: () => void;
		/** Whether the strip is a scroll container. */
		scrolls: boolean;
		marker: Snippet;
		/** For each item, which says `data-state="active"` or `"inactive"`. */
		itemClass: string;
		/** Brings an item that is out of sight or under a fade clear of it. */
		reveal: (item: HTMLElement) => void;
	}
</script>

<script lang="ts">
	import CaretLeftIcon from 'phosphor-svelte/lib/CaretLeftIcon';
	import CaretRightIcon from 'phosphor-svelte/lib/CaretRightIcon';
	import { cn } from './cn.js';
	import { createMarker } from './marker.svelte.js';
	import { motion } from './motion.svelte.js';

	interface Props {
		/** The element that `children` draws with the parts. */
		strip: HTMLElement | null;
		/** What the strip shows, so that it is measured anew when that changes. */
		items: unknown[];
		variant: 'split' | 'inline';
		listClass?: string;
		children: Snippet<[TabStripParts]>;
	}

	let { strip: list, items, variant, listClass, children }: Props = $props();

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

{#snippet line()}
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
{/snippet}

{#snippet pager(direction: 1 | -1)}
	{@const Icon = direction === 1 ? CaretRightIcon : CaretLeftIcon}
	<!-- For a mouse without a sideways wheel. The keyboard has other ways and a finger drags. -->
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

<!-- The line is here and not on the strip, whose ends fade while it scrolls. -->
<div class="relative border-b border-line">
	{@render children({
		class: cn(
			'relative',
			variant === 'split' ? 'grid auto-cols-fr grid-flow-col' : 'flex gap-5',
			scrolls &&
				'[scrollbar-width:none] overflow-x-auto [mask-image:linear-gradient(to_right,transparent_calc(var(--fade-start)*0.45),black_var(--fade-start),black_calc(100%-var(--fade-end)),transparent_calc(100%-var(--fade-end)*0.45))]',
			listClass
		),
		style: scrolls
			? `--fade-start: ${more.start ? FADE : 0}px; --fade-end: ${more.end ? FADE : 0}px`
			: undefined,
		onscroll: measureEnds,
		scrolls,
		marker: line,
		itemClass: cn(
			'min-h-[var(--touch-size,auto)] border-b-2 border-transparent text-sm text-ink-muted transition-[color] data-[state=active]:text-ink',
			// Until the marker is measured, as on a server, the tab draws its own line.
			!marker.box && 'data-[state=active]:border-accent',
			// As wide as a finger at least. A `min-width` would let a long label shrink below its words.
			'before:block before:w-[var(--touch-size,0px)]',
			variant === 'split' ? 'h-11' : 'shrink-0 pt-3.5 pb-2.5 whitespace-nowrap',
			scrolls && 'focus-visible:-outline-offset-2'
		),
		reveal: marker.reveal
	})}
	{#if scrolls && more.start}{@render pager(-1)}{/if}
	{#if scrolls && more.end}{@render pager(1)}{/if}
</div>
