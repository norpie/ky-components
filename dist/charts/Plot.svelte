<!-- @component
The drawing and reading of a chart of lines over a numeric axis. `TimeChart` and `LineChart`
turn their data into its series.
-->
<script lang="ts">
	import { cn } from '../cn.js';
	import { valueTicks } from './axes.js';
	import ChartTip from './ChartTip.svelte';
	import Legend from './Legend.svelte';
	import Scrub from './Scrub.svelte';
	import {
		bandPath,
		fitLabels,
		isValue,
		labelLeft,
		linePath,
		medianSpacing,
		nearest,
		pointAt,
		rowWidth,
		sortPoints,
		thin,
		toRuns,
		union,
		type PlotSeries,
		type XLabel
	} from './plot.js';
	import { pointerReader, tipAbove } from './pointer.js';
	import { Reading } from './reading.svelte.js';

	interface Props {
		label: string;
		height: number;
		series: PlotSeries[];
		format: (value: number) => string;
		/** A value on the axis, where that differs. */
		formatAxis?: (value: number) => string;
		/** A position on the x axis in words, for the tooltip and a screen reader. */
		formatX: (x: number) => string;
		/** Names a stop whose x can change with new data. Without it the x is what stays. */
		stopKey?: (x: number) => string;
		xLabels: (first: number, last: number, width: number) => XLabel[];
		zero?: boolean;
		/** Fills between each line and the baseline. */
		area?: boolean;
		/** Round ticks with their lines. Without it only the lowest and highest value. */
		grid?: boolean;
		reference?: { value: number; label: string };
		rangeLabel?: string;
		/** Points further apart than this aren't joined. */
		maxGap?: number;
		legend?: boolean;
		empty?: string;
		/** Stands for a value that a series doesn't have. */
		noData?: string;
		summary?: string;
		class?: string;
	}

	let {
		label,
		height,
		series,
		format,
		formatAxis = format,
		formatX,
		stopKey,
		xLabels,
		zero = false,
		area = false,
		grid = true,
		reference,
		rangeLabel,
		maxGap,
		legend = true,
		empty = 'No data',
		noData = 'no data',
		summary,
		class: className
	}: Props = $props();

	const id = $props.id();
	const summaryId = `${id}-summary`;
	/** The width assumed until the plot is measured, as on a server. */
	const ASSUMED = 280;

	let prepared = $derived(
		series.map((line) => {
			const points = sortPoints(line.points);
			const times = points.map((point) => point.x);
			return {
				...line,
				points,
				times,
				spacing: medianSpacing(times),
				runs: toRuns(points, maxGap)
			};
		})
	);
	let stops = $derived(union(prepared.map((line) => line.times)));
	let first = $derived(stops[0] ?? 0);
	let last = $derived(stops[stops.length - 1] ?? 0);

	let values = $derived.by(() => {
		const all: number[] = [];
		for (const line of prepared) {
			for (const { value, low, high } of line.points) {
				for (const entry of [value, low, high]) if (isValue(entry)) all.push(entry);
			}
		}
		return all;
	});

	let scale = $derived.by(() => {
		const all = reference ? [...values, reference.value] : values;
		if (grid) return valueTicks(all, { format: formatAxis, zero });
		let low = 0;
		let high = 0;
		for (const value of all) {
			low = Math.min(low, value);
			high = Math.max(high, value);
		}
		if (high === low) return { low, high: low + 1, ticks: all.length ? [low] : [] };
		return { low, high, ticks: [low, high] };
	});

	function across(x: number): number {
		return last === first ? 0.5 : (x - first) / (last - first);
	}

	function up(value: number): number {
		return (value - scale.low) / (scale.high - scale.low);
	}

	// The SVG is 1000 by 1000 and stretched over the plot; everything else is placed in per cent.
	const sx = (x: number) => across(x) * 1000;
	const sy = (value: number) => 1000 - up(value) * 1000;

	let base = $derived(scale.low <= 0 && scale.high >= 0 ? 0 : scale.low);

	let gridElement = $state<HTMLElement>();
	let plot = $state<HTMLElement>();
	let gridWidth = $state(0);
	let plotWidth = $state(0);

	let rowHeight = $state(0);

	let labels = $derived.by(() => {
		if (!stops.length) return [];
		const width = rowWidth(plotWidth || ASSUMED, rowHeight);
		return fitLabels(xLabels(first, last, width), across, width);
	});

	let drawn = $derived.by(() => {
		const buckets = Math.max(50, Math.round(plotWidth || 600));
		return prepared.map((line) => {
			let strokes = '';
			let dots = '';
			let bands = '';
			let areas = '';
			for (const run of line.runs) {
				const kept = thin(run, buckets);
				const path = linePath(kept, sx, sy);
				if (kept.length === 1) dots += path;
				else strokes += path;
				bands += bandPath(run, sx, sy, buckets);
				if (area && kept.length > 1) {
					const floor = sy(base);
					areas += `${path}L${sx(kept[kept.length - 1].x)},${floor}L${sx(kept[0].x)},${floor}Z`;
				}
			}
			return { id: line.id, colour: line.colour, strokes, dots, bands, areas };
		});
	});

	/** By position on the axis or by key, so that new data doesn't move it. */
	const reading = new Reading<{ x: number; key?: string }>();
	const stopOn = (stop: number) => ({ x: stops[stop], key: stopKey?.(stops[stop]) });

	let index = $derived.by(() => {
		const { on } = reading;
		if (!on || !stops.length) return null;
		const stop = nearest(stops, on.x);
		if (!stopKey || (stops[stop] === on.x && stopKey(on.x) === on.key)) return stop;
		const found = stops.findIndex((x) => stopKey(x) === on.key);
		return found < 0 ? null : found;
	});

	function at(x: number) {
		return prepared.map((line) => {
			const point = pointAt(line.points, line.times, x, line.spacing, maxGap);
			const value = point?.value ?? undefined;
			const range =
				rangeLabel && point && isValue(point.low) && isValue(point.high)
					? `${format(point.low)} – ${format(point.high)}`
					: undefined;
			return { line, point, value, range };
		});
	}

	let rows = $derived(index === null ? [] : at(stops[index]));

	function stopText(stop: number): string {
		const parts = at(stops[stop]).map(({ line, value, range }) =>
			[line.label, value === undefined ? noData : format(value), range && `${rangeLabel} ${range}`]
				.filter(Boolean)
				.join(' ')
		);
		return `${formatX(stops[stop])}: ${parts.join(', ')}`;
	}

	/** Where the tooltip stands without a pointer: at the highest marker of the stop. */
	let anchor = $derived.by((): { x: number; y: number; above?: number } | undefined => {
		if (reading.pointer) return reading.pointer;
		if (index === null || !plot || !plotWidth) return undefined;
		const tops = rows.flatMap((row) => (row.value === undefined ? [] : [1 - up(row.value)]));
		return {
			x: plot.offsetLeft + across(stops[index]) * plotWidth,
			y: plot.offsetTop + (tops.length ? Math.min(...tops) : 0.5) * plot.offsetHeight
		};
	});

	const reader = pointerReader(
		(event) => {
			if (!stops.length || !plot || !gridElement) return;
			const box = plot.getBoundingClientRect();
			const outer = gridElement.getBoundingClientRect();
			const part = Math.max(0, Math.min(1, (event.clientX - box.left) / box.width));
			reading.point(stopOn(nearest(stops, first + part * (last - first))), {
				x: event.clientX - outer.left,
				y: event.clientY - outer.top,
				above: tipAbove(event)
			});
		},
		() => reading.leave()
	);

	let pressed = $state<string | null>(null);
	let hovered = $state<string | null>(null);
	let front = $derived.by(() => {
		const id = hovered ?? pressed;
		return series.some((line) => line.id === id) ? id : null;
	});
	const fade = (id: string) => (front === null || front === id ? 1 : 0.25);

	let description = $derived.by(() => {
		if (summary !== undefined) return summary;
		if (!stops.length) return empty;
		const span =
			stops.length === 1
				? `1 point, at ${formatX(first)}.`
				: `${stops.length} points, from ${formatX(first)} to ${formatX(last)}.`;
		const lines = prepared.slice(0, 8).map((line) => {
			let low = Infinity;
			let high = -Infinity;
			let latest: number | undefined;
			for (const { value } of line.points) {
				if (!isValue(value)) continue;
				low = Math.min(low, value);
				high = Math.max(high, value);
				latest = value;
			}
			const text =
				latest === undefined
					? `${noData}.`
					: `lowest ${format(low)}, highest ${format(high)}, latest ${format(latest)}.`;
			if (line.label) return `${line.label}: ${text}`;
			return text[0].toUpperCase() + text.slice(1);
		});
		return [span, ...lines].join(' ');
	});
</script>

<svelte:document onpointerdowncapture={reader.pressOutside} />

<div class={cn('relative min-w-0', className)}>
	<div
		bind:this={gridElement}
		bind:clientWidth={gridWidth}
		class="relative grid touch-pan-y touch-pinch-zoom grid-cols-[auto_minmax(0,1fr)] grid-rows-[minmax(0,1fr)_auto] gap-x-2 pt-2 pr-1.5 select-none"
		style:height="{height}px"
		role="presentation"
		{...reader.events}
	>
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

		<div
			bind:this={plot}
			bind:clientWidth={plotWidth}
			class="relative col-start-2 row-start-1 min-w-0 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-focus"
			role={stops.length ? undefined : 'img'}
			aria-label={stops.length ? undefined : `${label}: ${empty}`}
		>
			<svg
				aria-hidden="true"
				viewBox="0 0 1000 1000"
				preserveAspectRatio="none"
				class="absolute inset-0 size-full overflow-visible"
				fill="none"
				stroke-linecap="round"
				stroke-linejoin="round"
			>
				{#if grid}
					{#each scale.ticks as tick (tick)}
						<path d="M0,{sy(tick)}H1000" class="stroke-line" vector-effect="non-scaling-stroke" />
					{/each}
				{/if}
				<path
					d="M0,{sy(base)}H1000"
					class="stroke-line-strong"
					vector-effect="non-scaling-stroke"
				/>
				{#each drawn as line (line.id)}
					<g fill={line.colour} opacity={fade(line.id)}>
						<path d={line.bands} fill-opacity="0.15" />
						<path d={line.areas} fill-opacity="0.12" />
					</g>
				{/each}
				{#if reference && stops.length}
					<path
						d="M0,{sy(reference.value)}H1000"
						class="stroke-ink-faint"
						stroke-dasharray="4 4"
						stroke-linecap="butt"
						vector-effect="non-scaling-stroke"
					/>
				{/if}
				{#each drawn as line (line.id)}
					<g stroke={line.colour} opacity={fade(line.id)}>
						<path d={line.strokes} stroke-width="2" vector-effect="non-scaling-stroke" />
						<path d={line.dots} stroke-width="6" vector-effect="non-scaling-stroke" />
					</g>
				{/each}
				{#if index !== null}
					<path
						d="M{sx(stops[index])},0V1000"
						class="stroke-line-strong"
						vector-effect="non-scaling-stroke"
					/>
				{/if}
			</svg>

			{#each rows as { line, point, value } (line.id)}
				{#if point && value !== undefined}
					<span
						aria-hidden="true"
						class="pointer-events-none absolute size-2 -translate-1/2 rounded-full ring-2 ring-canvas forced-color-adjust-none"
						style:left="{across(point.x) * 100}%"
						style:top="{(1 - up(value)) * 100}%"
						style:background={line.colour}
						style:opacity={fade(line.id)}
					></span>
				{/if}
			{/each}

			{#if !values.length}
				<p
					aria-hidden={stops.length ? undefined : true}
					class="absolute inset-0 grid place-items-center text-center text-xs text-ink-muted"
				>
					{empty}
				</p>
			{/if}

			{#if stops.length}
				<Scrub
					count={stops.length}
					{index}
					valueText={stopText}
					{label}
					describedby={summaryId}
					onread={(stop) => reading.key(stopOn(stop))}
					onhide={() => reading.hide()}
					onblur={() => reading.blur()}
				/>
			{/if}
		</div>

		<div
			bind:clientHeight={rowHeight}
			aria-hidden="true"
			class="relative col-start-2 row-start-2 mt-1 h-[1.5em] text-2xs"
		>
			{#each labels as entry (entry.x)}
				<span
					class="absolute -translate-x-1/2 font-sans whitespace-nowrap text-ink-muted tabular-nums"
					style:left={labelLeft(entry.text, across(entry.x))}
				>
					{entry.text}
				</span>
			{/each}
		</div>

		{#if index !== null && anchor}
			<ChartTip
				x={anchor.x}
				y={anchor.y}
				above={anchor.above}
				within={gridWidth}
				wide={rows.length > 4}
			>
				<div
					aria-hidden="true"
					class="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-2"
				>
					<p class="col-span-3 text-2xs text-ink-muted">{formatX(stops[index])}</p>
					{#each rows as { line, value, range } (line.id)}
						{#if line.label}
							<span
								class="h-0.5 w-3 rounded-full forced-color-adjust-none"
								style:background={line.colour}
							></span>
							<span class="min-w-0 text-2xs wrap-anywhere text-ink-muted">{line.label}</span>
						{/if}
						<span
							class={cn(
								line.label ? 'text-right' : 'col-span-3',
								value === undefined ? 'text-2xs text-ink-muted' : 'font-mono text-sm tabular-nums'
							)}
						>
							{value === undefined ? noData : format(value)}
						</span>
						{#if range}
							{#if line.label}<span></span>{/if}
							<span
								class={cn(
									'min-w-0 text-2xs wrap-anywhere text-ink-muted',
									!line.label && 'col-span-2'
								)}
							>
								{rangeLabel}
							</span>
							<span class="text-right font-mono text-2xs text-ink-muted tabular-nums">{range}</span>
						{/if}
					{/each}
				</div>
			</ChartTip>
		{/if}
	</div>

	{#if legend && (series.length > 1 || reference?.label)}
		<Legend
			items={series.length > 1 ? series : []}
			reference={reference?.label}
			bind:pressed
			onhover={(id) => (hovered = id)}
		/>
	{/if}

	{#if stops.length}
		<p id={summaryId} class="sr-only top-0 left-0">{description}</p>
	{/if}
</div>
