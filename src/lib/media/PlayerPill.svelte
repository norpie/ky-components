<script lang="ts">
	import PauseIcon from 'phosphor-svelte/lib/PauseIcon';
	import PlayIcon from 'phosphor-svelte/lib/PlayIcon';
	import SkipForwardIcon from 'phosphor-svelte/lib/SkipForwardIcon';
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../cn.js';
	import IconButton from '../IconButton.svelte';
	import Cover from './Cover.svelte';
	import { pillGlass, pillPart, pillShape } from './pillGlass.js';

	interface Props extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
		title: string;
		/** A line under the title, such as who made it. */
		sub?: string;
		/** What went wrong, in place of `sub`. A screen reader announces it, and `tint` is left out. */
		error?: string;
		src?: string | null;
		srcset?: string;
		sizes?: string;
		/** Where the title and picture go, such as the player's page. */
		href?: string;
		/** Without `href`: what a press on the title and picture does, such as opening the player. */
		onopen?: () => void;
		/** Which of Play and Pause the button offers. */
		playing?: boolean;
		/** Without this there is no play button. */
		onplaypause?: () => void;
		/** Without this there is no button for the next one. */
		onnext?: () => void;
		/** After the play button, such as a `SkipButton` of size `md` for a book. */
		actions?: Snippet;
		/** How far through, from 0 to 1, drawn as a line along the bottom. */
		progress?: number;
		/**
		 * A CSS colour that the pill takes on, such as the picture's main one. Only its hue is used,
		 * at a lightness that keeps the text readable.
		 */
		tint?: string;
		/** The accessible name. */
		label?: string;
	}

	let {
		title,
		sub,
		error,
		src,
		srcset,
		sizes,
		href,
		onopen,
		playing = false,
		onplaypause,
		onnext,
		actions,
		progress,
		tint,
		label = 'Player',
		class: className,
		...rest
	}: Props = $props();

	const tag = $derived(href !== undefined ? 'a' : onopen ? 'button' : 'div');
	const percent = $derived(
		progress === undefined ? undefined : Math.min(1, Math.max(0, progress)) * 100
	);
	// An error's red isn't readable on every colour.
	const tinted = $derived(
		tint && !error
			? `color-mix(in srgb, light-dark(oklch(from ${tint} 0.9 min(c, 0.06) h / 1), oklch(from ${tint} 0.32 min(c, 0.07) h / 1)) 93%, transparent)`
			: undefined
	);
	const button = cn(
		'size-[max(--spacing(10),var(--touch-size,0px))] shrink-0 text-ink [&_svg]:size-5',
		pillPart
	);
</script>

<!--
@component
What is playing, as a pill: the picture, the title, and buttons to pause and go on. In a `PillDock`
it takes the dock's width for it. Without `onplaypause`, `onnext` and `actions` it is one link. The
buttons need a `TooltipProvider`, as every `IconButton` does.
-->

<section
	aria-label={label}
	{...rest}
	data-player-pill
	class={cn(
		'relative flex min-h-15 w-(--player-pill-width,auto) max-w-full min-w-0 items-center gap-1 overflow-hidden p-1.5 transition-[background-color] duration-slow in-data-tv:min-h-11 in-data-tv:p-1',
		pillShape,
		pillGlass,
		onplaypause || onnext || actions ? 'pe-2' : 'pe-5',
		className
	)}
	style:background-color={tinted}
>
	<!-- svelte-ignore a11y_no_static_element_interactions (a `div` gets no handler) -->
	<svelte:element
		this={tag}
		href={tag === 'a' ? href : undefined}
		type={tag === 'button' ? 'button' : undefined}
		onclick={tag === 'button' ? onopen : undefined}
		class={cn(
			'flex min-h-12 min-w-0 flex-1 items-center gap-3 text-start in-data-tv:min-h-8.5',
			pillPart,
			tag !== 'div' && 'hover:bg-surface-hover'
		)}
	>
		<Cover
			{title}
			{src}
			{srcset}
			{sizes}
			shape="square"
			class={cn('w-12 shrink-0 in-data-tv:w-8.5', pillPart)}
		/>
		<span class="min-w-0 flex-1">
			<span class="block truncate text-sm font-medium text-ink">{title}</span>
			{#if error}
				<span class="line-clamp-2 text-xs wrap-break-word text-red">{error}</span>
			{:else if sub}
				<span class="block truncate text-xs text-ink/80">{sub}</span>
			{/if}
		</span>
	</svelte:element>
	{#if onplaypause}
		<IconButton
			label={playing ? 'Pause' : 'Play'}
			icon={playing ? PauseIcon : PlayIcon}
			class={button}
			onclick={onplaypause}
		/>
	{/if}
	{@render actions?.()}
	{#if onnext}
		<IconButton label="Next" icon={SkipForwardIcon} class={button} onclick={onnext} />
	{/if}
	<!-- Always in the page, so that its text is announced, and outside the link, whose name has it
	     already. -->
	<span role="status" class="sr-only top-0 left-0">{error}</span>
	{#if percent !== undefined}
		<!-- Inside the corners, which would cut off the start and the end. -->
		<span aria-hidden="true" class="absolute inset-x-4 bottom-0 h-0.5 rounded-full bg-ink/15">
			<span class="block h-full rounded-full bg-accent-ink" style:width="{percent}%"></span>
		</span>
	{/if}
</section>
