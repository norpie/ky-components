<script lang="ts">
	import { onDestroy } from 'svelte';
	import { trackBottomBar } from '../bottomBar.js';
	import Button from '../Button.svelte';
	import { cn } from '../cn.js';
	import Spinner from '../Spinner.svelte';
	import { PictureView, sizeOf, type Rect } from './pictureView.svelte.js';
	import type { ViewerImage, ViewerLabels } from './types.js';

	interface Props {
		image: ViewerImage;
		labels: ViewerLabels;
		current: boolean;
		/** Whether the full picture may be fetched yet. */
		load: boolean;
		/** The viewer's size. */
		stage: { width: number; height: number };
		/** The safe areas, and how tall the top bar is. */
		insets: { top: number; right: number; bottom: number; left: number; bar: number };
		/** A window too low to keep the picture clear of the bars. */
		short: boolean;
		/** Whether there are buttons for previous and next. */
		several: boolean;
		/** The controls and the caption are hidden. */
		quiet: boolean;
		onview: (view: PictureView) => void;
		/** The slide is going, and its view with it. */
		ongone: (view: PictureView) => void;
		onfail: () => void;
		/** Before the button that was pressed goes. */
		onretry: () => void;
	}

	let {
		image,
		labels,
		current,
		load,
		stage,
		insets,
		short,
		several,
		quiet,
		onview,
		ongone,
		onfail,
		onretry
	}: Props = $props();

	/** The height of the caption with the room under it. */
	let foot = $state(0);
	let captionRoom = $state(0);
	let captionHeight = $state(0);
	const captionScrolls = $derived(captionHeight > captionRoom + 1);
	let previewFailed = $state(false);
	let attempt = $state(0);

	let asked = false;
	const started = $derived.by(() => (asked ||= load));

	const area = $derived.by((): Rect => {
		const top = short ? insets.top : Math.max(insets.top, insets.bar);
		const bottom = short ? insets.bottom : Math.max(insets.bottom, foot);
		return {
			left: insets.left,
			top,
			width: Math.max(0, stage.width - insets.left - insets.right),
			height: Math.max(0, stage.height - top - bottom)
		};
	});

	const view = new PictureView(
		() => (image.width && image.height ? { width: image.width, height: image.height } : undefined),
		() => area
	);

	$effect(() => {
		if (current) onview(view);
		else view.reset();
	});
	// Its deriveds die with this slide, and must not be read after.
	onDestroy(() => ongone(view));

	const loaded = $derived(view.loaded !== undefined);
	const caption = $derived(Boolean(image.name || image.caption));

	function fail() {
		view.failed = true;
		view.reset();
		if (current) onfail();
	}

	function retry() {
		onretry();
		view.failed = false;
		attempt++;
	}

	const track = (node: HTMLElement) => (current ? trackBottomBar(node) : undefined);

	const picture = 'absolute inset-0 size-full object-contain';
	const plate = 'rounded-panel bg-overlay-strong';
	const middle = 'pointer-events-none absolute inset-0 flex items-center justify-center p-4';
</script>

<figure class="absolute inset-0">
	<div
		data-viewer-picture
		class={cn(
			'absolute',
			view.smooth && 'transition-transform duration-base ease-move motion-reduce:transition-none'
		)}
		style:left="{area.left + (area.width - view.size.width) / 2}px"
		style:top="{area.top + (area.height - view.size.height) / 2}px"
		style:width="{view.size.width}px"
		style:height="{view.size.height}px"
		style:transform="translate({view.x}px, {view.y + view.pull}px) scale({view.zoom})"
	>
		{#if image.preview && !previewFailed}
			<img
				src={image.preview}
				alt=""
				draggable="false"
				class={cn(picture, loaded && 'opacity-0 transition-opacity delay-200 duration-instant')}
				onload={(event) => (view.previewed = sizeOf(event.currentTarget as HTMLImageElement, true))}
				onerror={() => (previewFailed = true)}
			/>
		{/if}
		<!-- Without an address yet, it is still loading. -->
		{#if started && image.src && !view.failed}
			{#key attempt}
				<img
					src={image.src}
					alt={image.alt}
					draggable="false"
					class={cn(picture, 'transition-opacity duration-base', !loaded && 'opacity-0')}
					onload={(event) => (view.loaded = sizeOf(event.currentTarget as HTMLImageElement))}
					onerror={fail}
				/>
			{/key}
		{/if}
	</div>

	{#if view.failed}
		<div class={middle}>
			<div
				data-viewer-own
				role={current ? 'alert' : undefined}
				class={cn(plate, 'pointer-events-auto flex flex-col items-center gap-3 px-5 py-4')}
			>
				<p class="text-center text-sm">{labels.failed}</p>
				<Button variant="overlay" onclick={retry}>{labels.retry}</Button>
			</div>
		</div>
	{:else if !loaded}
		<div class={middle}>
			<span
				data-reduced-motion="keep"
				class="flex rounded-full bg-overlay-strong p-3 transition-opacity delay-300 duration-base starting:opacity-0"
			>
				<Spinner label={labels.loading} class="size-6 border-on-overlay/30 border-t-on-overlay" />
			</span>
		</div>
	{/if}

	<figcaption
		{@attach track}
		bind:offsetHeight={foot}
		class={cn(
			'pointer-events-none absolute inset-x-0 bottom-0 flex justify-center',
			'pt-3 pr-[calc(var(--spacing-safe-right)+--spacing(3))] pb-[calc(var(--spacing-safe-bottom)+--spacing(3))] pl-[calc(var(--spacing-safe-left)+--spacing(3))]',
			// On a phone it lies between the buttons for previous and next.
			several && [
				'max-md:min-h-[calc(var(--spacing-safe-bottom)+var(--viewer-button)+--spacing(6))] max-md:items-center',
				'max-md:pr-[calc(var(--spacing-safe-right)+var(--viewer-button)+--spacing(5))] max-md:pl-[calc(var(--spacing-safe-left)+var(--viewer-button)+--spacing(5))]',
				'max-md:[--viewer-button:max(--spacing(9),var(--touch-size,0px))]'
			],
			'transition-opacity duration-base',
			quiet && 'opacity-0'
		)}
	>
		{#if caption}
			<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
			<div
				data-viewer-own="caption"
				bind:clientHeight={captionRoom}
				tabindex={captionScrolls ? 0 : undefined}
				class={cn(
					plate,
					'max-h-[30dvh] max-w-[40rem] touch-pan-y overflow-y-auto text-center text-sm wrap-anywhere',
					captionScrolls && 'overscroll-contain',
					quiet ? 'pointer-events-none' : 'pointer-events-auto'
				)}
			>
				<div bind:offsetHeight={captionHeight} class="px-4 py-2">
					{#if image.name}<p class="font-semibold">{image.name}</p>{/if}
					{#if image.caption}<p>{image.caption}</p>{/if}
				</div>
			</div>
		{/if}
	</figcaption>
</figure>
