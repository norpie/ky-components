<script lang="ts">
	import { untrack } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { SvelteSet } from 'svelte/reactivity';
	import { cn } from '../cn.js';
	import { coverGradient } from './cover.js';
	import type { CoverShape } from './types.js';

	interface Props extends Omit<HTMLAttributes<HTMLSpanElement>, 'title'> {
		/** Written on the gradient that stands in for a missing picture, and what its colours come from. */
		title: string;
		src?: string | null;
		srcset?: string;
		sizes?: string;
		shape?: CoverShape;
		/** Two or more pictures, drawn as a square of 2 by 2 in place of `src`. The first four show. */
		covers?: string[];
		/** `contain` shows the whole of a picture that isn't the frame's shape. */
		fit?: 'cover' | 'contain';
		loading?: 'lazy' | 'eager';
	}

	let {
		title,
		src,
		srcset,
		sizes,
		shape = 'portrait',
		covers,
		fit = 'cover',
		loading = 'lazy',
		class: className,
		style,
		...rest
	}: Props = $props();

	const shapes = {
		portrait: 'aspect-2/3',
		square: 'aspect-square',
		landscape: 'aspect-video',
		round: 'aspect-square rounded-full'
	};
	const round = $derived(shape === 'round');

	const mosaic = $derived(covers && covers.length > 1 ? covers.slice(0, 4) : undefined);
	const single = $derived(covers?.length === 1 ? covers[0] : src);

	const loaded = new SvelteSet<string>();
	const failed = new SvelteSet<string>();

	// Another picture, or one that was here before, is tried again.
	const sources = $derived([single, ...(mosaic ?? [])].join('\n'));
	$effect.pre(() => {
		void sources;
		untrack(() => failed.clear());
	});

	const missing = $derived(
		mosaic ? mosaic.every((url) => failed.has(url)) : !single || failed.has(single)
	);
	const waiting = $derived(!missing && !mosaic && !loaded.has(single as string));

	// One that finished before this ran, as before hydration, fires no `load`.
	function settled(url: string) {
		return (img: HTMLImageElement) => {
			if (!img.complete) return;
			img.decode().then(
				() => loaded.add(url),
				() => failed.add(url)
			);
		};
	}
</script>

<!--
@component
A picture in a frame of a fixed shape, or, without one and when it fails to load, the title on a
gradient made from it. It is decoration, so the title has to be written beside it too.
-->

{#snippet picture(url: string, own: boolean)}
	<img
		src={url}
		srcset={own ? srcset : undefined}
		sizes={own ? sizes : undefined}
		alt=""
		{loading}
		decoding="async"
		class={cn(
			'size-full min-h-0 transition-opacity duration-slow',
			fit === 'contain' && own ? 'object-contain' : 'object-cover',
			// Round ones are mostly people, whose heads a crop from the middle cuts off.
			round && 'object-[50%_20%]',
			loaded.has(url) ? 'opacity-100' : 'opacity-0'
		)}
		onload={() => loaded.add(url)}
		onerror={() => failed.add(url)}
		{@attach settled(url)}
	/>
{/snippet}

<span
	aria-hidden="true"
	data-tv-keep
	{...rest}
	class={cn(
		'@container relative block w-full overflow-hidden rounded-control bg-surface-strong',
		shapes[shape],
		mosaic && 'aspect-square',
		className
	)}
	{style}
	style:background-image={missing || mosaic || waiting ? coverGradient(title) : undefined}
>
	{#if missing}
		<span
			class={cn(
				'absolute inset-0 flex flex-col justify-end p-[9cqw] pb-[max(9cqw,var(--cover-foot,0px))] @max-[5rem]:hidden',
				// The corners of a circle are cut off.
				round && 'items-center justify-center p-[17cqw] pb-[17cqw] text-center'
			)}
		>
			<span
				class="line-clamp-4 text-[length:clamp(var(--text-2xs),11cqw,var(--text-2xl))] leading-tight font-semibold wrap-break-word hyphens-auto text-on-overlay"
			>
				{title}
			</span>
		</span>
		<span
			class="absolute inset-0 hidden items-center justify-center text-base font-semibold text-on-overlay uppercase @max-[5rem]:flex"
		>
			{[...title.trim()][0]}
		</span>
	{:else if mosaic}
		<span class="absolute inset-0 grid grid-cols-2 grid-rows-2">
			{#each mosaic as url, i (i)}
				{#if failed.has(url)}<span></span>{:else}{@render picture(url, false)}{/if}
			{/each}
		</span>
	{:else}
		{#key single}
			<span class="absolute inset-0">{@render picture(single as string, true)}</span>
		{/key}
	{/if}
</span>
