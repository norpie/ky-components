<script lang="ts">
	import ImageBrokenIcon from 'phosphor-svelte/lib/ImageBrokenIcon';
	import type { HTMLAttributes } from 'svelte/elements';
	import { SvelteMap, SvelteSet } from 'svelte/reactivity';
	import { cn } from '../cn.js';
	import type { MessageImage } from './types.js';

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
		images: MessageImage[];
		/**
		 * `cover` shows several as squares and cuts a very tall one. `contain` cuts nothing: each keeps
		 * its shape, as high as the others at most.
		 */
		fit?: 'cover' | 'contain';
		/** Makes each picture a button. */
		onopen?: (index: number) => void;
		/** The button's accessible name. */
		openLabel?: (image: MessageImage, index: number) => string;
		/** Aligned to the end, as on the reader's own message. */
		end?: boolean;
		class?: string;
	}

	let {
		images,
		fit = 'cover',
		onopen,
		openLabel = (image, index) => `Open image ${index + 1}${image.alt ? `: ${image.alt}` : ''}`,
		end = false,
		class: className,
		...rest
	}: Props = $props();

	const failed = new SvelteSet<string>();
	// What an image without `width` and `height` turned out to be, once loaded.
	const measured = new SvelteMap<string, { width: number; height: number }>();

	const single = $derived(images.length === 1);
	// Each in a box of its own shape, not in a tile.
	const shaped = $derived(single || fit === 'contain');
	const height = $derived(single ? 'min(16rem, 40dvh)' : 'min(12rem, 30dvh)');
	// One of several. At least two fit beside each other on a phone.
	const tile = 'aspect-square w-[min(12rem,30dvh,calc(50%_-_--spacing(0.75)))]';

	function loaded(img: HTMLImageElement, src: string) {
		if (img.naturalWidth && img.naturalHeight) {
			measured.set(src, { width: img.naturalWidth, height: img.naturalHeight });
		}
	}

	// An image can finish, or fail, before the page has hydrated.
	function settle(src: string) {
		return (img: HTMLImageElement) => {
			if (!img.complete || !img.currentSrc) return;
			if (img.naturalWidth) loaded(img, src);
			// Broken, or lazy and not begun, which Safari calls complete too. Set again, a broken one
			// fails again and says so.
			else img.setAttribute('src', src);
		};
	}

	/** The box of one picture: its shape, no taller than three times its width. */
	function box(image: MessageImage) {
		const size =
			image.width && image.height
				? { width: image.width, height: image.height }
				: measured.get(image.src);
		if (!size)
			return failed.has(image.src) ? { width: '12rem', ratio: 1.5, tall: false } : undefined;
		const ratio = Math.max(size.width / size.height, 1 / 3);
		return {
			width: `min(${size.width}px, calc(${height} * ${ratio}))`,
			ratio,
			tall: size.height > size.width * 3
		};
	}
</script>

{#snippet picture(image: MessageImage)}
	{@const shape = shaped ? box(image) : undefined}
	<span
		class={cn(
			'block max-w-full overflow-hidden rounded-panel border border-line',
			// The picture's shape is then the inside's, without the border, which would leave a gap.
			fit === 'contain' && 'box-content max-w-[calc(100%-2px)]',
			!shaped && (onopen ? 'size-full' : tile),
			failed.has(image.src) && ['bg-chrome', single && fit === 'cover' && 'min-w-[min(8rem,100%)]']
		)}
		style:width={shape?.width}
		style:aspect-ratio={shape?.ratio}
	>
		{#if failed.has(image.src)}
			<span
				class="flex size-full flex-col items-center justify-center gap-1 overflow-hidden p-2 text-center text-xs wrap-anywhere text-ink-muted"
			>
				<ImageBrokenIcon size={24} weight="light" aria-hidden="true" class="shrink-0" />
				{#if !onopen}<span role="img" aria-label={image.alt}>{image.alt}</span>
				{:else}<span>{image.alt}</span>{/if}
			</span>
		{:else}
			<img
				src={image.src}
				alt={image.alt}
				width={image.width}
				height={image.height}
				loading="lazy"
				decoding="async"
				onload={(event) => loaded(event.currentTarget as HTMLImageElement, image.src)}
				onerror={() => failed.add(image.src)}
				{@attach settle(image.src)}
				class={cn(
					'block',
					!shaped || shape
						? ['size-full', fit === 'contain' ? 'object-contain' : 'object-cover']
						: [
								'max-w-full object-contain',
								single ? 'max-h-[min(16rem,40dvh)]' : 'max-h-[min(12rem,30dvh)]'
							],
					shape?.tall && 'object-top'
				)}
			/>
		{/if}
	</span>
{/snippet}

<div
	{...rest}
	class={cn(
		'flex w-full min-w-0 flex-wrap gap-1.5',
		shaped && !single && 'items-start',
		end && 'justify-end',
		className
	)}
>
	{#each images as image, i (i)}
		{#if onopen}
			<button
				type="button"
				aria-label={openLabel(image, i)}
				class={cn(
					'flex min-h-(--touch-size,0px) max-w-full min-w-(--touch-size,0px) rounded-panel -outline-offset-2 transition-[filter] duration-fast hover:brightness-95',
					!shaped && tile
				)}
				onclick={() => onopen(i)}
			>
				{@render picture(image)}
			</button>
		{:else}
			{@render picture(image)}
		{/if}
	{/each}
</div>
