<script lang="ts">
	import { Dialog } from 'bits-ui';
	import ArrowsInIcon from 'phosphor-svelte/lib/ArrowsInIcon';
	import CaretLeftIcon from 'phosphor-svelte/lib/CaretLeftIcon';
	import CaretRightIcon from 'phosphor-svelte/lib/CaretRightIcon';
	import MagnifyingGlassMinusIcon from 'phosphor-svelte/lib/MagnifyingGlassMinusIcon';
	import MagnifyingGlassPlusIcon from 'phosphor-svelte/lib/MagnifyingGlassPlusIcon';
	import XIcon from 'phosphor-svelte/lib/XIcon';
	import type { Snippet } from 'svelte';
	import { MediaQuery } from 'svelte/reactivity';
	import { cn } from '../cn.js';
	import IconButton from '../IconButton.svelte';
	import { createOverlay } from '../overlay.svelte.js';
	import { scrimMotion } from '../overlayMotion.js';
	import type { PictureView } from './pictureView.svelte.js';
	import type { ViewerImage, ViewerLabels } from './types.js';
	import { viewerGestures } from './viewerGestures.js';
	import ViewerSlide from './ViewerSlide.svelte';

	interface Props {
		images: ViewerImage[];
		/** Which of them is shown. One out of range is set to the nearest while the viewer is open. */
		index?: number;
		/**
		 * Set before `images` is filled, it waits for the first picture. Emptying `images` while the viewer
		 * is open closes it and sets this to false.
		 */
		open?: boolean;
		/** The accessible name of the dialog. */
		label?: string;
		labels?: Partial<ViewerLabels>;
		/**
		 * Buttons for the picture shown, before Close: `IconButton`s with `variant="overlay"`. More than two
		 * belong in a `Menu` on a phone, where the row would wrap.
		 */
		actions?: Snippet<[ViewerImage, number]>;
		/** Whether Back closes it. */
		history?: boolean;
		/**
		 * On opening, focus moves into the viewer and stays there until it closes. Set false only for a
		 * viewer shown open as an illustration: it then neither takes focus nor holds it, does not lock
		 * the page's scroll, and leaves Back, Tab, the wheel, swipes and pinches alone.
		 */
		trapFocus?: boolean;
		class?: string;
	}

	let {
		images,
		index = $bindable(0),
		open = $bindable(),
		label = 'Pictures',
		labels,
		actions,
		history: useHistory = true,
		trapFocus = true,
		class: className
	}: Props = $props();

	const text = $derived<ViewerLabels>({
		close: 'Close',
		previous: 'Previous picture',
		next: 'Next picture',
		zoomIn: 'Zoom in',
		zoomOut: 'Zoom out',
		whole: 'Whole picture',
		loading: 'Loading',
		failed: 'Could not load this picture',
		retry: 'Try again',
		count: (n, total) => `${n} of ${total}`,
		...labels
	});

	const isOpen = $derived((open ?? false) && images.length > 0);

	// While it closes it goes on showing the last pictures. A copy, since a caller may empty the array.
	let last = { images: [] as ViewerImage[], index: 0 };
	const shown = $derived.by(() => {
		if (isOpen) {
			const at = Math.min(images.length - 1, Math.max(0, Math.trunc(index) || 0));
			last = { images: images.slice(), index: at };
		}
		return last;
	});
	const at = $derived(shown.index);
	const count = $derived(shown.images.length);
	const image = $derived(shown.images[at]);
	const several = $derived(count > 1);
	const near = $derived([at - 1, at, at + 1].filter((i) => i >= 0 && i < count));

	let shownOpen = false;
	$effect(() => {
		if (!isOpen && open && shownOpen) open = false;
		shownOpen = isOpen;
	});

	$effect(() => {
		if (isOpen && index !== at) index = at;
	});

	// The portal joins the page when the viewer opens, so that it lies over a dialog it was opened from
	// even where that one comes later in the markup.
	let leaving = $state(false);
	$effect(() => {
		if (isOpen) leaving = true;
	});

	createOverlay({
		open: () => isOpen,
		close: () => (open = false),
		sheet: () => false,
		history: () => useHistory && trapFocus,
		backs: 'always'
	});

	const uid = $props.id();
	const short = new MediaQuery('(max-height: 499.98px) and (min-width: 30rem)');

	let content = $state<HTMLElement | null>(null);
	let view = $state.raw<PictureView>();
	let width = $state(0);
	let height = $state(0);
	let bar = $state(0);
	let safeTop = $state(0);
	let safeRight = $state(0);
	let safeBottom = $state(0);
	let safeLeft = $state(0);
	let swipe = $state(0);
	let held = $state(false);
	let hidden = $state(false);

	// A step of one slides there, a jump further doesn't.
	let before = -1;
	let jumped = $derived.by(() => {
		const jump = before >= 0 && Math.abs(at - before) > 1;
		before = at;
		return jump;
	});

	$effect(() => {
		void at;
		hidden = false;
	});

	$effect(() => {
		if (!isOpen) return;
		hidden = false;
		swipe = 0;
		held = false;
		view?.reset();
	});

	const settled = $derived(Boolean(view && (view.loaded || view.failed)));
	const usable = $derived(view && !view.failed ? view : undefined);
	const canZoomIn = $derived(usable !== undefined && usable.zoom < usable.largest);
	const zoomed = $derived(usable?.zoomed ?? false);
	/** What is left of the backdrop while the picture is dragged down. */
	const dim = $derived(1 - Math.min((view?.pull ?? 0) / 400, 0.7));

	function go(next: number) {
		index = next;
	}

	const gestures = viewerGestures({
		view: () => view,
		open: () => isOpen,
		index: () => at,
		count: () => count,
		modal: () => trapFocus,
		go,
		swipe: (x) => {
			held = x !== null;
			if (held) jumped = false;
			swipe = x ?? 0;
		},
		close: () => (open = false),
		toggleControls: () => (hidden = !hidden),
		showControls: () => (hidden = false)
	});

	// The keys only work while the focus is in here. A step makes the slide that had it inert, and a
	// narrower window hides some buttons.
	$effect(() => {
		void [at, image, width];
		if (!isOpen || !trapFocus) return;
		const frame = requestAnimationFrame(() => {
			const focused = document.activeElement;
			const lost =
				focused === document.body ||
				(content?.contains(focused) &&
					(focused?.closest('[inert]') || focused?.getClientRects().length === 0));
			if (lost) content?.focus({ preventScroll: true });
		});
		return () => cancelAnimationFrame(frame);
	});

	function openAutoFocus(event: Event) {
		// The dialog itself takes the focus, so that no button shows its tooltip.
		event.preventDefault();
		if (trapFocus) content?.focus({ preventScroll: true });
	}

	const touchable = $derived(hidden ? 'pointer-events-none' : 'pointer-events-auto');
	const chrome = $derived(cn('transition-opacity duration-base', hidden && 'opacity-0'));
	const step = $derived(
		cn(
			'absolute max-md:bottom-[calc(var(--spacing-safe-bottom)+--spacing(3))] md:top-1/2 md:-translate-y-1/2',
			chrome,
			touchable
		)
	);
</script>

<!--
@component
A picture over the whole window, or several, with zoom by pinch, wheel, double press and keys. The
caller holds which one is open, and whatever can be done with a picture goes in `actions`.
-->

<Dialog.Root
	bind:open={() => isOpen, (next) => (open = next)}
	onOpenChangeComplete={(opened) => (leaving = opened)}
>
	{#if isOpen || leaving}
		<Dialog.Portal>
			<Dialog.Overlay
				class={cn(
					'fixed inset-0 z-60 bg-overlay-strong',
					scrimMotion,
					isOpen && dim < 1 && 'transition-none'
				)}
				style={isOpen && dim < 1 ? `opacity: ${dim}` : undefined}
			/>
			<Dialog.Content
				bind:ref={content}
				{trapFocus}
				preventScroll={trapFocus}
				aria-label={label}
				aria-describedby="{uid}-status"
				onOpenAutoFocus={openAutoFocus}
				interactOutsideBehavior="ignore"
			>
				{#snippet child({ props })}
					<div
						{...props}
						data-full-window={trapFocus ? '' : undefined}
						{@attach gestures}
						bind:clientWidth={width}
						bind:clientHeight={height}
						style:background-color={dim < 1
							? `color-mix(in srgb, var(--color-overlay-strong) ${dim * 100}%, transparent)`
							: undefined}
						class={cn(
							'fixed inset-0 z-61 overflow-hidden bg-overlay-strong text-on-overlay outline-none select-none',
							trapFocus && 'touch-none',
							scrimMotion,
							'forced-colors:bg-[Canvas]',
							className
						)}
					>
						<div aria-hidden="true" class="invisible absolute top-0 left-0">
							<div class="h-safe-top" bind:offsetHeight={safeTop}></div>
							<div class="h-safe-bottom" bind:offsetHeight={safeBottom}></div>
							<div class="w-safe-left" bind:offsetWidth={safeLeft}></div>
							<div class="w-safe-right" bind:offsetWidth={safeRight}></div>
						</div>

						<div
							class={cn(
								'absolute inset-0',
								!held &&
									!jumped &&
									'transition-[translate] duration-slow ease-enter motion-reduce:transition-none'
							)}
							style:translate="calc({-at} * (100% + 1rem) + {swipe}px)"
						>
							{#each near as i (`${i} ${shown.images[i].src}`)}
								<div
									class="absolute top-0 size-full"
									style:left="calc({i} * (100% + 1rem))"
									inert={i !== at}
									aria-hidden={i !== at ? 'true' : undefined}
								>
									<ViewerSlide
										image={shown.images[i]}
										labels={text}
										current={i === at}
										load={i === at || settled}
										stage={{ width, height }}
										insets={{
											top: safeTop,
											right: safeRight,
											bottom: safeBottom,
											left: safeLeft,
											bar
										}}
										short={short.current}
										{several}
										quiet={hidden}
										onview={(next) => (view = next)}
										ongone={(gone) => {
											if (view === gone) view = undefined;
										}}
										onfail={() => (hidden = false)}
										onretry={() => content?.focus({ preventScroll: true })}
									/>
								</div>
							{/each}
						</div>

						<div
							class="pointer-events-none absolute inset-0"
							onfocusin={() => (hidden = false)}
							role="presentation"
						>
							<div
								bind:offsetHeight={bar}
								class={cn(
									'absolute inset-x-0 top-0 flex items-center gap-2 pb-3',
									'pt-[calc(var(--spacing-safe-top)+--spacing(3))]',
									'pr-[calc(var(--spacing-safe-right)+--spacing(3))] pl-[calc(var(--spacing-safe-left)+--spacing(3))]',
									chrome
								)}
							>
								{#if several}
									<span
										aria-hidden="true"
										data-viewer-own
										class={cn(
											'rounded-control bg-overlay-strong px-2.5 py-1 text-sm whitespace-nowrap tabular-nums',
											touchable
										)}
									>
										{text.count(at + 1, count)}
									</span>
								{/if}
								<div
									data-viewer-own
									class={cn(
										'ml-auto flex min-w-0 flex-wrap items-center justify-end gap-2',
										touchable
									)}
								>
									<IconButton
										variant="overlay"
										size="md"
										tooltipSide="right"
										label={text.zoomOut}
										icon={MagnifyingGlassMinusIcon}
										class="max-md:hidden"
										aria-disabled={!zoomed}
										onclick={() => {
											if (!zoomed) return;
											usable?.zoomAt(undefined, usable.zoom / 1.5, true);
											usable?.settle();
										}}
									/>
									<IconButton
										variant="overlay"
										size="md"
										tooltipSide="right"
										label={text.zoomIn}
										icon={MagnifyingGlassPlusIcon}
										class="max-md:hidden"
										aria-disabled={!canZoomIn}
										onclick={() => {
											if (canZoomIn) usable?.zoomAt(undefined, usable.zoom * 1.5, true);
										}}
									/>
									<IconButton
										variant="overlay"
										size="md"
										tooltipSide="right"
										label={text.whole}
										icon={ArrowsInIcon}
										class="max-md:hidden"
										aria-disabled={!zoomed}
										onclick={() => {
											if (zoomed) usable?.whole(true);
										}}
									/>
									<IconButton
										variant="overlay"
										size="md"
										tooltipSide="right"
										label={zoomed ? text.whole : text.zoomIn}
										icon={zoomed ? ArrowsInIcon : MagnifyingGlassPlusIcon}
										class="md:hidden"
										aria-disabled={!usable}
										onclick={() => {
											if (zoomed) usable?.whole(true);
											else usable?.zoomAt(undefined, usable.double, true);
										}}
									/>
									{@render actions?.(image, at)}
									<IconButton
										variant="overlay"
										size="md"
										tooltipSide="right"
										label={text.close}
										icon={XIcon}
										onclick={() => (open = false)}
									/>
								</div>
							</div>

							{#if several}
								<IconButton
									variant="overlay"
									size="md"
									tooltipSide="right"
									label={text.previous}
									icon={CaretLeftIcon}
									class={cn(step, 'left-[calc(var(--spacing-safe-left)+--spacing(3))]')}
									aria-disabled={at === 0}
									onclick={() => {
										if (at > 0) go(at - 1);
									}}
								/>
								<IconButton
									variant="overlay"
									size="md"
									tooltipSide="right"
									label={text.next}
									icon={CaretRightIcon}
									class={cn(step, 'right-[calc(var(--spacing-safe-right)+--spacing(3))]')}
									aria-disabled={at === count - 1}
									onclick={() => {
										if (at < count - 1) go(at + 1);
									}}
								/>
							{/if}
						</div>

						<span id="{uid}-status" role="status" class="sr-only top-0 left-0">
							{#if image}
								{several ? `${text.count(at + 1, count)}: ` : ''}{image.name ?? image.alt}
							{/if}
						</span>
					</div>
				{/snippet}
			</Dialog.Content>
		</Dialog.Portal>
	{/if}
</Dialog.Root>
