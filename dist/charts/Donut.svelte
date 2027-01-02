<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '../cn.js';
	import { seriesColour } from './axes.js';
	import ChartTip from './ChartTip.svelte';
	import { pointerReader, tipAbove } from './pointer.js';
	import { onTabbed, Reading } from './reading.svelte.js';
	import Scrub from './Scrub.svelte';
	import type { Slice } from './types.js';

	interface Props {
		/** Coloured in this order unless a slice says its `colour`. */
		slices: Slice[];
		/** The chart's accessible name. */
		label: string;
		/** Drawn in the hole, such as a total. */
		centre?: Snippet;
		/**
		 * The id of the slice that is lit and the others dimmed. Bind it to light the same one in a
		 * legend beside the chart.
		 */
		hovered?: string | null;
		/** What the tooltip says, instead of the label, value and share. */
		tip?: Snippet<[Slice]>;
		/**
		 * A value as the tooltip and a screen reader get it. Without it a screen reader gets only the
		 * shares, and there is no tooltip but `tip`.
		 */
		format?: (value: number) => string;
		/** Said by a screen reader when no slice is above zero. */
		empty?: string;
		/** Describes the data to a screen reader, instead of every slice's value and share. */
		summary?: string;
		class?: string;
	}

	let {
		slices,
		label,
		centre,
		hovered = $bindable(null),
		tip,
		format,
		empty = 'No data',
		summary,
		class: className
	}: Props = $props();

	const id = $props.id();
	const summaryId = `${id}-summary`;

	// In a box of 100 by 100, with room around the ring for the focus arc.
	const RADIUS = 39;
	const WIDTH = 15;
	const FOCUS_RADIUS = 49;
	/** Between two arcs, along the middle of the ring. */
	const GAP = 1.2;

	let drawn = $derived(
		slices.flatMap((slice, index) =>
			Number.isFinite(slice.value) && slice.value > 0
				? [{ slice, colour: slice.colour ?? seriesColour(index) }]
				: []
		)
	);
	let total = $derived(drawn.reduce((sum, { slice }) => sum + slice.value, 0));
	let arcs = $derived.by(() => {
		let before = 0;
		return drawn.map(({ slice, colour }) => {
			const start = before / total;
			before += slice.value;
			return { slice, colour, start, part: slice.value / total };
		});
	});

	let linked = $derived(arcs.some((arc) => arc.slice.href));
	let scrubbed = $derived(arcs.some((arc) => !arc.slice.href));

	/** An arc of the circle of `radius`, as the dashes of a stroke that starts at the top. */
	function dashes(start: number, part: number, radius: number, gap = 0) {
		const around = 2 * Math.PI * radius;
		const length = part * around;
		const shown = length > gap * 2 ? length - gap : length;
		return { dasharray: `${shown} ${around - shown}`, offset: -start * around };
	}

	function share(part: number): string {
		return part < 0.01 ? '<1%' : `${Math.round(part * 100)}%`;
	}

	const inWords = (arc: (typeof arcs)[number]) =>
		`${arc.slice.label}: ${format ? `${format(arc.slice.value)}, ` : ''}${share(arc.part)}`;

	let root = $state<HTMLElement>();
	let figure = $state<SVGSVGElement>();
	let width = $state(0);
	let height = $state(0);

	/** What the tooltip is open on. A `hovered` set from outside opens none. */
	const reading = new Reading<string>();

	let index = $derived.by(() => {
		const found = arcs.findIndex((arc) => arc.slice.id === reading.on);
		return found < 0 ? null : found;
	});
	let shown = $derived(index !== null && reading.on === hovered ? arcs[index] : undefined);
	let lit = $derived(arcs.some((arc) => arc.slice.id === hovered) ? hovered : null);

	/** Where the tooltip stands: at the pointer, or over the middle of the arc. */
	let anchor = $derived.by(() => {
		if (reading.pointer) return reading.pointer;
		if (!shown) return undefined;
		const turn = (shown.start + shown.part / 2) * 2 * Math.PI;
		const radius = (RADIUS / 100) * Math.min(width, height);
		return {
			x: width / 2 + radius * Math.sin(turn),
			y: height / 2 - radius * Math.cos(turn),
			above: undefined
		};
	});

	/** Changes the reading, and `hovered` with it unless that is someone else's. */
	function follow(change: () => void) {
		const before = reading.on;
		change();
		if (before !== undefined || reading.on !== undefined) hovered = reading.on ?? null;
	}

	const leave = () => follow(() => reading.leave());

	const reader = pointerReader((event) => {
		if (!root || !figure) return;
		const box = figure.getBoundingClientRect();
		const x = event.clientX - box.left - box.width / 2;
		const y = event.clientY - box.top - box.height / 2;
		const radius = (Math.hypot(x, y) / Math.min(box.width, box.height)) * 100;
		const turn = (Math.atan2(x, -y) / (2 * Math.PI) + 1) % 1;
		const arc = arcs.filter((arc) => arc.start <= turn).pop();
		if (!arc || Math.abs(radius - RADIUS) > WIDTH / 2) return leave();
		const outer = root.getBoundingClientRect();
		follow(() =>
			reading.point(arc.slice.id, {
				x: event.clientX - outer.left,
				y: event.clientY - outer.top,
				above: tipAbove(event)
			})
		);
	}, leave);
</script>

<svelte:document onpointerdowncapture={reader.pressOutside} />

<div
	bind:this={root}
	bind:clientWidth={width}
	bind:clientHeight={height}
	class={cn(
		'relative min-w-0 touch-pan-y touch-pinch-zoom select-none has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-focus',
		className
	)}
	role="presentation"
	{...reader.events}
>
	<svg
		bind:this={figure}
		viewBox="0 0 100 100"
		class="size-full overflow-visible"
		fill="none"
		role={arcs.length ? (linked ? 'group' : undefined) : 'img'}
		aria-label={arcs.length ? (linked ? label : undefined) : `${label}: ${empty}`}
		aria-hidden={arcs.length && !linked ? true : undefined}
	>
		{#if !arcs.length}
			<circle cx="50" cy="50" r={RADIUS} class="stroke-line" stroke-width={WIDTH} />
		{/if}
		{#each arcs as arc (arc.slice.id)}
			{#if arc.slice.href}
				<a
					href={arc.slice.href}
					aria-label={inWords(arc)}
					class="group cursor-pointer focus-visible:outline-hidden"
					onkeyup={onTabbed(() => follow(() => reading.key(arc.slice.id)))}
					onblur={() => follow(() => reading.blur())}
				>
					{@render ring(arc)}
					{@render focusArc(arc)}
				</a>
			{:else}
				{@render ring(arc)}
			{/if}
		{/each}
	</svg>

	{#if centre}
		<div
			class="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center"
		>
			{@render centre()}
		</div>
	{/if}

	{#if scrubbed}
		<Scrub
			count={arcs.length}
			{index}
			valueText={(stop) => inWords(arcs[stop])}
			{label}
			describedby={summaryId}
			onread={(stop) => follow(() => reading.key(arcs[stop].slice.id))}
			onhide={() => follow(() => reading.hide())}
			onblur={() => follow(() => reading.blur())}
		/>
		<p id={summaryId} class="sr-only top-0 left-0">{summary ?? arcs.map(inWords).join('. ')}</p>
	{/if}

	{#if shown && anchor && (tip || format)}
		<ChartTip x={anchor.x} y={anchor.y} above={anchor.above} within={width}>
			<div aria-hidden="true">
				{#if tip}
					{@render tip(shown.slice)}
				{:else if format}
					<p class="flex items-center gap-2 text-2xs text-ink-muted">
						<span
							class="h-0.5 w-3 shrink-0 rounded-full forced-color-adjust-none"
							style:background={shown.colour}
						></span>
						<span class="min-w-0 wrap-anywhere">{shown.slice.label}</span>
					</p>
					<p class="flex flex-wrap items-baseline justify-end gap-x-2 font-mono tabular-nums">
						<span class="text-sm">{format(shown.slice.value)}</span>
						<span class="text-2xs text-ink-muted">{share(shown.part)}</span>
					</p>
				{/if}
			</div>
		</ChartTip>
	{/if}
</div>

{#snippet ring(arc: (typeof arcs)[number])}
	{@const stroke = dashes(arc.start, arc.part, RADIUS, arcs.length > 1 ? GAP : 0)}
	<circle
		cx="50"
		cy="50"
		r={RADIUS}
		stroke={arc.colour}
		stroke-width={WIDTH}
		stroke-dasharray={arcs.length > 1 ? stroke.dasharray : undefined}
		stroke-dashoffset={arcs.length > 1 ? stroke.offset : undefined}
		transform="rotate(-90 50 50)"
		opacity={lit !== null && lit !== arc.slice.id ? 0.3 : 1}
		class="transition-opacity"
	/>
{/snippet}

{#snippet focusArc(arc: (typeof arcs)[number])}
	{@const stroke = dashes(arc.start, arc.part, FOCUS_RADIUS)}
	<circle
		cx="50"
		cy="50"
		r={FOCUS_RADIUS}
		class="invisible stroke-focus group-focus-visible:visible"
		stroke-width="1.5"
		stroke-dasharray={stroke.dasharray}
		stroke-dashoffset={stroke.offset}
		transform="rotate(-90 50 50)"
	/>
{/snippet}
