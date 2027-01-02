<script lang="ts" module>
	import type { Component, Snippet } from 'svelte';
	import type { IconProps } from './types.js';

	/** What `Tabs` and `LinkTabs` put on the strip and on each item of it. */
	export interface TabStripParts {
		/** For the strip, which holds the marker and the items as its own children. */
		class: string;
		style: string | undefined;
		onscroll: () => void;
		/** Whether the strip is a scroll container. */
		scrolls: boolean;
		marker: Snippet;
		/** Whether the items that have an icon are without their label now. */
		iconic: boolean;
		/** For each item, which says `data-state="active"` or `"inactive"`. */
		itemClass: (hasIcon: boolean) => string;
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
	import TabLabel from './TabLabel.svelte';

	interface Props {
		/** The element that `children` draws with the parts. */
		strip: HTMLElement | null;
		/** What the strip shows, so that it is measured anew when that changes. */
		items: { label: string; icon?: Component<IconProps>; badge?: string | number }[];
		variant: 'split' | 'inline';
		iconOnly: boolean | 'narrow';
		listClass?: string;
		children: Snippet<[TabStripParts]>;
	}

	let { strip: list, items, variant, iconOnly, listClass, children }: Props = $props();

	const icons = $derived(items.some((item) => item.icon));
	const measured = $derived(iconOnly === 'narrow' && icons);

	// A copy of the strip with every label, which is never seen. It is the same whichever form the
	// strip is in, so that the answer can't change the question and swing between the two.
	let ruler = $state<HTMLElement>();
	let cramped = $state(false);

	function measure() {
		const copy = ruler;
		const box = copy?.parentElement;
		// A hidden strip has no sizes.
		if (!copy || !box?.clientWidth) return;
		const { marginLeft, marginRight } = getComputedStyle(copy);
		const room = box.clientWidth - parseFloat(marginLeft) - parseFloat(marginRight);
		// The first is for a `listClass` that caps the width, the second for one without a cap.
		cramped = copy.scrollWidth > copy.clientWidth || copy.offsetWidth > Math.ceil(room);
	}

	// Changed items are measured here, before the browser reports their new sizes.
	$effect(() => {
		for (const { label, icon, badge } of items) void [label, icon, badge];
		measure();
	});

	$effect(() => {
		const copy = ruler;
		const box = copy?.parentElement;
		if (!copy || !box) return;
		let frame = 0;
		const observer = new ResizeObserver((entries) => {
			if (entries.some((entry) => entry.target === box)) measure();
			// The copy alone, as when a font arrives, is as deep in the page as the tabs that the
			// answer resizes, which the browser reports as a loop.
			else frame = requestAnimationFrame(measure);
		});
		observer.observe(box);
		observer.observe(copy);
		return () => {
			observer.disconnect();
			cancelAnimationFrame(frame);
		};
	});

	const iconic = $derived(icons && (iconOnly === true || (measured && cramped)));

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
		// A tab is another element once `TabTip` puts its tooltip around it or takes it away.
		void iconOnly;
		for (const { icon } of items) void icon;
		const observer = new ResizeObserver(() => {
			overflowing = strip.scrollWidth > strip.clientWidth;
			measureEnds();
		});
		// Not the marker, which is resized in answer to the items and would have the browser report a
		// loop.
		for (const element of [strip, ...strip.querySelectorAll(':scope > :not([data-marker])')]) {
			observer.observe(element);
		}
		return () => observer.disconnect();
	});
	const scrolls = $derived(variant === 'inline' && overflowing);
	// The strip can be scrolled only once it is a scroll container.
	$effect(() => {
		if (scrolls) marker.reveal();
	});

	function stripClass(bare: boolean, ...more: (string | false | undefined)[]) {
		// Seven icon tabs at a finger's width fit a phone of 360 px with this gap.
		const gap = bare ? 'flex gap-1.5' : 'flex gap-5';
		return cn(
			'relative',
			variant === 'split' ? 'grid auto-cols-fr grid-flow-col' : gap,
			...more,
			listClass
		);
	}

	function itemClass(hasIcon: boolean, bare: boolean, ...more: string[]) {
		return cn(
			'min-h-[var(--touch-size,auto)] border-b-2 border-transparent text-sm text-ink-muted transition-[color] data-[state=active]:text-ink',
			// Until the marker is measured, as on a server, the tab draws its own line.
			!marker.box && 'data-[state=active]:border-accent',
			// As wide as a finger at least. A `min-width` would let a long label shrink below its words.
			'before:block before:w-[var(--touch-size,0px)]',
			variant === 'split' ? 'h-11' : 'shrink-0 pt-3.5 pb-2.5 whitespace-nowrap',
			// Among icons, a tab is wider than its icon to point at, and one that keeps its label
			// is set off from them.
			bare && 'relative',
			bare &&
				variant === 'inline' &&
				(hasIcon ? 'before:w-[max(--spacing(8),var(--touch-size,0px))]' : 'px-1.5'),
			scrolls && 'focus-visible:-outline-offset-2',
			...more
		);
	}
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
<!-- With the measured copy, a column that takes none of its content's width as its least. -->
<div class={cn('relative border-b border-line', measured && 'grid grid-cols-[minmax(0,1fr)]')}>
	{@render children({
		class: stripClass(
			iconic,
			scrolls &&
				'[scrollbar-width:none] overflow-x-auto [mask-image:linear-gradient(to_right,transparent_calc(var(--fade-start)*0.45),black_var(--fade-start),black_calc(100%-var(--fade-end)),transparent_calc(100%-var(--fade-end)*0.45))]'
		),
		style: scrolls
			? `--fade-start: ${more.start ? FADE : 0}px; --fade-end: ${more.end ? FADE : 0}px`
			: undefined,
		onscroll: measureEnds,
		scrolls,
		marker: line,
		iconic,
		itemClass: (hasIcon) => itemClass(hasIcon, iconic),
		reveal: marker.reveal
	})}
	{#if measured}
		<!-- Without a height, but its width counts where the strip is as wide as its content. -->
		<div aria-hidden="true" inert class="invisible h-0 overflow-hidden">
			<div bind:this={ruler} class={cn(stripClass(false), 'w-max')}>
				{#each items as item, index (index)}
					<span class={itemClass(!!item.icon, false, 'whitespace-nowrap')}>
						<TabLabel icon={item.icon} label={item.label} badge={item.badge} ghost />
					</span>
				{/each}
			</div>
		</div>
	{/if}
	{#if scrolls && more.start}{@render pager(-1)}{/if}
	{#if scrolls && more.end}{@render pager(1)}{/if}
</div>
