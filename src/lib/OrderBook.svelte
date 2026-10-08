<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';
	import type { BookLevel, BookSide } from './types.js';

	interface Props {
		/** Best first, as are `bids`. */
		asks: BookLevel[];
		bids: BookLevel[];
		formatPrice: (price: number) => string;
		formatAmount: (amount: number) => string;
		priceLabel?: string;
		amountLabel?: string;
		totalLabel?: string;
		/** The row between the two sides: the spread, a last or mark price. */
		middle: Snippet;
		/** Picking a level. An ask picks `buy`. Without it the rows are not buttons. */
		onselect?: (side: BookSide, level: BookLevel) => void;
		class?: string;
	}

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

	function cumulative(levels: BookLevel[]) {
		let running = 0;
		return levels.map((level) => {
			running += level.amount;
			return { ...level, total: running };
		});
	}

	let askLevels = $derived(cumulative(asks));
	let bidLevels = $derived(cumulative(bids));
	let deepestAsk = $derived(askLevels.at(-1)?.total || 1);
	let deepestBid = $derived(bidLevels.at(-1)?.total || 1);

	// Best ask sits next to the spread, as it does on every book a member has seen.
	let askRows = $derived([...askLevels].reverse());

	// The book is deeper than its box, and the rows either side of the spread are the ones
	// being read. Centred once, so a host refreshing the levels does not undo a scroll.
	// Arithmetic rather than `scrollIntoView`, which would also scroll every scrollable ancestor.
	let scroller = $state<HTMLElement | null>(null);
	let middleRow = $state<HTMLElement | null>(null);
	let centred = false;

	$effect(() => {
		if (centred || !scroller || !middleRow) return;
		scroller.scrollTop =
			middleRow.offsetTop + middleRow.offsetHeight / 2 - scroller.clientHeight / 2;
		centred = true;
	});

	const row =
		"relative grid h-7 w-full grid-cols-[1.3fr_0.85fr_0.85fr] items-center gap-2 overflow-hidden px-3.5 text-left font-mono text-2xs tabular-nums before:absolute before:top-0.5 before:right-0 before:bottom-0.5 before:w-[var(--depth)] before:opacity-65 before:content-['']";
</script>

{#snippet cells(entry: BookLevel & { total: number })}
	<span class="relative z-1 flex min-w-0 items-center gap-1.5">
		{formatPrice(entry.price)}
		{#if entry.tag}
			<span class="truncate rounded-soft bg-surface-strong px-1 text-ink-muted">{entry.tag}</span>
		{/if}
	</span>
	<span class="relative z-1 text-right">{formatAmount(entry.amount)}</span>
	<span class="relative z-1 text-right">{formatAmount(entry.total)}</span>
{/snippet}

{#snippet level(
	entry: BookLevel & { total: number },
	side: BookSide,
	deepest: number,
	tone: string
)}
	{#if onselect}
		<button
			class={cn(row, tone, 'hover:bg-surface-strong')}
			style="--depth: {(entry.total / deepest) * 100}%"
			onclick={() => onselect(side, entry)}
		>
			{@render cells(entry)}
		</button>
	{:else}
		<div class={cn(row, tone)} style="--depth: {(entry.total / deepest) * 100}%">
			{@render cells(entry)}
		</div>
	{/if}
{/snippet}

<div class={cn('flex min-h-0 flex-col', className)}>
	<div
		class="grid h-8 shrink-0 grid-cols-[1.3fr_0.85fr_0.85fr] items-center gap-2 px-3.5 font-mono text-2xs text-ink-muted"
	>
		<span>{priceLabel}</span>
		<span class="text-right">{amountLabel}</span>
		<span class="text-right">{totalLabel}</span>
	</div>
	<div bind:this={scroller} class="relative min-h-0 flex-1 overflow-auto">
		<div class="grid">
			{#each askRows as entry, index (index)}
				{@render level(entry, 'buy', deepestAsk, 'text-red before:bg-red-soft')}
			{/each}
		</div>
		<div
			bind:this={middleRow}
			class="flex h-9.25 items-center justify-between gap-2 border-y border-line px-3.5 font-mono text-2xs text-ink-muted tabular-nums"
		>
			{@render middle()}
		</div>
		<div class="grid">
			{#each bidLevels as entry, index (index)}
				{@render level(entry, 'sell', deepestBid, 'text-green before:bg-green-soft')}
			{/each}
		</div>
	</div>
</div>
