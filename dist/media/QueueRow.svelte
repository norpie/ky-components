<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../cn.js';
	import Cover from './Cover.svelte';
	import Equaliser from './Equaliser.svelte';
	import { clock, spoken } from './time.js';
	import { overlayPlate, type Tone } from './tone.js';

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'onplay'> {
		title: string;
		/** A line under the title, such as who made it. */
		sub?: string;
		src?: string | null;
		srcset?: string;
		sizes?: string;
		duration?: number;
		/** The one that is loaded: marked, and `aria-current`. */
		current?: boolean;
		/** Moves the mark on the current one. */
		playing?: boolean;
		onplay?: () => void;
		/** In place of a button, a link. */
		href?: string;
		/** At the end of the row, outside what plays it, such as an `IconButton` that opens a menu. */
		actions?: Snippet;
		/** `overlay` is for a row on a picture or a video. */
		tone?: Tone;
	}

	let {
		title,
		sub,
		src,
		srcset,
		sizes,
		duration,
		current = false,
		playing = false,
		onplay,
		href,
		actions,
		tone = 'default',
		'aria-describedby': describedby,
		class: className,
		...rest
	}: Props = $props();

	const tag = $derived(href !== undefined ? 'a' : onplay ? 'button' : 'div');
</script>

<!--
@component
One entry of a queue or a track list: its picture, title and length, and what can be done with it.
Put it in an `<li>` of your own list. `aria-describedby` goes on the button or link, for a list's
keyboard hint; other attributes stay on the row.
-->

<div
	{...rest}
	class={cn(
		'flex min-h-14 min-w-0 items-center rounded-control',
		tone === 'overlay' && overlayPlate,
		current &&
			(tone === 'overlay'
				? 'bg-[color-mix(in_srgb,var(--color-on-overlay)_20%,var(--color-overlay-strong))]'
				: 'bg-row-selected'),
		className
	)}
>
	<!-- svelte-ignore a11y_no_static_element_interactions (a `div` gets no handler) -->
	<svelte:element
		this={tag}
		href={tag === 'a' ? href : undefined}
		type={tag === 'button' ? 'button' : undefined}
		onclick={tag === 'div' ? undefined : onplay}
		aria-current={current ? 'true' : undefined}
		aria-describedby={describedby}
		class={cn(
			'relative flex min-w-0 flex-1 items-center gap-3 self-stretch rounded-control px-2 py-1.5 text-start',
			tag !== 'div' && 'hover:bg-surface-hover'
		)}
	>
		<span class="relative block w-11 shrink-0">
			<Cover {title} {src} {srcset} {sizes} shape="square" />
			{#if current}
				<span
					aria-hidden="true"
					class="absolute inset-0 flex items-center justify-center rounded-control bg-overlay text-on-overlay"
				>
					<Equaliser {playing} class="size-4" />
				</span>
			{/if}
		</span>
		<span class="min-w-0 flex-1">
			<span
				class={cn('block truncate text-sm font-medium', current ? 'text-accent-ink' : 'text-ink')}
			>
				{title}
			</span>
			{#if sub}
				<span class="block truncate text-xs text-ink-muted">{sub}</span>
			{/if}
		</span>
		{#if duration !== undefined && duration > 0}
			<span aria-hidden="true" class="shrink-0 text-xs text-ink-muted tabular-nums">
				{clock(duration)}
			</span>
			<span class="sr-only top-0 left-0">{spoken(duration)}</span>
		{/if}
	</svelte:element>
	{#if actions}
		<span class="flex shrink-0 pe-1">{@render actions()}</span>
	{/if}
</div>
