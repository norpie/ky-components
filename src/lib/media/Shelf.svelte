<script lang="ts">
	import CaretLeftIcon from 'phosphor-svelte/lib/CaretLeftIcon';
	import CaretRightIcon from 'phosphor-svelte/lib/CaretRightIcon';
	import { tick, untrack, type Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../cn.js';
	import IconButton from '../IconButton.svelte';
	import { keyed, locate, rendered, trackFocus, type Focused, type Key } from './windowing.js';

	interface Props extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
		/** The heading, which also names the list. */
		title: string;
		/** The heading's level. */
		as?: 'h2' | 'h3' | 'h4';
		/** Where the whole list is: linked from the heading and at the end of its row. */
		href?: string;
		hrefLabel?: string;
		/** At the end of the heading's row, before the link. */
		actions?: Snippet;
		/** How many items there are. */
		count: number;
		/** Draws the item at an index, such as a `MediaCard`. */
		item: Snippet<[number]>;
		/**
		 * What an item is known by while the list changes, unique among all of them. An item that gives
		 * `undefined`, as one that isn't loaded yet may, is known by its index.
		 */
		key?: (index: number) => Key | undefined;
		/** A CSS length, such as `12rem` or `40vw`, but no percentage. */
		itemWidth?: string;
		/** `itemWidth` below the `md` breakpoint. */
		itemWidthPhone?: string;
		/** A CSS length between items. */
		gap?: string;
		/**
		 * A CSS length of room at both ends. Give the shelf the page's full width and the page's
		 * padding here: the items then run off the edge but line up with the page at rest.
		 */
		inset?: string;
		/**
		 * How far the row is scrolled, in pixels from its start. Bind to keep it, as for a return to
		 * the page: a value given at first is applied before anything shows.
		 */
		position?: number;
		/** The first and last item in the DOM near the view, for loading them. */
		onrange?: (first: number, last: number) => void;
	}

	let {
		title,
		as = 'h2',
		href,
		hrefLabel = 'See all',
		actions,
		count,
		item,
		key,
		itemWidth,
		itemWidthPhone,
		gap = 'calc(var(--spacing) * 4)',
		inset = '0px',
		position = $bindable(0),
		onrange,
		class: className,
		...rest
	}: Props = $props();

	const headingId = $props.id();

	let scroller = $state<HTMLElement>();
	let list = $state<HTMLElement>();
	/** The items in view, from `from` up to but not `to`. Unmeasured, a first handful. */
	let from = $state(0);
	let to = $state(12);
	let focusedAt = $state<Focused>();
	let atStart = $state(true);
	let atEnd = $state(true);
	/** The tallest the list has been, so that the page doesn't move as items come and go. */
	let height = $state(0);
	let step = 0;
	/** Where the scroller last said it was. */
	let at = 0;

	const keyOf = (index: number) => keyed(key, index);
	const focused = $derived(locate(count, keyOf, focusedAt));
	const indices = $derived(rendered(count, from, to, focused));
	const overflows = $derived(!(atStart && atEnd));

	function measure(offset: number | undefined = undefined) {
		if (!scroller || !list) return;
		const style = getComputedStyle(list);
		const first = list.firstElementChild;
		// Not `offsetWidth`: a rounded step is items out after thousands of them.
		const next = first
			? parseFloat(getComputedStyle(first).width) + parseFloat(style.columnGap || '0')
			: step;
		if (!next) return;
		if (next !== step) height = 0;
		step = next;
		const start = offset ?? Math.abs(scroller.scrollLeft);
		const width = scroller.clientWidth;
		const padding = parseFloat(style.paddingInlineStart);
		const visible = Math.ceil(width / step);
		const spare = Math.max(2, visible);
		const index = Math.max(0, Math.min(count - 1, Math.floor((start - padding) / step)));
		from = Math.max(0, index - spare);
		to = Math.min(count, index + visible + 1 + spare);
		atStart = start <= 1;
		atEnd = start + width >= scroller.scrollWidth - 1;
		height = Math.max(height, list.offsetHeight);
	}

	function scrolled() {
		at = Math.abs(scroller!.scrollLeft);
		position = at;
		measure();
	}

	const rtl = () => getComputedStyle(scroller!).direction === 'rtl';

	// A position written from outside. The items there are drawn first, since the scroller snaps to
	// the items there are.
	$effect(() => {
		const wanted = position;
		if (!count || !scroller || wanted === at) return;
		untrack(() => {
			measure(wanted);
			tick().then(() => {
				if (!scroller || position !== wanted) return;
				scroller.scrollTo({ left: rtl() ? -wanted : wanted, behavior: 'instant' });
				scrolled();
			});
		});
	});

	/** Each item's height, so that one that changes while drawn drops the kept height. */
	const heights = new WeakMap<Element, number>();
	let items: ResizeObserver | undefined;

	function watch(node: HTMLElement) {
		items ??= new ResizeObserver((entries) => {
			let changed = false;
			for (const { target } of entries) {
				const next = (target as HTMLElement).offsetHeight;
				const was = heights.get(target);
				if (was !== undefined && was !== next) changed = true;
				heights.set(target, next);
			}
			if (!changed) return;
			height = 0;
			tick().then(() => measure());
		});
		items.observe(node);
		return () => items?.unobserve(node);
	}

	$effect(() => {
		if (!scroller || !list) return;
		const observer = new ResizeObserver(() => measure());
		observer.observe(scroller);
		observer.observe(list);
		return () => observer.disconnect();
	});

	// After the DOM has the new sizes.
	$effect(() => {
		void [count, itemWidth, itemWidthPhone, gap, inset];
		untrack(() => measure());
	});

	$effect(() => {
		if (count === 0) return;
		const first = Math.min(from, count - 1);
		const last = Math.min(to, count) - 1;
		untrack(() => onrange?.(first, last));
	});

	function page(direction: -1 | 1) {
		if (!scroller || !list || !step) return;
		const room = scroller.clientWidth - 2 * parseFloat(getComputedStyle(list).paddingInlineStart);
		const distance = Math.max(1, Math.floor(room / step)) * step;
		const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
		scroller.scrollBy({
			left: direction * (rtl() ? -1 : 1) * distance,
			behavior: still ? 'auto' : 'smooth'
		});
	}

	const focus = trackFocus(
		(index) => (focusedAt = index === undefined ? undefined : { index, key: keyOf(index) })
	);

	// The browser leaves an item that is only partly in view where it is.
	function reveal(event: FocusEvent) {
		const target = event.target as HTMLElement;
		const entry = target.closest('li');
		// A `TvScreen` scrolls to what it focuses.
		if (!entry || !scroller || !target.matches(':focus-visible') || entry.closest('[data-tv]')) {
			return;
		}
		const box = scroller.getBoundingClientRect();
		const own = entry.getBoundingClientRect();
		if (own.left >= box.left - 1 && own.right <= box.right + 1) return;
		entry.scrollIntoView({ block: 'nearest', inline: 'start' });
	}
</script>

<!--
@component
A row that scrolls sideways, under a heading. Only the items near the view are in the DOM, so it
can hold thousands. The arrows show where the pointer is fine and there is something to scroll to;
they need a `TooltipProvider`, as every `IconButton` does.
-->

<section aria-labelledby={headingId} {...rest} class={cn('min-w-0', className)}>
	<div class="flex min-h-9 items-center gap-3 pb-1" style:padding-inline={inset}>
		<svelte:element
			this={as}
			id={headingId}
			class="min-w-0 flex-1 truncate text-lg font-semibold text-ink"
		>
			{#if href !== undefined}
				<!-- "See all" is the Tab stop, since it goes to the same place. -->
				<a
					{href}
					tabindex="-1"
					class="rounded-control hover:underline touch:inline-flex touch:min-h-touch touch:items-center"
				>
					{title}
				</a>
			{:else}
				{title}
			{/if}
		</svelte:element>
		{#if actions}
			<div class="flex shrink-0 items-center gap-3">
				{@render actions()}
			</div>
		{/if}
		{#if href !== undefined}
			<a
				{href}
				aria-describedby={headingId}
				class="shrink-0 rounded-control text-sm text-ink-muted hover:text-ink hover:underline touch:inline-flex touch:min-h-touch touch:items-center"
			>
				{hrefLabel}
			</a>
		{/if}
		{#if overflows}
			<div class="flex shrink-0 gap-1 in-data-tv:hidden pointer-coarse:hidden">
				<IconButton
					label="Scroll back"
					icon={CaretLeftIcon}
					tooltipSide="right"
					size="md"
					round
					aria-disabled={atStart}
					onclick={() => !atStart && page(-1)}
				/>
				<IconButton
					label="Scroll forward"
					icon={CaretRightIcon}
					tooltipSide="right"
					size="md"
					round
					aria-disabled={atEnd}
					onclick={() => !atEnd && page(1)}
				/>
			</div>
		{/if}
	</div>
	<!-- The room around the list is for the focus ring, which the scroller would cut off. -->
	<div
		bind:this={scroller}
		onscroll={scrolled}
		class="snap-x snap-proximity [scrollbar-width:none] overflow-x-auto overflow-y-hidden overscroll-x-contain py-1 [--shelf-room:var(--spacing)] in-data-tv:pt-3 in-data-tv:pb-9 in-data-tv:[--shelf-room:calc(var(--spacing)*2.5)]"
		style:margin-inline="calc(-1 * max(0px, var(--shelf-room) - {inset}))"
		style:scroll-padding-inline="max({inset}, var(--shelf-room)) max({inset}, var(--spacing) * 2.5)"
	>
		<!-- The end has more room, for the ring of a menu that reaches past the last card. -->
		<ul
			bind:this={list}
			role="list"
			aria-labelledby={headingId}
			data-tv-row
			class="flex w-max items-start gap-(--shelf-gap) [--shelf-item:var(--shelf-wide)] max-md:[--shelf-item:var(--shelf-phone)]"
			style:--shelf-wide={itemWidth ?? 'calc(var(--spacing) * 36)'}
			style:--shelf-phone={itemWidthPhone ?? itemWidth ?? 'calc(var(--spacing) * 28)'}
			style:--shelf-gap={gap}
			style:padding-inline-start="max({inset}, var(--shelf-room))"
			style:padding-inline-end="max({inset}, var(--spacing) * 2.5)"
			style:min-width="calc({count} * (var(--shelf-item) + var(--shelf-gap)) - var(--shelf-gap) + max({inset},
			var(--shelf-room)) + max({inset}, var(--spacing) * 2.5))"
			style:min-height={height ? `${height}px` : undefined}
			{...focus}
			onfocusin={(event) => {
				focus.onfocusin(event);
				reveal(event);
			}}
		>
			{#each indices as index, i (keyOf(index))}
				{@const skipped = index - (i === 0 ? 0 : indices[i - 1] + 1)}
				<li
					data-index={index}
					aria-setsize={count}
					aria-posinset={index + 1}
					class="w-(--shelf-item) shrink-0 snap-start"
					style:margin-inline-start={skipped
						? `calc(${skipped} * (var(--shelf-item) + var(--shelf-gap)))`
						: undefined}
					{@attach watch}
				>
					{@render item(index)}
				</li>
			{/each}
		</ul>
	</div>
</section>
