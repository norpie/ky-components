<script lang="ts">
	import CheckIcon from 'phosphor-svelte/lib/CheckIcon';
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../cn.js';
	import Cover from './Cover.svelte';
	import type { CoverShape } from './types.js';

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'onclick'> {
		title: string;
		/** The picture and its frame, as `Cover` takes them. */
		src?: string | null;
		srcset?: string;
		sizes?: string;
		shape?: CoverShape;
		covers?: string[];
		fit?: 'cover' | 'contain';
		loading?: 'lazy' | 'eager';
		/** A line under the title, or several. Each is cut off at one line. */
		sub?: string | string[];
		/** How many lines the title may take before it is cut off. */
		titleLines?: 1 | 2;
		/** Read out after the rest, not shown. */
		note?: string;
		/** Where the card goes. Without this or `onclick` it is not a link. */
		href?: string;
		onclick?: (event: MouseEvent) => void;
		/** How far through, from 0 to 1. Zero draws nothing. */
		progress?: number;
		/** Draws a tick on the picture. */
		done?: boolean;
		doneLabel?: string;
		/** A number on the picture, such as episodes left. Zero draws nothing, and `done` replaces it. */
		count?: number;
		/** What is counted: "3 unwatched". */
		countLabel?: string;
		/** A word over the dimmed picture, such as "Missing". */
		badge?: string;
		badgeTone?: 'neutral' | 'good' | 'warning' | 'bad';
		/** A short text on the picture's top left, which stays as it is. */
		tag?: string;
		/** The one that is open or playing: ringed, and marked `aria-current`. */
		current?: boolean;
		/** Beside the title, outside the link, such as an `IconButton` that opens a menu. */
		menu?: Snippet;
	}

	let {
		title,
		src,
		srcset,
		sizes,
		shape = 'portrait',
		covers,
		fit,
		loading,
		sub,
		titleLines = 1,
		note,
		href,
		onclick,
		progress,
		done = false,
		doneLabel = 'Finished',
		count,
		countLabel,
		badge,
		badgeTone = 'neutral',
		tag,
		current = false,
		menu,
		class: className,
		...rest
	}: Props = $props();

	const dots = {
		neutral: '',
		good: 'before:bg-green',
		warning: 'before:bg-amber',
		bad: 'before:bg-red'
	};
	// What every mark on the picture is drawn on, so that it reads on a white one and a black one.
	const plate =
		'rounded-[calc(var(--radius-control)-2px)] bg-overlay-strong text-on-overlay ring-1 ring-on-overlay/25';

	const round = $derived(shape === 'round');
	const corners = $derived(round ? 'rounded-full' : 'rounded-control');
	const lines = $derived(sub === undefined ? [] : [sub].flat().filter(Boolean));
	const percent = $derived(Math.round(Math.min(1, Math.max(0, progress ?? 0)) * 100));
	const counted = $derived(!done && count !== undefined && count > 0);
	const element = $derived(href !== undefined ? 'a' : onclick ? 'button' : 'div');
	const pressable = $derived(element !== 'div');
</script>

<!--
@component
A cover with a title under it, as one link. It has no width of its own: a `Shelf`, a `VirtualGrid`
or the host's grid gives it one.
-->

<div
	{...rest}
	class={cn(
		'group relative grid min-w-0 grid-cols-[minmax(0,1fr)_auto] grid-rows-[auto_auto] content-start in-data-tv:has-focus-visible:z-10',
		className
	)}
>
	<!-- The link covers the whole card, so that the picture is part of its target and the focus ring
	     goes round both. The menu lies over its lower corner. -->
	<!-- svelte-ignore a11y_no_static_element_interactions (a `div` gets no handler) -->
	<svelte:element
		this={element}
		href={element === 'a' ? href : undefined}
		type={element === 'button' ? 'button' : undefined}
		onclick={pressable ? onclick : undefined}
		aria-current={current ? 'true' : undefined}
		data-tv-card
		class="group/link col-span-full row-span-full grid min-w-0 grid-cols-subgrid grid-rows-subgrid rounded-control text-start in-data-tv:focus-visible:outline-none"
	>
		<!-- On a TV the picture is what shows the focus: it grows, with a ring round it. -->
		<span
			class={cn(
				'relative col-span-full block min-w-0 outline-accent-ink in-data-tv:transition-[scale] in-data-tv:duration-fast in-data-tv:group-focus-visible/link:scale-105 in-data-tv:group-focus-visible/link:outline-[length:calc(var(--spacing)*0.75)] in-data-tv:group-focus-visible/link:outline-offset-[calc(var(--spacing)*0.75)] in-data-tv:group-focus-visible/link:outline-solid',
				corners
			)}
		>
			<Cover
				{title}
				{src}
				{srcset}
				{sizes}
				{shape}
				{covers}
				{fit}
				{loading}
				class={cn(badge && 'grayscale', percent > 0 && '[--cover-foot:calc(var(--spacing)*3.5)]')}
			/>
			<span aria-hidden="true" class="@container absolute inset-0">
				{#if badge}
					<span
						class={cn('absolute inset-0 flex items-center justify-center bg-overlay p-2', corners)}
					>
						<!-- The dark scheme's state colours are the light ones, which show on the plate. -->
						<span
							class={cn(
								'max-w-full truncate px-2 py-1 text-xs font-medium scheme-dark',
								plate,
								badgeTone !== 'neutral' &&
									"before:mr-1.5 before:inline-block before:size-1.5 before:rounded-full before:align-middle before:content-['']",
								dots[badgeTone]
							)}
						>
							{badge}
						</span>
					</span>
				{/if}
				<!-- On a circle the marks move in to where its edge is, and share one row so that a tag
				     stops short of the mark opposite. -->
				<span class={round ? 'absolute inset-x-[15%] top-[15%] flex gap-0.5' : 'contents'}>
					{#if tag}
						<span
							class={cn(
								'flex h-5.5 items-center px-1.5 text-2xs font-semibold',
								plate,
								round ? 'min-w-0' : 'absolute top-1.5 left-1.5 max-w-[calc(100%-var(--spacing)*12)]'
							)}
						>
							<span class="truncate">{tag}</span>
						</span>
					{/if}
					{#if done || counted}
						<span
							class={cn(
								'flex h-5.5 min-w-5.5 items-center justify-center px-1 text-2xs font-semibold tabular-nums',
								plate,
								round ? 'ml-auto shrink-0' : 'absolute top-1.5 right-1.5'
							)}
						>
							{#if done}
								<CheckIcon class="size-3.5" weight="bold" />
							{:else}
								{(count as number) > 999 ? '999+' : count}
							{/if}
						</span>
					{/if}
				</span>
				{#if percent > 0}
					<!-- The dark scheme's accent is the light one, which shows on the dark track. A square
					     picture has the line along its foot; a circle has no foot to put it on. -->
					<span
						class={cn(
							'absolute bg-overlay-strong scheme-dark',
							round
								? 'inset-x-1/4 bottom-[9%] h-1 overflow-hidden rounded-full'
								: 'inset-x-0 bottom-0 h-1 rounded-b-control'
						)}
					>
						<span
							class={cn('block h-full bg-accent-ink', !round && 'rounded-bl-control')}
							style:width="{percent}%"
						></span>
					</span>
				{/if}
			</span>
			{#if current}
				<span
					aria-hidden="true"
					class={cn(
						'pointer-events-none absolute inset-0 outline-2 outline-offset-2 outline-accent-ink',
						corners
					)}
				></span>
			{/if}
		</span>
		<!-- On a TV the height is set, so that a focused card can show its whole title, over what is
		     below, without moving anything. -->
		<span
			class={cn(
				'col-start-1 row-start-2 block min-w-0 pt-2 in-data-tv:h-[calc(var(--spacing)*2+var(--title-lines)*1.5*var(--text-sm)+var(--sub-lines)*1.5*var(--text-xs))] in-data-tv:group-focus-visible/link:translate-y-1.5',
				round && !menu && 'text-center'
			)}
			style:--title-lines={titleLines}
			style:--sub-lines={lines.length}
		>
			<span
				{title}
				class={cn(
					'text-sm font-medium in-data-tv:leading-[1.5] in-data-tv:group-focus-visible/link:line-clamp-none in-data-tv:group-focus-visible/link:bg-canvas in-data-tv:group-focus-visible/link:wrap-break-word in-data-tv:group-focus-visible/link:whitespace-normal',
					titleLines === 2 ? 'line-clamp-2 wrap-break-word' : 'block truncate',
					current ? 'text-accent-ink' : 'text-ink',
					pressable && 'group-hover:underline'
				)}
			>
				{title}
			</span>
			{#each lines as line, i (i)}
				<span
					class="block truncate text-xs text-ink-muted in-data-tv:leading-[1.5] in-data-tv:group-focus-visible/link:bg-canvas"
				>
					{line}
				</span>
			{/each}
			<span class="sr-only top-0 left-0">
				{[
					tag,
					badge,
					done && doneLabel,
					counted && [count, countLabel].filter(Boolean).join(' '),
					!done && percent > 0 && `${percent}%`,
					note
				]
					.filter(Boolean)
					.join(', ')}
			</span>
		</span>
	</svelte:element>
	{#if menu}
		<span class="relative col-start-2 row-start-2 -mr-1.5 flex self-start pt-1">
			{@render menu()}
		</span>
	{/if}
</div>
