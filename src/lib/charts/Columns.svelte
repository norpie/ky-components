<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '../cn.js';
	import { seriesColour, valueTicks } from './axes.js';
	import ChartTip from './ChartTip.svelte';
	import { fitLabels, labelLeft, pressTargets, rowWidth, type XLabel } from './plot.js';
	import { pointerReader, tipAbove } from './pointer.js';
	import { onTabbed, Reading } from './reading.svelte.js';
	import Scrub from './Scrub.svelte';
	import type { Column, Segment } from './types.js';

	interface Props {
		columns: Column[];
		/** The chart's accessible name. */
		label: string;
		/** At least this many columns from one label to the next. More where labels would touch. */
		labelEvery?: number;
		/** The key of the column that is lit and the others dimmed. */
		hovered?: string | null;
		/** What the tooltip says, instead of each segment's value. */
		tip?: Snippet<[Column]>;
		/**
		 * A value as the axis, the tooltip and a screen reader get it. Without it there is no value
		 * axis, the bars fill the height, and a screen reader gets only the columns' labels.
		 */
		format?: (value: number) => string;
		/** A value on the axis, where that is shorter than `format`. */
		formatAxis?: (value: number) => string;
		/** Shown when there are no columns. */
		empty?: string;
		/** Describes the data to a screen reader, instead of the span and the extremes. */
		summary?: string;
		class?: string;
	}

	let {
		columns,
		label,
		labelEvery = 1,
		hovered = $bindable(null),
		tip,
		format,
		formatAxis = format,
		empty = 'No data',
		summary,
		class: className
	}: Props = $props();

	const id = $props.id();
	const summaryId = `${id}-summary`;
	/** The width assumed until the plot is measured, as on a server. */
	const ASSUMED = 280;

	/** The segment ids by first appearance, which gives each its colour. */
	let order = $derived([
		...new Set(columns.flatMap((column) => column.segments.map((segment) => segment.id)))
	]);
	const colour = (segment: Segment) => segment.colour ?? seriesColour(order.indexOf(segment.id));

	const name = (column: Column) => column.label.trim() || column.key;
	const sum = (segments: Segment[]) => segments.reduce((total, { value }) => total + value, 0);

	/** A column's segments on each side of zero, in the order given: from the top downwards. */
	let stacks = $derived(
		columns.map((column) => {
			const finite = column.segments.filter((segment) => Number.isFinite(segment.value));
			const above = finite.filter((segment) => segment.value > 0);
			const below = finite.filter((segment) => segment.value < 0);
			return { column, above, below, top: sum(above), bottom: sum(below) };
		})
	);

	let scale = $derived.by(() => {
		const ends = stacks.flatMap((stack) => [stack.top, stack.bottom]);
		if (format) return valueTicks(ends, { format: formatAxis, zero: true });
		let low = 0;
		let high = 0;
		for (const end of ends) {
			low = Math.min(low, end);
			high = Math.max(high, end);
		}
		return { low, high: high === low ? 1 : high, ticks: [] };
	});

	/** How far up the plot a value is, from 0 to 1. */
	const up = (value: number) => (value - scale.low) / (scale.high - scale.low);
	const size = (value: number) => Math.abs(value) / (scale.high - scale.low);

	let gridElement = $state<HTMLElement>();
	let plot = $state<HTMLElement>();
	let gridWidth = $state(0);
	let plotWidth = $state(0);
	let plotHeight = $state(0);

	/** A column's segments as boxes, each placed from the zero line outwards. */
	function boxes({ above, below }: (typeof stacks)[number]) {
		const side = (segments: Segment[], upwards: boolean) => {
			let before = 0;
			return segments.map((segment, i) => {
				const part = size(segment.value);
				const box = {
					segment,
					upwards,
					from: (upwards ? up(0) : 1 - up(0)) + before,
					part,
					// The pixel is taken off the end nearer zero.
					gap: i > 0 && part * plotHeight > 4 ? 1 : 0,
					end: i === segments.length - 1
				};
				before += part;
				return box;
			});
		};
		return [...side([...above].reverse(), true), ...side(below, false)];
	}

	/** What can be pressed of a column's linked segments, across its whole slot. */
	function targets({ above, below }: (typeof stacks)[number]) {
		const side = (segments: Segment[], upwards: boolean) => {
			const base = upwards ? up(0) : 1 - up(0);
			const parts = segments.map((segment) => ({
				part: size(segment.value),
				linked: segment.href !== undefined
			}));
			return pressTargets(parts, 1 - base, plotHeight).flatMap(({ from, to }, i) =>
				parts[i].linked
					? [{ segment: segments[i], upwards, from: base + from, part: to - from }]
					: []
			);
		};
		return [...side([...above].reverse(), true), ...side(below, false)];
	}

	let rowHeight = $state(0);

	let labels = $derived.by(() => {
		const least = Math.max(1, Math.round(labelEvery) || 1);
		const all = columns.flatMap((column, i) => {
			const text = (column.tick ?? column.label).trim();
			if (i % least !== 0 || !text) return [];
			return [{ x: (i + 0.5) / columns.length, text, key: column.key }];
		});
		const width = rowWidth(plotWidth || ASSUMED, rowHeight);
		let fitted: XLabel[] = [];
		for (let every = 1; every <= all.length; every++) {
			const some = all.filter((_, i) => i % every === 0);
			fitted = fitLabels(some, (x) => x, width);
			if (fitted.length === some.length) break;
		}
		return fitted as (XLabel & { key: string })[];
	});

	/** What the tooltip is open on. A `hovered` set from outside opens none. */
	const reading = new Reading<string>();

	let index = $derived.by(() => {
		const found = columns.findIndex((column) => column.key === reading.on);
		return found < 0 ? null : found;
	});
	let shown = $derived(index !== null && reading.on === hovered ? stacks[index] : undefined);
	let lit = $derived(columns.some((column) => column.key === hovered) ? hovered : null);

	/** Where the tooltip stands: at the pointer, or over the column's bar. */
	let anchor = $derived.by(() => {
		if (reading.pointer) return reading.pointer;
		if (index === null || !plot || !plotWidth) return undefined;
		return {
			x: plot.offsetLeft + ((index + 0.5) / columns.length) * plotWidth,
			y: plot.offsetTop + (1 - up(stacks[index].top)) * plotHeight,
			above: undefined
		};
	});

	/** Changes the reading, and `hovered` with it unless that is someone else's. */
	function follow(change: () => void) {
		const before = reading.on;
		change();
		if (before !== undefined || reading.on !== undefined) hovered = reading.on ?? null;
	}

	const reader = pointerReader(
		(event) => {
			if (!columns.length || !plot || !gridElement) return;
			const box = plot.getBoundingClientRect();
			const outer = gridElement.getBoundingClientRect();
			const at = Math.floor(((event.clientX - box.left) / box.width) * columns.length);
			const { key } = columns[Math.max(0, Math.min(columns.length - 1, at))];
			follow(() =>
				reading.point(key, {
					x: event.clientX - outer.left,
					y: event.clientY - outer.top,
					above: tipAbove(event)
				})
			);
		},
		() => follow(() => reading.leave())
	);

	function stopText(stop: number): string {
		const { column, above, below } = stacks[stop];
		if (!format) return name(column);
		const parts = [...above, ...below].map((segment) =>
			[segment.label, format(segment.value)].filter(Boolean).join(' ')
		);
		return `${name(column)}: ${parts.join(', ') || format(0)}`;
	}

	const linkText = (column: Column, segment: Segment) =>
		`${name(column)}: ${[segment.label, format?.(segment.value)].filter(Boolean).join(' ') || segment.id}`;

	let description = $derived.by(() => {
		if (summary !== undefined) return summary;
		if (!columns.length) return empty;
		const span =
			columns.length === 1
				? `1 column, ${name(columns[0])}.`
				: `${columns.length} columns, from ${name(columns[0])} to ${name(columns[columns.length - 1])}.`;
		if (!format) return span;
		const totals = stacks.map((stack) => stack.top + stack.bottom);
		const low = totals.reduce((a, b) => Math.min(a, b));
		const high = totals.reduce((a, b) => Math.max(a, b));
		return `${span} Lowest ${format(low)}, highest ${format(high)}.`;
	});
</script>

<svelte:document onpointerdowncapture={reader.pressOutside} />

<div
	bind:this={gridElement}
	bind:clientWidth={gridWidth}
	class={cn(
		'relative grid h-40 min-w-0 touch-pan-y touch-pinch-zoom grid-rows-[minmax(0,1fr)_auto] gap-x-2 select-none',
		format ? 'grid-cols-[auto_minmax(0,1fr)] pt-2' : 'grid-cols-[minmax(0,1fr)]',
		className
	)}
	role="presentation"
	{...reader.events}
>
	{#if formatAxis && format}
		<!-- All in one cell, so that the widest sets the column. -->
		{#each scale.ticks as tick (tick)}
			<span
				aria-hidden="true"
				class="relative col-start-1 row-start-1 flex h-0 items-center self-start justify-self-end font-mono text-2xs whitespace-nowrap text-ink-muted tabular-nums"
				style:top="{(1 - up(tick)) * 100}%"
			>
				{formatAxis(tick)}
			</span>
		{/each}
	{/if}

	<div
		bind:this={plot}
		bind:clientWidth={plotWidth}
		bind:clientHeight={plotHeight}
		class={cn(
			'relative row-start-1 flex min-w-0 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-focus',
			format && 'col-start-2'
		)}
		role={columns.length ? undefined : 'img'}
		aria-label={columns.length ? undefined : `${label}: ${empty}`}
	>
		{#each scale.ticks.filter((tick) => tick !== 0) as tick (tick)}
			<div
				aria-hidden="true"
				class="absolute inset-x-0 border-t border-line"
				style:top="{(1 - up(tick)) * 100}%"
			></div>
		{/each}

		{#each stacks as stack (stack.column.key)}
			<div
				class={cn(
					'relative min-w-0 flex-1 transition-opacity',
					lit !== null && lit !== stack.column.key && 'opacity-40'
				)}
			>
				{#each boxes(stack) as { segment, upwards, from, part, gap, end } (segment.id)}
					<div
						aria-hidden="true"
						class={cn(
							'absolute left-1/2 w-[max(1px,min(80%,24px))] -translate-x-1/2 forced-color-adjust-none',
							end && (upwards ? 'rounded-t-[2px]' : 'rounded-b-[2px]')
						)}
						style="{upwards ? 'bottom' : 'top'}: calc({from *
							100}% + {gap}px); height: max(1px, {part * 100}% - {gap}px); background: {colour(
							segment
						)}"
					></div>
				{/each}
				{#each targets(stack) as { segment, upwards, from, part } (segment.id)}
					<a
						href={segment.href}
						aria-label={linkText(stack.column, segment)}
						class="absolute inset-x-0"
						style="{upwards ? 'bottom' : 'top'}: {from * 100}%; height: {part * 100}%"
						onkeyup={onTabbed(() => follow(() => reading.key(stack.column.key)))}
						onblur={() => follow(() => reading.blur())}
					></a>
				{/each}
			</div>
		{/each}

		<div
			aria-hidden="true"
			class="pointer-events-none absolute inset-x-0 border-t border-line-strong"
			style:top="{(1 - up(0)) * 100}%"
		></div>

		{#if columns.length}
			<Scrub
				count={columns.length}
				{index}
				valueText={stopText}
				{label}
				describedby={summaryId}
				onread={(stop) => follow(() => reading.key(columns[stop].key))}
				onhide={() => follow(() => reading.hide())}
				onblur={() => follow(() => reading.blur())}
			/>
		{:else}
			<p
				aria-hidden="true"
				class="absolute inset-0 grid place-items-center text-center text-xs text-ink-muted"
			>
				{empty}
			</p>
		{/if}
	</div>

	<div
		bind:clientHeight={rowHeight}
		aria-hidden="true"
		class={cn('relative row-start-2 mt-1 h-[1.5em] text-2xs', format && 'col-start-2')}
	>
		{#each labels as entry (entry.key)}
			<span
				class={cn(
					'absolute max-w-full -translate-x-1/2 truncate font-sans tabular-nums',
					entry.key === lit ? 'text-ink' : 'text-ink-muted'
				)}
				style:left={labelLeft(entry.text, entry.x)}
			>
				{entry.text}
			</span>
		{/each}
	</div>

	{#if columns.length}
		<p id={summaryId} class="sr-only top-0 left-0">{description}</p>
	{/if}

	{#if shown && anchor && (tip || format)}
		<ChartTip x={anchor.x} y={anchor.y} above={anchor.above} within={gridWidth}>
			<div aria-hidden="true">
				{#if tip}
					{@render tip(shown.column)}
				{:else if format}
					<div class="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-2">
						<p class="col-span-3 text-2xs text-ink-muted">{name(shown.column)}</p>
						{#each [...shown.above, ...shown.below] as segment (segment.id)}
							<span
								class="h-0.5 w-3 rounded-full forced-color-adjust-none"
								style:background={colour(segment)}
							></span>
							<span class="min-w-0 text-2xs wrap-anywhere text-ink-muted">{segment.label}</span>
							<span class="text-right font-mono text-sm tabular-nums">{format(segment.value)}</span>
						{:else}
							<span class="col-span-3 text-right font-mono text-sm tabular-nums">{format(0)}</span>
						{/each}
					</div>
				{/if}
			</div>
		</ChartTip>
	{/if}
</div>
