<script lang="ts">
	import { tick, untrack, type Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../cn.js';
	import { keyed, locate, rendered, trackFocus, type Focused, type Key } from './windowing.js';

	interface Props extends HTMLAttributes<HTMLDivElement> {
		/** How many items there are. */
		count: number;
		/** Draws the item at an index, or a placeholder for one that isn't loaded yet. */
		item: Snippet<[number]>;
		/**
		 * What an item is known by while the list changes, unique among all of them. An item that gives
		 * `undefined`, as one that isn't loaded yet may, is known by its index.
		 */
		key?: (index: number) => Key | undefined;
		/** A fixed number of columns, in place of `minItemWidth`. */
		columns?: number;
		/** A CSS length: as many columns as fit, each at least this wide. */
		minItemWidth?: string;
		/** A CSS length between columns. */
		gap?: string;
		/** A CSS length between rows. */
		rowGap?: string;
		/**
		 * The height of every row in pixels, or a function that gives it from the column's width and
		 * from `--spacing` in pixels, for the parts that aren't as wide as the column. An item taller
		 * than this overlaps the one below.
		 */
		rowHeight: number | ((columnWidth: number, spacing: number) => number);
		/** The first and last item in the DOM, for loading them. */
		onrange?: (first: number, last: number) => void;
		/**
		 * The first and last item of the top row in view, such as for a `JumpBar`. After
		 * `scrollToIndex`, and until the list scrolls or changes size, `rowEnd` is the item jumped to,
		 * which may share its row with later ones or be below the top near the end.
		 */
		onview?: (first: number, rowEnd: number) => void;
		/** The accessible name of the list. */
		label?: string;
	}

	let {
		count,
		item,
		key,
		columns,
		minItemWidth = 'calc(var(--spacing) * 32)',
		gap = 'calc(var(--spacing) * 4)',
		rowGap = 'calc(var(--spacing) * 6)',
		rowHeight,
		onrange,
		onview,
		label,
		class: className,
		style,
		...rest
	}: Props = $props();

	let root = $state<HTMLElement>();
	let list = $state<HTMLElement>();
	/** As wide as 25 steps of `--spacing`. */
	let ruler = $state<HTMLElement>();
	let spacing = 0;
	let cols = $state(0);
	let between = $state(0);
	let row = $state(0);
	/** The rows to draw, from `from` up to but not `to`. */
	let from = $state(0);
	let to = $state(0);
	let focusedAt = $state<Focused>();
	/** Where `scrollToIndex` went, and where that left the view. */
	let aimed: { index: number; top: number } | undefined;
	/**
	 * The place a change of size keeps: an item, how far into its row in rows, and where that left
	 * the view. The next change reuses it, so that a window dragged narrow and back doesn't creep.
	 */
	let held: { index: number; part: number; top: number } | undefined;
	let told = '';
	/** The item at the top at the last scroll, and what scrolled then. */
	let place: (NonNullable<typeof held> & { box: HTMLElement | undefined }) | undefined;

	const keyOf = (index: number) => keyed(key, index);
	const focused = $derived(locate(count, keyOf, focusedAt));
	const rows = $derived(cols ? Math.ceil(count / cols) : 0);
	const indices = $derived(row ? rendered(count, from * cols, to * cols, focused) : []);

	function ancestors(): HTMLElement[] {
		const found = [];
		for (let node = root!.parentElement; node; node = node.parentElement) {
			if (node === document.body || node === document.documentElement) break;
			found.push(node);
		}
		return found;
	}

	/** Also of a box that a host has locked part of the way down, with `overflow: hidden`. */
	const scrolls = (node: Element) =>
		node.scrollTop > 0 || /auto|scroll|overlay/.test(getComputedStyle(node).overflowY);

	/** The nearest ancestor that scrolls, unless the window does. */
	function scroller(): HTMLElement | undefined {
		return ancestors().find((node) => scrolls(node) && node.scrollHeight > node.clientHeight);
	}

	/**
	 * How far the view's top is below the list's, and how tall the view is: the window, cut down by
	 * every ancestor that clips.
	 */
	function view() {
		let top = 0;
		let bottom = window.innerHeight;
		for (const node of ancestors()) {
			if (!node.clientHeight || getComputedStyle(node).overflowY === 'visible') continue;
			const edge = node.getBoundingClientRect().top + node.clientTop;
			top = Math.max(top, edge);
			bottom = Math.min(bottom, edge + node.clientHeight);
		}
		return { top: top - list!.getBoundingClientRect().top, height: Math.max(0, bottom - top) };
	}

	/** The room at the top of the view that something else covers, such as a sticky toolbar. */
	const margin = () => parseFloat(getComputedStyle(root!).scrollMarginTop) || 0;

	function scrolled() {
		if (!list || !row) return;
		const { top, height } = view();
		const step = row + between;
		const spare = Math.max(2, Math.ceil(height / step / 2));
		const start = Math.min(Math.max(0, Math.floor((top + between) / step)), Math.max(0, rows - 1));
		const end = Math.min(rows, Math.max(0, Math.ceil((top + height) / step)));
		from = Math.min(rows, Math.max(0, start - spare));
		to = Math.min(rows, end + spare);
		if (aimed && Math.abs(aimed.top - top) > 1) aimed = undefined;
		if (held && Math.abs(held.top - top) > 1) held = undefined;
		if (!count) return;
		// A pixel of give, since a scroll position is rounded.
		const at = top + margin();
		// A change of what scrolls moves the list before it is measured: the place from before stays.
		const box = ancestors().find(scrolls);
		if (!place || place.box === box) {
			const above = Math.floor((at + 1) / step);
			place = { index: above * cols, part: at / step - above, top, box };
		}
		const seen = Math.floor((at + between + 1) / step);
		const first = Math.min(Math.max(0, seen), rows - 1) * cols;
		const rowEnd = aimed?.index ?? Math.min(count, first + cols) - 1;
		if (told === `${first} ${rowEnd}`) return;
		told = `${first} ${rowEnd}`;
		untrack(() => onview?.(first, rowEnd));
	}

	function measure() {
		if (!root || !list || !ruler) return;
		spacing = parseFloat(getComputedStyle(ruler).width) / 25;
		const tracks = getComputedStyle(root).gridTemplateColumns.split(' ');
		const width = parseFloat(tracks[0]);
		if (!Number.isFinite(width)) return;
		// Layout rounds down to 64ths of a pixel, which over hundreds of rows adds up to whole pixels.
		const laid = (length: number) => Math.floor(length * 64) / 64;
		const height = laid(typeof rowHeight === 'number' ? rowHeight : rowHeight(width, spacing));
		const space = laid(parseFloat(getComputedStyle(list).rowGap) || 0);
		// Rows of another height or length move every item, so the one at the top is scrolled back to.
		let keep: typeof held;
		if (place && place.box !== ancestors().find(scrolls)) {
			// Likewise when something else starts to scroll, as a box that only does so when wide.
			if (place.top > 0 && place.index < count) keep = place;
			place = undefined;
			aimed = undefined;
		} else if (cols && row && (height + space !== row + between || tracks.length !== cols)) {
			aimed = undefined;
			const { top } = view();
			if (top > 0) {
				const step = row + between;
				const at = top + margin();
				const above = Math.floor((at + 1) / step);
				keep = held ?? { index: above * cols, part: at / step - above, top };
				held = keep;
			}
		}
		cols = tracks.length;
		between = space;
		row = height;
		if (keep) {
			const kept = keep;
			tick().then(() => restore(kept));
		} else scrolled();
	}

	function restore(kept: NonNullable<typeof held>) {
		if (!list) return;
		const at = (Math.floor(kept.index / cols) + kept.part) * (row + between);
		(scroller() ?? window).scrollBy({ top: at - margin() - view().top, behavior: 'instant' });
		held = { ...kept, top: view().top };
		scrolled();
	}

	/**
	 * Puts an item's row at the top of the view, below the `scroll-margin-top` that `class` may give
	 * the grid.
	 */
	export function scrollToIndex(index: number) {
		if (!list || !row) return;
		const target = Math.min(Math.max(0, index), count - 1);
		const box = scroller();
		let edge = box ? box.getBoundingClientRect().top + box.clientTop : 0;
		// Of a box that is partly above the window, the window's top is what shows.
		if (box && edge < 0 && edge + box.clientHeight > 0) edge = 0;
		const rowTop = Math.floor(target / cols) * (row + between);
		const by = list.getBoundingClientRect().top + rowTop - edge - margin();
		(box ?? window).scrollBy({ top: by, behavior: 'instant' });
		aimed = { index: target, top: view().top };
		held = undefined;
		scrolled();
	}

	$effect(() => {
		if (!root || !list || !ruler) return;
		// Caught on the way down, so whichever ancestor scrolls, now or after a change of layout.
		const options = { passive: true, capture: true };
		document.addEventListener('scroll', scrolled, options);
		window.addEventListener('resize', scrolled);
		const observer = new ResizeObserver(() => untrack(measure));
		for (const node of [root, ruler, ...ancestors()]) observer.observe(node);
		return () => {
			document.removeEventListener('scroll', scrolled, options);
			window.removeEventListener('resize', scrolled);
			observer.disconnect();
		};
	});

	// After the DOM has the new sizes.
	$effect(() => {
		void [count, columns, minItemWidth, gap, rowGap, rowHeight];
		untrack(measure);
	});

	$effect(() => {
		const start = from * cols;
		const end = Math.min(count, to * cols) - 1;
		if (end < start) return;
		untrack(() => onrange?.(start, end));
	});

	const focus = trackFocus(
		(index) => (focusedAt = index === undefined ? undefined : { index, key: keyOf(index) })
	);
</script>

<!--
@component
A grid of thousands of items, all of one height, with only those near the view in the DOM. It
follows whichever ancestor scrolls, or else the window. `scrollToIndex(index)` jumps to an item,
through `bind:this`. Rendered on a server it is empty, since its columns have to be measured.
-->

<!-- The browser's scroll anchoring would fight the grid's own keeping of the place. -->
<div
	{...rest}
	bind:this={root}
	class={cn('relative grid min-w-0 [overflow-anchor:none]', className)}
	{style}
	style:grid-template-columns={columns
		? `repeat(${columns}, minmax(0, 1fr))`
		: `repeat(auto-fill, minmax(min(${minItemWidth}, 100%), 1fr))`}
	style:column-gap={gap}
>
	<span
		bind:this={ruler}
		aria-hidden="true"
		class="invisible absolute top-0 left-0 h-0 w-25"
	></span>
	<ul
		bind:this={list}
		role="list"
		aria-label={label}
		data-tv-grid
		class="col-span-full grid grid-cols-subgrid content-start"
		style:row-gap={rowGap}
		style:grid-auto-rows="{row}px"
		style:height="{Math.max(0, rows * (row + between) - between)}px"
		{...focus}
	>
		{#each indices as index (keyOf(index))}
			<li
				data-index={index}
				aria-setsize={count}
				aria-posinset={index + 1}
				class="min-w-0"
				style:grid-row-start={Math.floor(index / cols) + 1}
				style:grid-column-start={(index % cols) + 1}
			>
				{@render item(index)}
			</li>
		{/each}
	</ul>
</div>
