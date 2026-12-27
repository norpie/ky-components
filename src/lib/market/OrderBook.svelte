<script lang="ts" generics="P extends number | bigint = number, A extends number | bigint = P">
	import { tick, type Snippet } from 'svelte';
	import { cn } from '../cn.js';
	import type { BookLevel, BookSide } from './types.js';

	type Props = {
		/** Best first, as are `bids`. */
		asks: BookLevel<P, A>[];
		bids: BookLevel<P, A>[];
		formatPrice: (price: P) => string;
		/** Formats an amount and a running total alike. */
		formatAmount: (amount: A) => string;
		priceLabel?: string;
		amountLabel?: string;
		totalLabel?: string;
		/** The row between the two sides: the spread, a last or mark price. */
		middle: Snippet;
		/** Picking a level. An ask picks `buy`. Without it the rows are not buttons. */
		onselect?: (side: BookSide, level: BookLevel<P, A>) => void;
		class?: string;
	};

	let {
		asks,
		bids,
		formatPrice,
		formatAmount,
		priceLabel = 'Price',
		amountLabel = 'Amount',
		totalLabel = 'Total',
		middle,
		onselect,
		class: className
	}: Props = $props();

	type Total = BookLevel<P, A> & { total: A };

	function add(a: number | bigint, b: number | bigint): number | bigint {
		return typeof a === 'bigint' && typeof b === 'bigint' ? a + b : Number(a) + Number(b);
	}

	function cumulative(levels: BookLevel<P, A>[]): Total[] {
		let running: number | bigint | undefined;
		return levels.map((level) => {
			running = running === undefined ? level.amount : add(running, level.amount);
			return { ...level, total: running as A };
		});
	}

	/** Depth bar width as a percentage; a book with nothing in it draws no bars. */
	function depth(total: A, deepest: A | undefined): number {
		if (deepest === undefined) return 0;
		if (typeof total === 'bigint') {
			return deepest === 0n ? 0 : Number((total * 10000n) / (deepest as bigint)) / 100;
		}
		return deepest === 0 ? 0 : ((total as number) / (deepest as number)) * 100;
	}

	type Levels = Record<BookSide, Total[]>;

	let live: Levels = $derived({ buy: cumulative(asks), sell: cumulative(bids) });

	// The levels drawn when a press began. A host refreshing the book between the press and the
	// click would otherwise put another price under the pointer, and that one would be picked.
	let held = $state.raw<Levels>();
	let release: ReturnType<typeof setTimeout> | undefined;
	let book = $derived(held ?? live);

	function hold() {
		clearTimeout(release);
		held ??= live;
	}

	function letGo() {
		clearTimeout(release);
		held = undefined;
	}

	/** The click follows the release, on a touch screen by as much as 300ms, or never comes. */
	function letGoSoon() {
		if (!held) return;
		clearTimeout(release);
		release = setTimeout(letGo, 400);
	}

	let askLevels = $derived(book.buy);
	let bidLevels = $derived(book.sell);
	let deepestAsk = $derived(askLevels.at(-1)?.total);
	let deepestBid = $derived(bidLevels.at(-1)?.total);

	// Best ask sits next to the spread, as it does on every book a member has seen.
	let askRows = $derived([...askLevels].reverse());

	let scroller = $state<HTMLElement | null>(null);
	let middleRow = $state<HTMLElement | null>(null);
	let scrollerHeight = $state(0);
	let scrollerWidth = $state(0);
	let scrollerOuterWidth = $state(0);

	// The book is deeper than its box, and the rows either side of the spread are the ones
	// being read. Centred once, so a host refreshing the levels does not undo a scroll.
	// Arithmetic rather than `scrollIntoView`, which would also scroll every scrollable ancestor.
	let centred = false;

	$effect(() => {
		if (centred || !scroller || !middleRow || scrollerHeight === 0) return;
		if (askLevels.length + bidLevels.length === 0) return;
		scroller.scrollTop =
			middleRow.offsetTop + middleRow.offsetHeight / 2 - scroller.clientHeight / 2;
		centred = true;
	});

	// A row keeps its place while the levels move through it, so focus has to be handed on for
	// Enter to pick the level that was focused.
	let drawn: Levels | undefined;

	$effect.pre(() => {
		const before = drawn;
		drawn = book;
		const focused = document.activeElement;
		if (!before || !(focused instanceof HTMLElement) || !scroller?.contains(focused)) return;
		const side = focused.dataset.side as BookSide | undefined;
		if (!side) return;

		const rank = Number(focused.dataset.rank);
		const levels = book[side];
		const price = before[side][rank]?.price;
		const moved =
			levels[rank]?.price === price ? rank : levels.findIndex((level) => level.price === price);
		const next = moved === -1 ? Math.min(rank, levels.length - 1) : moved;
		if (next === rank) return;
		void tick().then(() => {
			scroller
				?.querySelector<HTMLElement>(`[data-side='${side}'][data-rank='${next}']`)
				?.focus({ preventScroll: true });
		});
	});

	// Every row and the headings take their columns from one grid, so they line up. The grid's
	// padding is undone and put back by each of them, which lets a row's fill reach the edges.
	const columns = 'col-span-full grid grid-cols-subgrid -mx-3.5 px-3.5';
	const row = cn(
		columns,
		"relative h-7 items-center overflow-hidden text-left font-mono text-xs whitespace-nowrap tabular-nums before:absolute before:top-0.5 before:right-0 before:bottom-0.5 before:w-[var(--depth)] before:opacity-65 before:content-['']"
	);
</script>

<svelte:window
	onpointerupcapture={letGoSoon}
	onkeyupcapture={letGoSoon}
	onpointercancelcapture={letGo}
	onblur={letGo}
/>

{#snippet cells(entry: Total)}
	<span class="relative z-1 flex min-w-0 items-center gap-1.5">
		{formatPrice(entry.price)}
		{#if entry.tag}
			<!-- The column makes room for this width only, and a longer tag uses what is spare. -->
			<span class="flex w-8 grow">
				<span class="truncate rounded-control bg-surface-strong px-1 text-ink-muted">
					{entry.tag}
				</span>
			</span>
		{/if}
	</span>
	<span class="relative z-1 text-right">{formatAmount(entry.amount)}</span>
	<span class="relative z-1 text-right">{formatAmount(entry.total)}</span>
{/snippet}

{#snippet level(entry: Total, side: BookSide, rank: number, deepest: A | undefined, tone: string)}
	{#if onselect}
		<button
			type="button"
			data-side={side}
			data-rank={rank}
			class={cn(row, tone, 'hover:bg-surface-strong')}
			style="--depth: {depth(entry.total, deepest)}%"
			onpointerdown={(event) => {
				if (event.button === 0) hold();
			}}
			onkeydown={(event) => {
				if (event.key === ' ') hold();
			}}
			onclick={() => {
				onselect(side, entry);
				letGo();
			}}
		>
			{@render cells(entry)}
		</button>
	{:else}
		<div class={cn(row, tone)} style="--depth: {depth(entry.total, deepest)}%">
			{@render cells(entry)}
		</div>
	{/if}
{/snippet}

<div class={cn('flex min-h-0 flex-col', className)}>
	<!-- Too wide for its box, the book scrolls sideways here, with its headings. -->
	<div
		class="grid min-h-0 flex-1 grid-cols-[minmax(min-content,1.3fr)_minmax(min-content,0.85fr)_minmax(min-content,0.85fr)] grid-rows-[auto_minmax(0,1fr)] gap-x-2 overflow-x-auto overflow-y-hidden pr-[calc(var(--spacing)*3.5+var(--scrollbar))] pl-3.5"
		style="--scrollbar: {scrollerOuterWidth - scrollerWidth}px"
	>
		<div class={cn(columns, 'h-8 items-center text-2xs text-ink-muted')}>
			<span>{priceLabel}</span>
			<span class="text-right">{amountLabel}</span>
			<span class="text-right">{totalLabel}</span>
		</div>
		<div
			bind:this={scroller}
			bind:clientHeight={scrollerHeight}
			bind:clientWidth={scrollerWidth}
			bind:offsetWidth={scrollerOuterWidth}
			class={cn(
				columns,
				'relative mr-[calc(var(--spacing)*-3.5-var(--scrollbar))] min-h-0 content-start overflow-x-hidden overflow-y-auto'
			)}
		>
			{#each askRows as entry, index (askRows.length - index)}
				{@render level(
					entry,
					'buy',
					askRows.length - index - 1,
					deepestAsk,
					'text-red before:bg-red-soft'
				)}
			{/each}
			<div
				bind:this={middleRow}
				class="col-span-full -mx-3.5 flex h-9.25 items-center justify-between gap-2 border-y border-line px-3.5 font-mono text-xs text-ink-muted tabular-nums"
			>
				{@render middle()}
			</div>
			{#each bidLevels as entry, index (index)}
				{@render level(entry, 'sell', index, deepestBid, 'text-green before:bg-green-soft')}
			{/each}
		</div>
	</div>
</div>
