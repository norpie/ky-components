<!-- @component
What rests in an order book, as running totals out from the best price of each side: bids to the
left, asks to the right. A level is read by pointer, finger or keyboard.
-->
<script lang="ts">
	import ChartTip from '../charts/ChartTip.svelte';
	import { labelLeft, labelWidth, nearest, rowWidth } from '../charts/plot.js';
	import { pointerReader, tipAbove } from '../charts/pointer.js';
	import { Reading } from '../charts/reading.svelte.js';
	import Scrub from '../charts/Scrub.svelte';
	import { cn } from '../cn.js';
	import { priceLabels, readableTicks } from './axes.js';
	import {
		cumulative,
		depthAt,
		depthPath,
		depthRange,
		depthStops,
		type DepthStop
	} from './depth.js';
	import { keep } from './keep.js';
	import { fractionOf } from './scale.js';
	import type { BookLevel, DepthChartLabels } from './types.js';

	interface Props {
		/** Best first, in the host's smallest units. */
		bids: BookLevel<bigint>[];
		asks: BookLevel<bigint>[];
		/** The chart's accessible name. */
		label: string;
		formatPrice: (price: bigint) => string;
		formatAmount: (amount: bigint) => string;
		/** A price on the axis, where that differs. `step` is the gap between the axis's prices. */
		formatPriceAxis?: (price: bigint, step: bigint) => string;
		formatAmountAxis?: (amount: bigint, step: bigint) => string;
		/** The smallest step between two prices. */
		tick?: bigint;
		/** Of the plot and its price axis: px, or a CSS length such as a variable a class sets. */
		height?: number | string;
		labels?: Partial<DepthChartLabels>;
		/** Describes the book to a screen reader, instead of its levels, best prices and totals. */
		summary?: string;
		class?: string;
	}

	let {
		bids,
		asks,
		label,
		formatPrice,
		formatAmount,
		formatPriceAxis,
		formatAmountAxis,
		tick = 1n,
		height = 320,
		labels,
		summary,
		class: className
	}: Props = $props();

	const id = $props.id();
	const summaryId = `${id}-summary`;
	/** The width assumed until the plot is measured, as on a server. */
	const ASSUMED = 280;

	let size = $derived(typeof height === 'number' ? `${height}px` : height);

	let words: DepthChartLabels = $derived({
		bids: 'Bids',
		asks: 'Asks',
		noBids: 'No bids',
		noAsks: 'No asks',
		empty: 'No open orders',
		orMore: (price: string) => `${price} or more`,
		orLess: (price: string) => `${price} or less`,
		outside: (count: number) => `${count} ${count === 1 ? 'level' : 'levels'} out of range`,
		...labels
	});
	let priceAxis = $derived(formatPriceAxis ?? ((price: bigint) => formatPrice(price)));
	let amountAxis = $derived(formatAmountAxis ?? ((amount: bigint) => formatAmount(amount)));

	let points = $derived({ bid: cumulative(bids), ask: cumulative(asks) });
	let range = $derived(depthRange(points.bid, points.ask, tick));

	let gridElement = $state<HTMLElement>();
	let plot = $state<HTMLElement>();
	let gridWidth = $state(0);
	let plotWidth = $state(0);
	let plotHeight = $state(0);
	let rowHeight = $state(0);

	/** By side and price, so that new levels don't move it, and gone with the plot it was read on. */
	const reading = new Reading<DepthStop & { plot?: HTMLElement }>();
	let wanted = $derived.by(() => {
		const on = reading.on;
		return on && on.plot === plot && points[on.side].length ? on : undefined;
	});

	// A side is drawn from its best level even where that has left a range that is held.
	function drawnWithin(low: bigint, high: bigint) {
		return {
			bid: points.bid.filter((point) => point.price >= low),
			ask: points.ask.filter((point) => point.price <= high)
		};
	}

	let kept: { low: bigint; high: bigint; top: bigint } | undefined;
	/**
	 * While something is read the price range stays, as long as a level is left in it, and the amount
	 * scale only grows.
	 */
	let scale = $derived.by(() => {
		if (!range) return (kept = undefined);
		const inside = ({ price }: DepthStop | { price: bigint }) =>
			!!kept && price >= kept.low && price <= kept.high;
		const held = wanted && (points.bid.some(inside) || points.ask.some(inside)) ? kept : undefined;
		const { low, high } = held ?? range;
		const drawn = drawnWithin(low, high);
		const bid = drawn.bid.at(-1)?.total ?? 0n;
		const ask = drawn.ask.at(-1)?.total ?? 0n;
		const most = bid > ask ? bid : ask;
		let top = most > 0n ? most + most / 20n : 1n;
		if (held && held.top > top) top = held.top;
		return (kept = { low, high, top });
	});
	let low = $derived(scale?.low ?? 0n);
	let high = $derived(scale?.high ?? 1n);
	let top = $derived(scale?.top ?? 1n);

	const across = (price: bigint) => fractionOf(price, low, high);
	const up = (total: bigint) => fractionOf(total, 0n, top);
	const within = (price: bigint) => price >= low && price <= high;

	// The SVG is 1000 by 1000 and stretched over the plot; everything else is placed in per cent.
	// A best price that has left a held range is drawn on its edge.
	const sx = (price: bigint) => Math.min(Math.max(across(price), 0), 1) * 1000;
	const sy = (total: bigint) => 1000 - up(total) * 1000;

	let drawn = $derived(drawnWithin(low, high));
	let sides = $derived(
		(
			[
				{ side: 'bid', edge: 0, line: 'stroke-green', fill: 'fill-green' },
				{ side: 'ask', edge: 1000, line: 'stroke-red', fill: 'fill-red' }
			] as const
		).map((entry) => ({
			...entry,
			path: depthPath(drawn[entry.side], sx, sy, entry.edge, 1000),
			area: depthPath(drawn[entry.side], sx, sy, entry.edge, 1000, true)
		}))
	);

	let stops = $derived(
		depthStops(
			points.bid.filter((point) => within(point.price)),
			points.ask.filter((point) => within(point.price))
		)
	);
	let outside = $derived(
		[...points.bid, ...points.ask].filter((point) => !within(point.price)).length
	);

	/** The stop the keyboard is on: that of the reading, or the nearest when its level has gone. */
	let index = $derived.by(() => {
		if (!wanted || !stops.length) return null;
		const { side, price } = wanted;
		const exact = stops.findIndex((stop) => stop.side === side && stop.price === price);
		return exact >= 0
			? exact
			: nearest(
					stops.map((stop) => across(stop.price)),
					across(price)
				);
	});

	/** What is read: at its own price even where the level has gone, unless that is off the scale. */
	let read: DepthStop | undefined = $derived(
		wanted && index !== null && !within(wanted.price) ? stops[index] : wanted
	);

	/** The total of each side at a stop: of both where a crossed book's sides overlap. */
	function totals({ side, price }: DepthStop) {
		return (['bid', 'ask'] as const).flatMap((of) => {
			if (!points[of].length) return [];
			const found = of === 'bid' ? depthAt(points.bid, [], price) : depthAt([], points.ask, price);
			// The stop's own side stays with nothing left at its price or better.
			if (!found && of !== side) return [];
			return [{ side: of, price, total: found?.total ?? 0n }];
		});
	}

	const spell = (all: ReturnType<typeof totals>) =>
		all.map((entry) => {
			const bid = entry.side === 'bid';
			return {
				...entry,
				bound: (bid ? words.orMore : words.orLess)(formatPrice(entry.price)),
				name: bid ? words.bids : words.asks
			};
		});

	let rows = $derived(read ? spell(totals(read)) : []);

	// With the focus on it a screen reader may speak every change, so the texts wait for a key.
	let focused = $state(false);
	let visits = $state(0);
	const keptStop = keep<ReturnType<typeof totals>>();
	const keptBook = keep<ReturnType<typeof figures>>();

	function stopText(stop: number): string {
		const on = read && stop === index ? read : stops[stop];
		const place = read ? `${on.side} ${on.price}` : 'rest';
		return spell(keptStop(focused ? `${place} ${visits}` : undefined, () => totals(on)))
			.map(({ bound, name, total }) => `${bound}: ${name} ${formatAmount(total)}`)
			.join(', ');
	}

	// Without a plot its lists are empty: Svelte breaks when one gets new entries in the update that
	// removes it, as when a host empties its data in an effect.
	let amountTicks = $derived.by(() => {
		if (!range) return { step: 1n, ticks: [] };
		const most = Math.max(
			2,
			Math.floor((plotHeight || (typeof height === 'number' ? height : 320) - 30) / 60)
		);
		const { step, values } = readableTicks(0n, top, most, 1n, amountAxis);
		return {
			step,
			ticks: values
				.filter((value) => value > 0n)
				.map((value) => ({ value, text: amountAxis(value, step) }))
		};
	});

	let widest = '';
	/** Holds the amount axis's width, which may not shrink under a reading. */
	let sizer = $derived.by(() => {
		const texts = [amountAxis(top, amountTicks.step), ...amountTicks.ticks.map((t) => t.text)];
		if (read) texts.push(widest);
		return (widest = texts.reduce((a, b) => (labelWidth(b) > labelWidth(a) ? b : a), ''));
	});

	let priceMarks = $derived(
		range ? priceLabels(low, high, rowWidth(plotWidth || ASSUMED, rowHeight), tick, priceAxis) : []
	);

	/** Where the tooltip stands without a pointer: at the highest marker of the stop. */
	let anchor = $derived.by((): { x: number; y: number; above?: number } | undefined => {
		if (reading.pointer) return reading.pointer;
		if (!read || !plot || !plotWidth) return undefined;
		return {
			x: plot.offsetLeft + across(read.price) * plotWidth,
			y: plot.offsetTop + Math.min(...rows.map((row) => 1 - up(row.total))) * plot.offsetHeight
		};
	});

	const reader = pointerReader(
		(event) => {
			if (!stops.length || !plot || !gridElement) return;
			const box = plot.getBoundingClientRect();
			const outer = gridElement.getBoundingClientRect();
			const part = (event.clientX - box.left) / box.width;
			const stop = nearest(
				stops.map((entry) => across(entry.price)),
				part
			);
			reading.point(
				{ ...stops[stop], plot },
				{
					x: event.clientX - outer.left,
					y: event.clientY - outer.top,
					above: tipAbove(event)
				}
			);
		},
		() => reading.leave()
	);

	let whole = $derived({
		bid: points.bid.at(-1)?.total ?? 0n,
		ask: points.ask.at(-1)?.total ?? 0n
	});

	function figures() {
		const of = (side: 'bid' | 'ask') => ({
			best: points[side][0]?.price,
			count: points[side].length,
			total: whole[side]
		});
		return { bid: of('bid'), ask: of('ask') };
	}

	let description = $derived.by(() => {
		if (summary !== undefined) return summary;
		const held = keptBook(focused ? String(visits) : undefined, figures);
		const of = ({ best, count, total }: typeof held.bid, name: string, none: string) =>
			best === undefined
				? `${none}.`
				: `${name}: ${count} ${count === 1 ? 'level' : 'levels'}, best ${formatPrice(best)}, total ${formatAmount(total)}.`;
		return `${of(held.bid, words.bids, words.noBids)} ${of(held.ask, words.asks, words.noAsks)}`;
	});
</script>

<svelte:document onpointerdowncapture={reader.pressOutside} />

<div class={cn('relative min-w-0', className)}>
	<div
		class={cn(
			'flex flex-wrap justify-between gap-x-4 gap-y-1 text-xs text-ink-muted',
			!range && 'invisible'
		)}
	>
		<p class="flex min-w-0 items-center gap-2">
			<span
				aria-hidden="true"
				class="h-0.5 w-3 shrink-0 rounded-full bg-green forced-color-adjust-none"
			></span>
			<span class="min-w-0 wrap-anywhere">
				{words.bids}
				<span class="font-mono text-ink tabular-nums">{formatAmount(whole.bid)}</span>
			</span>
		</p>
		<p class="ml-auto flex min-w-0 items-center gap-2">
			<span class="min-w-0 text-right wrap-anywhere">
				<span class="font-mono text-ink tabular-nums">{formatAmount(whole.ask)}</span>
				{words.asks}
			</span>
			<span
				aria-hidden="true"
				class="h-0.5 w-3 shrink-0 rounded-full bg-red forced-color-adjust-none"
			></span>
		</p>
	</div>

	{#if !range}
		<div
			role="img"
			aria-label="{label}: {words.empty}"
			class="grid place-items-center pt-2 text-center text-xs text-ink-muted"
			style:height={size}
		>
			{words.empty}
		</div>
	{:else}
		<div
			bind:this={gridElement}
			bind:clientWidth={gridWidth}
			class="relative grid touch-pan-y touch-pinch-zoom grid-cols-[minmax(0,1fr)_auto] grid-rows-[minmax(0,1fr)_auto] gap-x-2 pt-2 select-none"
			style:height={size}
			role="presentation"
			{...reader.events}
		>
			<div
				bind:this={plot}
				bind:clientWidth={plotWidth}
				bind:clientHeight={plotHeight}
				class="relative col-start-1 row-start-1 min-w-0 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-focus"
				role="presentation"
				onfocusin={() => {
					focused = true;
					visits += 1;
				}}
				onfocusout={() => (focused = false)}
			>
				<svg
					aria-hidden="true"
					viewBox="0 0 1000 1000"
					preserveAspectRatio="none"
					class="absolute inset-0 size-full overflow-visible"
					fill="none"
				>
					{#each amountTicks.ticks as { value } (value)}
						<path d="M0,{sy(value)}H1000" class="stroke-line" vector-effect="non-scaling-stroke" />
					{/each}
					<path d="M0,1000H1000" class="stroke-line-strong" vector-effect="non-scaling-stroke" />
					{#each sides as entry (entry.side)}
						<path d={entry.area} class={entry.fill} fill-opacity="0.15" />
						<path
							d={entry.path}
							class={entry.line}
							stroke-width="2"
							stroke-linejoin="round"
							vector-effect="non-scaling-stroke"
						/>
					{/each}
					{#if read}
						<path
							d="M{sx(read.price)},0V1000"
							class="stroke-line-strong"
							vector-effect="non-scaling-stroke"
						/>
						{#each rows as row (row.side)}
							<path
								d="M{sx(read.price)},{sy(row.total)}H1000"
								class="stroke-ink-faint"
								stroke-dasharray="4 4"
								vector-effect="non-scaling-stroke"
							/>
						{/each}
					{/if}
				</svg>

				{#if read}
					{#each rows as row (row.side)}
						<span
							aria-hidden="true"
							class={cn(
								'pointer-events-none absolute size-2 -translate-1/2 rounded-full ring-2 ring-canvas forced-color-adjust-none',
								row.side === 'bid' ? 'bg-green' : 'bg-red'
							)}
							style:left="{across(read.price) * 100}%"
							style:top="{(1 - up(row.total)) * 100}%"
						></span>
					{/each}
				{/if}

				{#each [{ none: words.noBids, at: 'left-1/4', empty: !bids.length }, { none: words.noAsks, at: 'left-3/4', empty: !asks.length }] as side (side.at)}
					{#if side.empty}
						<p
							aria-hidden="true"
							class={cn(
								'pointer-events-none absolute top-1/2 w-max max-w-1/2 -translate-1/2 bg-canvas px-1 py-0.5 text-center text-xs text-ink-muted',
								side.at
							)}
						>
							{side.none}
						</p>
					{/if}
				{/each}

				{#if stops.length}
					<Scrub
						count={stops.length}
						{index}
						valueText={stopText}
						{label}
						describedby={summaryId}
						onread={(stop) => {
							visits += 1;
							reading.key({ ...stops[stop], plot });
						}}
						onhide={() => reading.hide()}
						onblur={() => reading.blur()}
					/>
				{/if}
			</div>

			<!-- All in one cell, so that the widest sets the column. -->
			<span
				aria-hidden="true"
				class="invisible col-start-2 row-start-1 h-0 justify-self-end font-mono text-2xs whitespace-nowrap tabular-nums"
			>
				{sizer}
			</span>
			{#each amountTicks.ticks as { value, text } (value)}
				<span
					aria-hidden="true"
					class="relative col-start-2 row-start-1 flex h-0 items-center self-start justify-self-end font-mono text-2xs whitespace-nowrap text-ink-muted tabular-nums"
					style:top="{(1 - up(value)) * 100}%"
				>
					{text}
				</span>
			{/each}

			<div
				bind:clientHeight={rowHeight}
				aria-hidden="true"
				class="relative col-start-1 row-start-2 mt-1 h-[1.5em] text-2xs"
			>
				{#each priceMarks as entry (entry.value)}
					<span
						class="absolute -translate-x-1/2 font-mono whitespace-nowrap text-ink-muted tabular-nums"
						style:left={labelLeft(entry.text, entry.x)}
					>
						{entry.text}
					</span>
				{/each}
			</div>

			{#if read && anchor}
				<ChartTip x={anchor.x} y={anchor.y} above={anchor.above} within={gridWidth}>
					<div
						aria-hidden="true"
						class="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-2"
					>
						{#each rows as row (row.side)}
							<p class="col-span-3 text-2xs wrap-anywhere text-ink-muted">{row.bound}</p>
							<span
								class={cn(
									'h-0.5 w-3 rounded-full forced-color-adjust-none',
									row.side === 'bid' ? 'bg-green' : 'bg-red'
								)}
							></span>
							<span class="min-w-0 text-2xs wrap-anywhere text-ink-muted">{row.name}</span>
							<span class="text-right font-mono text-sm tabular-nums">
								{formatAmount(row.total)}
							</span>
						{/each}
					</div>
				</ChartTip>
			{/if}
		</div>
		{#if outside > 0}
			<p class="mt-1 text-right text-xs text-ink-muted">{words.outside(outside)}</p>
		{/if}
		<p id={summaryId} class="sr-only top-0 left-0">{description}</p>
	{/if}
</div>
