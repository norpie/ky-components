<script lang="ts">
	import { onDestroy, tick, untrack, type Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { SvelteSet } from 'svelte/reactivity';
	import { cn } from '../cn.js';
	import Slider from '../Slider.svelte';
	import { clock, spoken, startedBy } from './time.js';
	import { overlayPlate, type Tone } from './tone.js';
	import type { Chapter, SeekImages } from './types.js';

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'oncancel'> {
		position: number;
		/**
		 * Zero, `NaN` or `Infinity`, as before it is known or for a live stream, leaves the bar empty
		 * and disabled, and the left clock goes on showing `position`.
		 */
		duration: number;
		/** The right clock counts down. A press on it switches. */
		remaining?: boolean;
		/** The speed of playing, which the time left is divided by. */
		rate?: number;
		/** Between the clocks of `layout="below"`, given the time the left one shows. */
		middle?: Snippet<[number]>;
		/** Up to where it is loaded, or the parts that are, as `[start, end]`. */
		buffered?: number | [start: number, end: number][];
		chapters?: Chapter[];
		/** Pictures shown above the pointer. */
		preview?: SeekImages;
		/**
		 * A time to show the bubble for, as for a seek made by keys or buttons outside the bar. Leave
		 * it out to hide the bubble again.
		 */
		previewAt?: number;
		/** What an arrow key moves. A drag is not held to it, and Page Up and Down move a tenth. */
		step?: number;
		/** Where the clocks are. */
		layout?: 'beside' | 'below';
		/** `overlay` is for a bar on a picture or a video. */
		tone?: Tone;
		/** The slider's accessible name. */
		label?: string;
		/** Called with each new time while the thumb moves. */
		onslide?: (seconds: number) => void;
		/** Called once at the end of a drag, and for each key. */
		onseek: (seconds: number) => void;
		/** Called when the browser takes a drag away, such as for a scroll. */
		oncancel?: () => void;
	}

	let {
		position,
		duration,
		remaining = $bindable(false),
		rate = 1,
		middle,
		buffered,
		chapters = [],
		preview,
		previewAt,
		step = 5,
		layout = 'beside',
		tone = 'default',
		label = 'Seek',
		onslide,
		onseek,
		oncancel,
		class: className,
		...rest
	}: Props = $props();

	/** Ticks closer to each other than this, or to an end, are left out. */
	const TICK_ROOM = 16;

	const known = $derived(duration > 0 && Number.isFinite(duration));
	const clamp = (seconds: number) => (known ? Math.min(duration, Math.max(0, seconds || 0)) : 0);

	/** The time under a drag. */
	let sliding = $state<number>();
	/** The time a key or a drag asked for, shown until the host's `position` moves. */
	let held = $derived.by((): number | undefined => {
		void position;
		return undefined;
	});
	const now = $derived(clamp(sliding ?? held ?? position));

	let hovered = $state<number>();
	let keyed = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;
	onDestroy(() => clearTimeout(timer));

	// A screen reader announces each change of a focused slider's value, so while it has the focus
	// the value in words changes only with what the reader does.
	let focused = $state(false);
	let said = $state(0);

	// A change of track, whose words are not the last key's. Derived, since `duration` itself also
	// changes with an object that holds it.
	const total = $derived(duration);
	$effect(() => {
		void total;
		untrack(() => (said = now));
	});

	/** Drags that the track became too short for. The slider is remade, which ends its drag. */
	let dropped = $state(0);

	$effect(() => {
		if (sliding === undefined || (known && sliding <= duration)) return;
		untrack(drop);
	});

	async function drop() {
		sliding = undefined;
		const refocus = bar?.contains(document.activeElement);
		dropped++;
		oncancel?.();
		if (!refocus) return;
		await tick();
		bar?.querySelector('input')?.focus({ preventScroll: true });
	}

	let width = $state(0);
	let thumb = $state(0);
	let bar = $state<HTMLElement>();
	let bubbleWidth = $state(0);

	$effect(() => {
		if (!bar) return;
		const observer = new ResizeObserver(() => {
			width = bar!.clientWidth;
			thumb = bar!.querySelector<HTMLElement>('[data-slider-thumb]')?.offsetWidth ?? thumb;
		});
		observer.observe(bar);
		return () => observer.disconnect();
	});

	/** Where a time is on the bar, which is where the middle of the `Slider`'s thumb is. */
	const at = (seconds: number) =>
		`(var(--spacing) * 1.75 + ${known ? clamp(seconds) / duration : 0} * (100% - var(--spacing) * 3.5))`;
	const pixels = (seconds: number) => thumb / 2 + (seconds / duration) * (width - thumb);

	const sorted = $derived([...chapters].sort((a, b) => a.start - b.start));
	const starts = $derived(
		[...new Set(sorted.map((chapter) => chapter.start))].filter(
			(start) => start > 0 && start < duration
		)
	);
	const ticks = $derived.by(() => {
		if (!known || !width) return [];
		const kept: number[] = [];
		let last = pixels(0);
		for (const start of starts) {
			const x = pixels(start);
			if (x - last < TICK_ROOM || pixels(duration) - x < TICK_ROOM) continue;
			kept.push(start);
			last = x;
		}
		return kept;
	});

	const chapterAt = (seconds: number) => sorted[startedBy(sorted, seconds)]?.title;

	/** The loaded parts, those that overlap or touch joined, so that none is drawn twice. */
	const loaded = $derived.by(() => {
		if (!known || buffered === undefined) return [];
		const all: [number, number][] = typeof buffered === 'number' ? [[0, buffered]] : buffered;
		const joined: [number, number][] = [];
		for (const [from, to] of [...all].sort((a, b) => a[0] - b[0])) {
			const start = clamp(from);
			const end = clamp(to);
			if (!(end > start)) continue;
			const last = joined.at(-1);
			if (last && start <= last[1]) last[1] = Math.max(last[1], end);
			else joined.push([start, end]);
		}
		return joined;
	});

	const asked = $derived(Number.isFinite(previewAt) ? clamp(previewAt!) : undefined);
	const shownAt = $derived(sliding ?? (keyed ? now : (asked ?? hovered)));
	const tile = $derived.by(() => {
		if (shownAt === undefined || !preview) return undefined;
		const { sheets, columns, rows, interval, count = Infinity } = preview;
		const each = columns * rows;
		if (!(interval > 0 && each > 0 && sheets.length && count > 0)) return undefined;
		const n = Math.min(Math.floor(shownAt / interval), sheets.length * each - 1, count - 1);
		const place = (i: number, count: number) => (count > 1 ? (i / (count - 1)) * 100 : 0);
		return {
			sheet: sheets[Math.floor(n / each)],
			x: place((n % each) % columns, columns),
			y: place(Math.floor((n % each) / columns), rows)
		};
	});

	// A sheet's picture shows only once it has arrived.
	const sheet = $derived(tile?.sheet);
	const arrived = new SvelteSet<string>();
	$effect(() => {
		const url = sheet;
		if (url === undefined || untrack(() => arrived.has(url))) return;
		const image = new Image();
		image.onload = () => arrived.add(url);
		image.src = url;
	});

	const length = $derived(known ? clock(duration).length : 4);

	const left = (from: number) => (duration - Math.floor(from)) / (rate > 0 ? rate : 1);
	// The right clock's name holds still while it has the focus, as the slider's words do.
	let leftSaid = $state<number>();

	function valueText(value: number) {
		const seconds = sliding !== undefined || !focused ? value : said;
		return [`${spoken(seconds)} of ${spoken(duration)}`, chapterAt(seconds)]
			.filter(Boolean)
			.join(', ');
	}

	const rtl = (element: Element) => getComputedStyle(element).direction === 'rtl';

	function point(event: PointerEvent & { currentTarget: HTMLElement }) {
		if (event.pointerType === 'touch' || !known) return;
		const box = event.currentTarget.getBoundingClientRect();
		const part = (event.clientX - box.left - thumb / 2) / (box.width - thumb);
		hovered = clamp((rtl(event.currentTarget) ? 1 - part : part) * duration);
	}

	function commit(seconds: number) {
		sliding = undefined;
		held = seconds;
		said = seconds;
		onseek(seconds);
	}

	const MOVES = [
		'ArrowLeft',
		'ArrowRight',
		'ArrowDown',
		'ArrowUp',
		'PageDown',
		'PageUp',
		'Home',
		'End'
	];

	function keydown(event: KeyboardEvent & { currentTarget: HTMLInputElement }) {
		if (event.key === 'Escape') keyed = false;
		if (!known) return;
		if (event.altKey || event.ctrlKey || event.metaKey) {
			// A range moves by its step for these too, and `preventDefault` would take the shortcut
			// from the browser. So the move is put back, before the slider hears of it.
			if (!MOVES.includes(event.key)) return;
			const input = event.currentTarget;
			const before = input.value;
			const undo = (moved: Event) => {
				moved.stopImmediatePropagation();
				input.value = before;
			};
			input.addEventListener('input', undo, true);
			input.addEventListener('change', undo, true);
			setTimeout(() => {
				input.removeEventListener('input', undo, true);
				input.removeEventListener('change', undo, true);
			});
			return;
		}
		const forward = rtl(event.currentTarget) ? -step : step;
		const leap = Math.max(step, duration / 10);
		const from = now;
		const next = {
			ArrowLeft: from - forward,
			ArrowRight: from + forward,
			ArrowDown: from - step,
			ArrowUp: from + step,
			PageDown: from - leap,
			PageUp: from + leap,
			Home: 0,
			End: duration
		}[event.key];
		if (next === undefined) return;
		// At an end, Left and Right are left alone, so that a TV's focus can move on.
		if ((event.key === 'ArrowLeft' || event.key === 'ArrowRight') && clamp(next) === from) return;
		event.preventDefault();
		if (sliding !== undefined) return;
		keyed = true;
		clearTimeout(timer);
		timer = setTimeout(() => (keyed = false), 1500);
		onslide?.(clamp(next));
		commit(clamp(next));
	}
</script>

<!--
@component
The time of a film or a track: a slider with the chapters marked on it, and the clocks. While the
pointer is over it, or it is dragged or moved by keys, a bubble shows the time there, its chapter
and, with `preview`, the picture. It plays nothing: give it `position` and seek on `onseek`. Key it
by track, as with `{#key track.id}`, or a drag begun on one track seeks in a longer next one.
-->

{#snippet elapsed()}
	<span
		aria-hidden="true"
		class={cn('shrink-0 text-xs tabular-nums', layout === 'beside' && 'text-end')}
		style:min-width="{length}ch"
	>
		{clock(known ? now : position)}
	</span>
{/snippet}

{#snippet right()}
	<button
		type="button"
		aria-label={remaining && known
			? `Time remaining, ${spoken(left(leftSaid ?? now))}`
			: 'Time remaining'}
		onfocus={() => (leftSaid = now)}
		onblur={() => (leftSaid = undefined)}
		aria-pressed={remaining}
		disabled={!known}
		class={cn(
			'flex h-[max(--spacing(7),var(--touch-size,0px))] shrink-0 items-center rounded-control text-xs tabular-nums enabled:hover:text-ink',
			layout === 'below' && 'justify-end'
		)}
		style:min-width="{length + 1}ch"
		onclick={() => {
			remaining = !remaining;
			leftSaid = now;
		}}
	>
		{#if !known}
			--:--
		{:else if remaining}
			−{clock(left(now))}
		{:else}
			{clock(duration)}
		{/if}
	</button>
{/snippet}

<div
	{...rest}
	class={cn(
		'min-w-0 text-ink-muted',
		layout === 'beside' && 'flex items-center gap-2',
		tone === 'overlay' && `${overlayPlate} rounded-control px-3 text-ink`,
		className
	)}
>
	{#if layout === 'beside'}
		{@render elapsed()}
	{/if}
	<div
		bind:this={bar}
		role="presentation"
		class="relative min-w-0 flex-1"
		onpointermove={point}
		onpointerleave={() => (hovered = undefined)}
	>
		{#key dropped}
			<Slider
				{label}
				{valueText}
				tone={tone === 'overlay' ? 'overlay' : 'accent'}
				max={known ? duration : 0}
				step={0.01}
				value={now}
				class="w-full"
				onfocus={() => {
					focused = true;
					said = now;
				}}
				onblur={() => {
					focused = false;
					keyed = false;
				}}
				onkeydown={keydown}
				onslide={(seconds) => {
					sliding = seconds;
					onslide?.(seconds);
				}}
				oncommit={commit}
				oncancel={() => {
					sliding = undefined;
					oncancel?.();
				}}
			/>
		{/key}
		{#each loaded as [start, end] (start)}
			{#if end > now}
				<!-- Only past the thumb, whose far edge a part under it starts at. -->
				{@const from =
					start <= now
						? `${at(now)} + var(--spacing) * 1.75`
						: `max(${at(start)}, ${at(now)} + var(--spacing) * 1.75)`}
				<span
					aria-hidden="true"
					data-seek-buffered
					class={cn(
						'pointer-events-none absolute top-1/2 h-1 -translate-y-1/2',
						start <= now ? 'rounded-e-full' : 'rounded-full',
						tone === 'overlay' ? 'bg-on-overlay/35' : 'bg-ink/25'
					)}
					style:inset-inline-start="calc({from})"
					style:width="max(0px, calc({end >= duration ? '100%' : at(end)} - ({from})))"
				></span>
			{/if}
		{/each}
		{#each ticks as start (start)}
			{#if Math.abs(pixels(start) - pixels(now)) > thumb / 2}
				<span
					aria-hidden="true"
					data-seek-tick
					class={cn(
						'pointer-events-none absolute top-1/2 h-1 w-0.5 -translate-y-1/2',
						tone === 'overlay' ? 'bg-overlay-strong' : 'bg-canvas'
					)}
					style:inset-inline-start="calc({at(start)} - var(--spacing) * 0.25)"
				></span>
			{/if}
		{/each}
		{#if known && shownAt !== undefined}
			{@const title = chapterAt(shownAt)}
			<div
				aria-hidden="true"
				data-seek-bubble
				bind:offsetWidth={bubbleWidth}
				class={cn(
					'pointer-events-none absolute bottom-full z-10 mb-1 flex w-max max-w-full flex-col items-center gap-1 rounded-panel border p-1.5 text-center shadow-panel',
					// The frame that a picture is fitted to, smaller where the window is small.
					'[--picture-height:calc(var(--spacing)*40.5)] [--picture-width:calc(var(--spacing)*54)]',
					'max-sm:[--picture-height:calc(var(--spacing)*27)] max-sm:[--picture-width:calc(var(--spacing)*36)]',
					'[@media(height<31.25rem)]:[--picture-height:calc(var(--spacing)*27)] [@media(height<31.25rem)]:[--picture-width:calc(var(--spacing)*36)]',
					tone === 'overlay'
						? 'border-on-overlay/30 bg-overlay-strong text-on-overlay'
						: 'border-line-strong bg-surface-raised text-ink'
				)}
				style:inset-inline-start="clamp(0px, calc({at(shownAt)} - {bubbleWidth / 2}px), calc(100% - {bubbleWidth}px))"
			>
				{#if tile && preview && arrived.has(tile.sheet)}
					<!-- As large as fits the frame, in the tile's own shape. -->
					<span
						data-seek-picture
						class="block w-[min(var(--picture-width),var(--picture-height)*var(--shape))] max-w-full rounded-control bg-overlay-strong"
						style:--shape={preview.width / preview.height}
						style:aspect-ratio="{preview.width} / {preview.height}"
						style:background-image="url({JSON.stringify(tile.sheet)})"
						style:background-size="{preview.columns * 100}% {preview.rows * 100}%"
						style:background-position="{tile.x}% {tile.y}%"
					></span>
				{/if}
				<span
					class="flex max-w-[max(--spacing(36),min(var(--picture-width),var(--picture-height)*var(--shape,0)))] min-w-0 flex-col px-1 leading-tight"
					style:--shape={preview ? preview.width / preview.height : undefined}
				>
					{#if title}
						<span class="truncate text-xs">{title}</span>
					{/if}
					<span class="text-sm font-semibold tabular-nums">{clock(shownAt)}</span>
				</span>
			</div>
		{/if}
	</div>
	{#if layout === 'beside'}
		{@render right()}
	{:else}
		<div
			class={cn(
				'-mt-1.5 items-center gap-3',
				// Equal columns at the sides keep the middle in the middle.
				middle
					? 'grid grid-cols-[minmax(max-content,1fr)_minmax(0,auto)_minmax(max-content,1fr)]'
					: 'flex justify-between'
			)}
		>
			{@render elapsed()}
			{#if middle}
				<span class="min-w-0 truncate text-center text-xs">
					{@render middle(known ? now : position)}
				</span>
			{/if}
			<span class="flex justify-end">{@render right()}</span>
		</div>
	{/if}
</div>
