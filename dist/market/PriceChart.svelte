<!-- @component
Candles over time, with a volume strip, that pan and zoom and ask for older history as the user
goes back. A candle is read by mouse, tap, hold and slide, or keyboard. It fetches nothing: the
host passes the candles and answers `onolder`.

The view starts over when `interval` changes. For another market, recreate the chart with
`{#key}`.
-->
<script lang="ts">
	import CaretDownIcon from 'phosphor-svelte/lib/CaretDownIcon';
	import CaretLeftIcon from 'phosphor-svelte/lib/CaretLeftIcon';
	import CaretLineRightIcon from 'phosphor-svelte/lib/CaretLineRightIcon';
	import CaretUpIcon from 'phosphor-svelte/lib/CaretUpIcon';
	import MinusIcon from 'phosphor-svelte/lib/MinusIcon';
	import PlusIcon from 'phosphor-svelte/lib/PlusIcon';
	import { tick as settled, untrack, type Snippet } from 'svelte';
	import { timeLabel } from '../charts/axes.js';
	import ChartTip from '../charts/ChartTip.svelte';
	import { labelLeft, labelWidth, rowWidth, timeAxis } from '../charts/plot.js';
	import { tipAbove } from '../charts/pointer.js';
	import { Reading } from '../charts/reading.svelte.js';
	import Scrub from '../charts/Scrub.svelte';
	import { cn } from '../cn.js';
	import { focusableForNow } from '../focusForNow.js';
	import IconButton from '../IconButton.svelte';
	import LoadState from '../LoadState.svelte';
	import Skeleton from '../Skeleton.svelte';
	import Spinner from '../Spinner.svelte';
	import TextAction from '../TextAction.svelte';
	import type { LoadPhase } from '../types.js';
	import { priceRange, readableTicks } from './axes.js';
	import { candlesIn, toBuckets } from './candles.js';
	import { candlePaths } from './draw.js';
	import { keep } from './keep.js';
	import { panZoom } from './panZoom.svelte.js';
	import { fractionOf, priceAt } from './scale.js';
	import type { Candle, PriceChartLabels } from './types.js';
	import { clamp, initial, needsOlder, pan, ROOM, zoom, type Bounds, type View } from './view.js';

	interface Props {
		/** Oldest first, in the host's smallest units; intervals without trades left out. */
		candles: Candle[];
		/** How long each candle is, in milliseconds. */
		interval: number;
		/** The close before the first candle. `null` when nothing is older. */
		previousClose?: bigint | null;
		/** The chart's accessible name. */
		label: string;
		formatPrice: (price: bigint) => string;
		/** A price on the axis, where that differs. `step` is the gap between the axis's prices. */
		formatPriceAxis?: (price: bigint, step: bigint) => string;
		/** Shows a volume strip, where the candles have volumes. */
		formatVolume?: (volume: bigint) => string;
		/** The smallest step between two prices. */
		tick?: bigint;
		/**
		 * The time now, in epoch milliseconds: intervals up to it are drawn, flat without trades.
		 * Without it the last candle is the newest.
		 */
		now?: number;
		/** Whether there is older history, and where asking for it stands. */
		older?: 'more' | 'loading' | 'failed' | 'end';
		/** Asks for the candles before the first one. */
		onolder?: () => void;
		/** Which candle is read, whenever that or its figures change. `undefined` when none is. */
		onread?: (candle: Candle | undefined) => void;
		/** Where the host's first fetch stands. */
		state?: LoadPhase;
		/** Replaces the sentence of the `failed` state. */
		failure?: string;
		onretry?: () => void;
		/** Times on UTC's calendar, not the reader's. On from a day's interval up. */
		utc?: boolean;
		/** A candle's time as the tooltip and a screen reader get it. */
		formatTime?: (time: number) => string;
		/** A time on the axis. `spacing` is the gap between ticks in milliseconds. */
		formatTick?: (time: number, spacing: number) => string;
		/** Shown over the plot, at the left, such as a choice of interval. */
		actions?: Snippet;
		/** Buttons to go earlier, to the latest and to zoom. */
		controls?: boolean;
		/** Says under the plot how up and down candles look. */
		legend?: boolean;
		/** Makes a plain wheel zoom. Without it that takes Ctrl or Cmd, and the page scrolls. */
		wheelZoom?: boolean;
		/** Of the plot and its time axis: px, or a CSS length such as a variable a class sets. */
		height?: number | string;
		labels?: Partial<PriceChartLabels>;
		/** Describes the candles to a screen reader, instead of their count, span and prices. */
		summary?: string;
		class?: string;
	}

	let {
		candles,
		interval,
		previousClose = null,
		label,
		formatPrice,
		formatPriceAxis,
		formatVolume,
		tick = 1n,
		now,
		older = 'end',
		onolder,
		onread,
		state: phase = 'ready',
		failure,
		onretry,
		utc: inUtc,
		formatTime,
		formatTick,
		actions,
		controls = true,
		legend = true,
		wheelZoom = false,
		height = 320,
		labels,
		summary,
		class: className
	}: Props = $props();

	const id = $props.id();
	const summaryId = `${id}-summary`;
	/** The width assumed until the plot is measured, as on a server. */
	const ASSUMED = 600;
	/** What the time axis takes of `height`, about. */
	const AXIS = 30;
	const HOUR = 3_600_000;
	const DAY = 24 * HOUR;
	/** How long a resting mouse keeps a candle read, and with it the view and the price scale. */
	const REST_MS = 5000;

	let size = $derived(typeof height === 'number' ? `${height}px` : height);

	let words: PriceChartLabels = $derived({
		open: 'Open',
		high: 'High',
		low: 'Low',
		close: 'Close',
		volume: 'Volume',
		up: 'Up',
		down: 'Down',
		noTrades: 'No trades',
		empty: 'No trades yet',
		earlier: 'Earlier',
		latest: 'Latest',
		zoomIn: 'Zoom in',
		zoomOut: 'Zoom out',
		loadingOlder: 'Loading older prices',
		olderFailed: 'Could not load older prices',
		retry: 'Try again',
		start: 'Start of the history',
		...labels
	});
	let utc = $derived(inUtc ?? interval >= DAY);
	let axisText = $derived(formatPriceAxis ?? ((price: bigint) => formatPrice(price)));
	const yearOf = (time: number) =>
		utc ? new Date(time).getUTCFullYear() : new Date(time).getFullYear();
	let thisYear = $derived(yearOf(now ?? Date.now()));
	let timeText = $derived(
		formatTime ??
			((time: number) =>
				new Date(time).toLocaleString([], {
					day: 'numeric',
					month: 'short',
					year: interval >= DAY || yearOf(time) !== thisYear ? 'numeric' : undefined,
					timeZone: utc ? 'UTC' : undefined,
					...(interval >= DAY
						? {}
						: {
								hour: '2-digit',
								minute: '2-digit',
								second: interval < 60_000 ? '2-digit' : undefined
							})
				}))
	);

	let bucketed = $derived(toBuckets(candles, interval));
	let history = $derived({ ...bucketed, previousClose, interval });
	const toTime = (bucket: number) => history.origin + bucket * interval;
	const fromTime = (time: number) => Math.round((time - history.origin) / interval);

	/** The newest bucket there is, or `undefined` with nothing to draw. */
	let latestBucket = $derived.by(() => {
		const last = history.candles[history.candles.length - 1];
		if (last) {
			if (now === undefined) return last.bucket;
			return Math.max(last.bucket, last.bucket + Math.floor((now - last.start) / interval));
		}
		if (previousClose === null || now === undefined) return undefined;
		return Math.floor(now / interval);
	});
	let drawable = $derived(latestBucket !== undefined);
	/**
	 * Whether there is a plot. The lists drawn in it are empty without one: Svelte breaks when one
	 * gets new entries in the update that removes it, as when a host empties its data in an effect.
	 */
	let ready = $derived(phase === 'ready' && drawable);

	let gridElement = $state<HTMLElement>();
	let plot = $state<HTMLElement>();
	let gridWidth = $state(0);
	let plotWidth = $state(0);
	let plotHeight = $state(0);
	let rowHeight = $state(0);

	// What belongs to one interval and one mounted plot names its stage, and so lapses with it. An
	// effect that reset it would write state while Svelte removes the plot, which breaks the update.
	interface Stage {
		interval: number;
		plot?: HTMLElement;
		/** How many candles show until the reader pans or zooms. */
		count?: number;
	}
	let lastStage: Stage | undefined;
	let stage = $derived.by(() =>
		lastStage && lastStage.interval === interval && lastStage.plot === plot
			? lastStage
			: (lastStage = { interval, plot })
	);

	/** By the candle's start, so that new data doesn't move it. */
	const reading = new Reading<{ start: number; stage: Stage }>();
	let readStart = $derived.by(() => {
		const on = reading.on;
		if (!ready || !on || on.stage !== stage || latestBucket === undefined) return undefined;
		const bucket = fromTime(on.start);
		const first = history.candles[0]?.bucket ?? latestBucket;
		return bucket >= first && bucket <= latestBucket ? on.start : undefined;
	});

	const gestures = panZoom({
		pan: (px) => {
			if (plotWidth) show(pan(view, (-px / plotWidth) * view.count, bounds));
		},
		zoom: (factor, x) => {
			if (plotWidth) show(zoom(view, factor, left + (x / plotWidth) * view.count, bounds));
		},
		read: (event) => point(event, tipAbove(event)),
		tap: (event) => {
			if (reading.pointer && readStart !== undefined && startAt(event.clientX) === readStart) {
				reading.hide();
			} else point(event, tipAbove(event));
		},
		leave: () => reading.leave(),
		hide: () => reading.hide(),
		wheeled: (event) => {
			if (reading.pointer) point(event, reading.pointer.above);
		},
		wheelZoom: () => wheelZoom
	});

	/** While something is read or pressed, the newest bucket and the price scale stay. */
	let holding = $derived(readStart !== undefined || gestures.pressing(plot));

	let heldNewest: { time: number; stage: Stage } | undefined;
	let newest = $derived.by(() => {
		const current = latestBucket ?? 0;
		if (holding && heldNewest?.stage === stage) return Math.min(fromTime(heldNewest.time), current);
		heldNewest = latestBucket === undefined ? undefined : { time: toTime(current), stage };
		return current;
	});

	let width = $derived(plotWidth || ASSUMED);
	let tall = $derived(
		plotHeight || Math.max(1, (typeof height === 'number' ? height : 320) - AXIS)
	);

	let bounds: Bounds = $derived({
		first: history.candles[0]?.bucket ?? newest,
		newest,
		most: Math.floor(width / 2)
	});

	// Kept by a time rather than a bucket number, which older candles may count from elsewhere.
	let chosen = $state.raw<{
		stage: Stage;
		count: number;
		at: number;
		rest: number;
		latest: boolean;
	}>();
	let own = $derived(chosen?.stage === stage ? chosen : undefined);
	let latest = $derived(own?.latest ?? true);

	let view: View = $derived.by(() => {
		if (!own) {
			const first = initial({ ...bounds, most: Math.min(bounds.most, Math.floor(width / 6)) });
			if (!plotWidth || !drawable) return first;
			// The first view stays as wide as it is while candles come in.
			stage.count ??= first.count;
			return clamp({ count: stage.count, end: bounds.newest + 1 + ROOM }, bounds);
		}
		const end = own.latest ? bounds.newest + 1 + ROOM : fromTime(own.at) + own.rest;
		return clamp({ count: own.count, end }, bounds);
	});
	let left = $derived(view.end - view.count);

	function show(next: View) {
		const whole = Math.round(next.end);
		chosen = {
			stage,
			count: next.count,
			at: toTime(whole),
			rest: next.end - whole,
			latest: next.end > bounds.newest + 1 + ROOM - 1e-6
		};
	}

	let shown = $derived(
		drawable ? candlesIn(history, Math.floor(left), Math.ceil(view.end) - 1, newest) : []
	);
	let hasVolume = $derived(candles.some((candle) => candle.volume !== undefined));
	let strip = $derived(!!formatVolume && hasVolume);
	/** The part of the plot's height that the prices have. */
	let share = $derived(strip ? 0.77 : 1);

	interface Scale {
		low: bigint;
		high: bigint;
		maxVolume: bigint;
		end: number;
		count: number;
	}
	let held: Scale | undefined;
	let scale = $derived.by((): Scale => {
		let most = 0n;
		for (const candle of shown) if ((candle.volume ?? 0n) > most) most = candle.volume!;
		if (
			holding &&
			held &&
			held.end === view.end &&
			held.count === view.count &&
			most <= held.maxVolume &&
			shown.every((candle) => candle.low >= held!.low && candle.high <= held!.high)
		) {
			return held;
		}
		const range = priceRange(shown, tick) ?? { low: 0n, high: 1n };
		return (held = { ...range, maxVolume: most, end: view.end, count: view.count });
	});

	/** Where a price lies from the plot's top, as a fraction of its height. */
	const fromTop = (price: bigint): number => (1 - fractionOf(price, scale.low, scale.high)) * share;

	let paths = $derived(
		candlePaths(shown, {
			left,
			slot: width / view.count,
			y: (price) => fromTop(price) * tall,
			volumeTop: 0.84 * tall,
			volumeHeight: 0.16 * tall,
			maxVolume: strip ? scale.maxVolume : 0n
		})
	);

	let grid = $derived.by(() => {
		if (!ready) return [];
		const most = Math.max(2, Math.floor((tall * share) / 44));
		const { step, values } = readableTicks(scale.low, scale.high, most, tick, axisText);
		return values.map((value) => ({ value, text: axisText(value, step) }));
	});

	/** Holds room on the axis for the tags. */
	let sizer = $derived(
		[formatPrice(scale.low), formatPrice(scale.high)].reduce((a, b) =>
			labelWidth(b) > labelWidth(a) ? b : a
		)
	);

	let lastClose = $derived(history.candles[history.candles.length - 1]?.close ?? previousClose);
	/** At the edge when the price has left a scale that is held. */
	let tag = $derived.by(() => {
		if (lastClose === null) return undefined;
		const off = lastClose > scale.high ? 'above' : lastClose < scale.low ? 'below' : undefined;
		const at = off === 'above' ? 0 : off === 'below' ? share : fromTop(lastClose);
		return { at, off, text: formatPrice(lastClose) };
	});

	const centre = (bucket: number) => (bucket + 0.5 - left) / view.count;

	let times = $derived.by(() => {
		if (!ready) return [];
		const axis = timeAxis(formatTick ?? timeLabel, utc);
		// Local midnight is up to an hour before a day's bucket once the clocks have changed.
		const early = interval >= DAY ? HOUR : 0;
		return axis(toTime(left), toTime(view.end), rowWidth(width, rowHeight))
			.map(({ x, text }) => ({
				text,
				bucket: Math.floor((x + early - history.origin) / interval)
			}))
			.map((entry) => ({ ...entry, at: centre(entry.bucket) }))
			.filter(
				(entry, i, all) => entry.at >= 0 && entry.at <= 1 && entry.bucket !== all[i - 1]?.bucket
			);
	});

	const candleOn = (bucket: number) => candlesIn(history, bucket, bucket, newest)[0];

	let read = $derived(readStart === undefined ? undefined : candleOn(fromTime(readStart)));

	/** The start of the candle under `clientX`, or of the nearest one there is. */
	function startAt(clientX: number): number | undefined {
		if (!drawable || !plot || !plotWidth) return undefined;
		const x = (clientX - plot.getBoundingClientRect().left) / plotWidth;
		const bucket = Math.floor(left + x * view.count);
		return candleOn(Math.min(Math.max(bucket, bounds.first), newest))?.start;
	}

	let resting: ReturnType<typeof setTimeout> | undefined;
	$effect(() => () => clearTimeout(resting));

	function point(event: PointerEvent | WheelEvent, above: number) {
		const start = startAt(event.clientX);
		if (start === undefined || !gridElement) return;
		const box = gridElement.getBoundingClientRect();
		const pointer = { x: event.clientX - box.left, y: event.clientY - box.top, above };
		reading.point({ start, stage }, pointer);
		clearTimeout(resting);
		// A finger's reading stays until a press elsewhere, but a mouse is easily left lying.
		if (!('pointerType' in event) || event.pointerType === 'mouse') {
			resting = setTimeout(() => reading.leave(), REST_MS);
		}
	}

	/** Goes up when a key reads, or the focus comes, for the texts that wait for one. */
	let visits = $state(0);

	/** Reads by the keyboard, panning just enough to show the candle. */
	function step(bucket: number) {
		const found = candleOn(bucket);
		if (!found) return;
		visits += 1;
		reading.key({ start: found.start, stage });
		if (bucket < left) show(pan(view, bucket - left, bounds));
		else if (bucket + 1 > view.end) {
			const end = bucket >= newest ? newest + 1 + ROOM : bucket + 1;
			show(pan(view, end - view.end, bounds));
		}
	}

	function pressOutside(event: PointerEvent) {
		// What a finger or pen read stays until a press elsewhere.
		if (reading.pointer && !gridElement?.contains(event.target as Node)) reading.hide();
	}

	/** Whether the candle read is in view, and where its middle then is. */
	let at = $derived.by(() => {
		if (!read) return undefined;
		const x = centre(read.bucket);
		return x >= 0 && x <= 1 ? x : undefined;
	});

	/** The pointer's height over the prices, and the price there. */
	let cross = $derived.by(() => {
		const pointer = reading.pointer;
		if (!pointer || at === undefined || !plot || !plotHeight) return undefined;
		const y = (pointer.y - plot.offsetTop) / plotHeight;
		if (y < 0 || y > share) return undefined;
		return { y, text: formatPrice(priceAt(y / share, scale.low, scale.high, tick)) };
	});

	let anchor = $derived.by((): { x: number; y: number; above?: number } | undefined => {
		if (!read || at === undefined || !plot || !plotWidth) return undefined;
		const x = plot.offsetLeft + at * plotWidth;
		const pointer = reading.pointer;
		if (pointer) return { x, y: pointer.y, above: pointer.above };
		return { x, y: plot.offsetTop + fromTop(read.high) * plotHeight };
	});

	let rows = $derived.by(() => {
		if (!read || !anchor) return [];
		if (!read.traded) return [{ name: words.close, value: formatPrice(read.close) }];
		const found = [
			{ name: words.open, value: formatPrice(read.open) },
			{ name: words.high, value: formatPrice(read.high) },
			{ name: words.low, value: formatPrice(read.low) },
			{ name: words.close, value: formatPrice(read.close) }
		];
		if (formatVolume && read.volume !== undefined) {
			found.push({ name: words.volume, value: formatVolume(read.volume) });
		}
		return found;
	});

	// A screen reader may speak these whenever they change, so they wait for a candle to close.
	const keptStop = keep<ReturnType<typeof candleOn>>();
	const keptFigures = keep<ReturnType<typeof figures>>();
	let spokenAt = $derived(
		[visits, history.candles.length, history.candles[0]?.start, latestBucket, interval].join(' ')
	);

	function stopText(stop: number): string {
		const current = candleOn(bounds.first + stop);
		const candle = keptStop(`${spokenAt} ${current?.start}`, () => current);
		if (!candle) return '';
		const values = candle.traded
			? [
					`${words.open} ${formatPrice(candle.open)}`,
					`${words.high} ${formatPrice(candle.high)}`,
					`${words.low} ${formatPrice(candle.low)}`,
					`${words.close} ${formatPrice(candle.close)}`,
					...(formatVolume && candle.volume !== undefined
						? [`${words.volume} ${formatVolume(candle.volume)}`]
						: [])
				]
			: [words.noTrades, `${words.close} ${formatPrice(candle.close)}`];
		return `${timeText(candle.start)}: ${values.join(', ')}`;
	}

	function figures() {
		const held = history.candles;
		if (!held.length) return undefined;
		let low = held[0].low;
		let high = held[0].high;
		let up = 0;
		let down = 0;
		for (const candle of held) {
			if (candle.low < low) low = candle.low;
			if (candle.high > high) high = candle.high;
			if (candle.close > candle.open) up += 1;
			else if (candle.close < candle.open) down += 1;
		}
		return {
			count: held.length,
			first: held[0].start,
			last: held[held.length - 1],
			low,
			high,
			up,
			down
		};
	}
	let description = $derived.by(() => {
		if (summary !== undefined) return summary;
		const held = keptFigures(spokenAt, figures);
		if (!held) {
			const close = previousClose === null ? '' : ` ${words.close} ${formatPrice(previousClose)}.`;
			return `${words.noTrades}.${close}`;
		}
		const count = `${held.count} ${held.count === 1 ? 'candle' : 'candles'}`;
		return `${count}, from ${timeText(held.first)} to ${timeText(held.last.start)}. ${words.up} ${held.up}, ${words.down} ${held.down}. Lowest ${formatPrice(held.low)}, highest ${formatPrice(held.high)}, latest ${formatPrice(held.last.close)}.`;
	});

	// The host may write state in these, which has to wait until Svelte is done with this change.
	const FIGURES = ['start', 'open', 'high', 'low', 'close', 'volume'] as const;
	let told: Candle | undefined;
	$effect(() => {
		const candle: Candle | undefined = read && {
			start: read.start,
			open: read.open,
			high: read.high,
			low: read.low,
			close: read.close,
			volume: read.volume
		};
		if (FIGURES.every((name) => candle?.[name] === told?.[name])) return;
		const timer = setTimeout(() => {
			told = candle;
			onread?.(candle);
		});
		return () => clearTimeout(timer);
	});
	$effect(() => () => {
		const tell = onread;
		if (told) setTimeout(() => tell?.(undefined));
	});

	// Once for each first candle, so that an answer with nothing in it can't loop.
	let asked: string | undefined;
	$effect(() => {
		const first = `${interval}:${history.candles[0]?.start}`;
		if (first !== asked || older === 'failed' || phase !== 'ready') asked = undefined;
		if (first === asked || older !== 'more' || phase !== 'ready' || !drawable || !plotWidth) return;
		if (!needsOlder(view, bounds)) return;
		const timer = setTimeout(() => {
			asked = first;
			onolder?.();
		});
		return () => clearTimeout(timer);
	});

	let root = $state<HTMLElement>();
	let waiting = $state<HTMLElement>();
	// The `LoadState` goes as a whole when the data is in, and the focus it held would go with it.
	$effect.pre(() => {
		if (phase !== 'ready') return;
		untrack(() => {
			const page = waiting?.ownerDocument;
			if (!page || !waiting?.contains(page.activeElement)) return;
			void settled().then(() => {
				if (!root || page.activeElement !== page.body) return;
				focusableForNow(root);
				root.focus({ preventScroll: true });
			});
		});
	});

	let statusElement = $state<HTMLElement>();
	function askAgain() {
		// The button is about to go, and the focus with it.
		statusElement?.focus();
		onolder?.();
	}

	let atStart = $derived(
		left <= bounds.first && bounds.newest + 1 + ROOM - bounds.first > view.count
	);

	let buttons = $derived.by(() => {
		const to = (next: View) => ({
			off: next.end === view.end && next.count === view.count,
			go: () => show(next)
		});
		const middle = latest ? view.end : view.end - view.count / 2;
		return [
			{ name: words.earlier, icon: CaretLeftIcon, ...to(pan(view, -view.count * 0.75, bounds)) },
			{
				name: words.latest,
				icon: CaretLineRightIcon,
				off: latest,
				go: () => show({ count: view.count, end: bounds.newest + 1 + ROOM })
			},
			{ name: words.zoomOut, icon: MinusIcon, ...to(zoom(view, 1.5, middle, bounds)) },
			{ name: words.zoomIn, icon: PlusIcon, ...to(zoom(view, 1 / 1.5, middle, bounds)) }
		];
	});

	const tagClass = 'justify-self-start rounded-control px-1';
	const axisClass =
		'relative col-start-2 row-start-1 flex h-0 items-center self-start font-mono text-2xs whitespace-nowrap tabular-nums';
</script>

<svelte:document onpointerdowncapture={pressOutside} />

<div bind:this={root} class={cn('relative min-w-0', className)}>
	{#if actions || (controls && ready)}
		<div class="flex flex-wrap items-center gap-2">
			{@render actions?.()}
			{#if controls && ready}
				<div class="ml-auto flex items-center gap-0.5">
					{#each buttons as button (button.icon)}
						<IconButton
							size="sm"
							label={button.name}
							tooltipSide="right"
							icon={button.icon}
							aria-disabled={button.off ? 'true' : undefined}
							onclick={() => {
								if (!button.off) button.go();
							}}
						/>
					{/each}
				</div>
			{/if}
		</div>
	{/if}

	{#if phase !== 'ready'}
		{#snippet placeholder()}
			<Skeleton class="w-full" style="height: {size}" />
		{/snippet}
		<div bind:this={waiting} class="grid content-center pt-2" style:min-height={size}>
			<LoadState
				state={phase}
				loading={placeholder}
				texts={failure === undefined ? undefined : { failed: failure }}
				{onretry}
			/>
		</div>
	{:else if !drawable}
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
			class="relative grid grid-cols-[minmax(0,1fr)_auto] grid-rows-[minmax(0,1fr)_auto] gap-x-2 pt-2 select-none"
			style:height={size}
		>
			<div
				bind:this={plot}
				bind:clientWidth={plotWidth}
				bind:clientHeight={plotHeight}
				class="relative col-start-1 row-start-1 min-w-0 cursor-crosshair touch-pan-y [-webkit-touch-callout:none] has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-focus"
				role="presentation"
				onfocusin={() => (visits += 1)}
				{...gestures.events}
				{@attach gestures.attach}
			>
				<!-- Sized in whole px once measured, since stretching by a fraction blurs the candles. -->
				<svg
					aria-hidden="true"
					viewBox="0 0 {width} {tall}"
					preserveAspectRatio="none"
					class="absolute inset-0 size-full overflow-hidden"
					style:width={plotWidth ? `${plotWidth}px` : undefined}
					style:height={plotHeight ? `${plotHeight}px` : undefined}
					fill="none"
					shape-rendering="crispEdges"
				>
					{#each grid as { value } (value)}
						<path d="M0,{Math.round(fromTop(value) * tall) + 0.5}H{width}" class="stroke-line" />
					{/each}
					<path d="M0,{tall - 0.5}H{width}" class="stroke-line-strong" />
					<g fill-opacity="0.4">
						<path d={paths.volumeUp} class="fill-green" />
						<path d={paths.volumeDown} class="fill-red" />
						<path d={paths.volumeSame} class="fill-ink-muted" />
					</g>
					{#if tag && !tag.off}
						<path
							d="M0,{Math.round(tag.at * tall) + 0.5}H{width}"
							class="stroke-ink-faint"
							stroke-dasharray="4 4"
						/>
					{/if}
					<path d={paths.quiet} class="stroke-ink-faint" />
					<path d={paths.same} class="stroke-ink-muted" />
					<path d={paths.up.wicks} class="stroke-green" />
					<path d={paths.up.hollow} class="stroke-green" />
					<path d={paths.up.thin} class="fill-green" fill-opacity="0.5" />
					<path d={paths.down.wicks} class="stroke-red" />
					<path d={paths.down.bodies} class="fill-red" />
					{#if at !== undefined}
						<path d="M{Math.round(at * width) + 0.5},0V{tall}" class="stroke-line-strong" />
					{/if}
					{#if cross}
						<path
							d="M0,{Math.round(cross.y * tall) + 0.5}H{width}"
							class="stroke-ink-faint"
							stroke-dasharray="4 4"
						/>
					{/if}
				</svg>

				{#if strip && scale.maxVolume > 0n}
					<span
						aria-hidden="true"
						class="pointer-events-none absolute bottom-[16%] left-0 text-2xs whitespace-nowrap text-ink-muted tabular-nums"
					>
						{words.volume}
						{formatVolume!(scale.maxVolume)}
					</span>
				{/if}

				<Scrub
					count={newest - bounds.first + 1}
					index={read ? read.bucket - bounds.first : null}
					rest={Math.min(Math.max(Math.floor(view.end - 0.5), bounds.first), newest) - bounds.first}
					valueText={stopText}
					{label}
					describedby={summaryId}
					onread={(stop) => step(bounds.first + stop)}
					onhide={() => reading.hide()}
					onblur={() => reading.blur()}
				/>
			</div>

			<!-- All in one cell, so that the widest sets the column. -->
			<span aria-hidden="true" class={cn(axisClass, tagClass, 'invisible')}>{sizer}</span>
			{#each grid as { value, text } (value)}
				<span
					aria-hidden="true"
					class={cn(
						axisClass,
						tagClass,
						'text-ink-muted',
						[tag?.at, cross?.y].some(
							(at) => at !== undefined && Math.abs(fromTop(value) - at) * tall <= 18
						) && 'invisible'
					)}
					style:top="{fromTop(value) * 100}%"
				>
					{text}
				</span>
			{/each}
			{#if tag}
				<span
					aria-hidden="true"
					class={cn(axisClass, 'justify-self-start')}
					style:top="{tag.at * 100}%"
				>
					{#if tag.off}
						<!-- In the gap before the tag, so that the axis keeps its width. -->
						<span class="absolute right-full flex text-ink">
							{#if tag.off === 'above'}
								<CaretUpIcon size={9} weight="bold" />
							{:else}
								<CaretDownIcon size={9} weight="bold" />
							{/if}
						</span>
					{/if}
					<span class="rounded-control bg-ink px-1 text-canvas">{tag.text}</span>
				</span>
			{/if}
			{#if cross}
				<span
					aria-hidden="true"
					class={cn(axisClass, 'justify-self-start')}
					style:top="{cross.y * 100}%"
				>
					<span class="rounded-control bg-surface-strong px-1 text-ink">{cross.text}</span>
				</span>
			{/if}

			<div
				bind:clientHeight={rowHeight}
				aria-hidden="true"
				class="relative col-start-1 row-start-2 mt-1 h-[1.5em] text-2xs"
			>
				{#each times as entry (entry.bucket)}
					<span
						class="absolute -translate-x-1/2 font-sans whitespace-nowrap text-ink-muted tabular-nums"
						style:left={labelLeft(entry.text, entry.at)}
					>
						{entry.text}
					</span>
				{/each}
			</div>

			{#if read && anchor}
				<ChartTip x={anchor.x} y={anchor.y} above={anchor.above} beside={12} within={gridWidth}>
					<div aria-hidden="true" class="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3">
						<p class="col-span-2 flex justify-between gap-x-3 text-2xs text-ink-muted">
							{timeText(read.start)}
							{#if read.close !== read.open}
								<span>{read.close > read.open ? words.up : words.down}</span>
							{/if}
						</p>
						{#if !read.traded}
							<p class="col-span-2 text-2xs text-ink-muted">{words.noTrades}</p>
						{/if}
						{#each rows as row (row.name)}
							<span class="min-w-0 text-2xs wrap-anywhere text-ink-muted">{row.name}</span>
							<span class="text-right font-mono text-sm tabular-nums">{row.value}</span>
						{/each}
					</div>
				</ChartTip>
			{/if}
		</div>
		<p id={summaryId} class="sr-only top-0 left-0">{description}</p>

		<div
			class="mt-1.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs text-ink-muted"
		>
			{#if legend}
				<ul class="flex flex-wrap items-center gap-x-4">
					<li class="flex items-center gap-1.5">
						<span
							aria-hidden="true"
							class="size-2.5 border border-green forced-color-adjust-none"
						></span>
						{words.up}
					</li>
					<li class="flex items-center gap-1.5">
						<span aria-hidden="true" class="size-2.5 bg-red forced-color-adjust-none"></span>
						{words.down}
					</li>
				</ul>
			{/if}
			<div
				bind:this={statusElement}
				role="status"
				tabindex="-1"
				class="ml-auto flex min-w-0 items-center justify-end gap-2 text-right"
			>
				{#if older === 'loading'}
					<span aria-hidden="true" class="flex"><Spinner /></span>
					{words.loadingOlder}
				{:else if older === 'failed'}
					{words.olderFailed}
					<TextAction onclick={askAgain}>{words.retry}</TextAction>
				{:else if older === 'end' && atStart}
					{words.start}
				{/if}
			</div>
		</div>
	{/if}
</div>
