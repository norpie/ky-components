<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../cn.js';
	import Button from '../Button.svelte';
	import Cover from './Cover.svelte';
	import { overlayPlate, type Tone } from './tone.js';
	import type { CoverShape } from './types.js';

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'onplay' | 'oncancel'> {
		title: string;
		sub?: string;
		src?: string | null;
		srcset?: string;
		sizes?: string;
		shape?: CoverShape;
		label?: string;
		/** Seconds left before it starts. The host counts them. */
		seconds?: number;
		/** What `seconds` started from, for the line that runs out. */
		total?: number;
		onplay?: () => void;
		oncancel?: () => void;
		playLabel?: string;
		cancelLabel?: string;
		/** `overlay` is for a card on a picture or a video. */
		tone?: Tone;
	}

	let {
		title,
		sub,
		src,
		srcset,
		sizes,
		shape = 'landscape',
		label = 'Up next',
		seconds,
		total,
		onplay,
		oncancel,
		playLabel = 'Play now',
		cancelLabel = 'Cancel',
		tone = 'default',
		class: className,
		...rest
	}: Props = $props();

	const left = $derived(
		seconds !== undefined && total !== undefined && total > 0
			? Math.min(1, Math.max(0, seconds / total))
			: undefined
	);

	let announced = $state('');

	// Said once per title, and not with the count. The live region has to be there before its text.
	$effect(() => {
		const text = `${label}: ${title}`;
		const timer = setTimeout(() => (announced = text), 100);
		return () => clearTimeout(timer);
	});
</script>

<!--
@component
What plays after this, with the seconds left and buttons to start it now or to stay. It counts
nothing: give it `seconds` and take it away when they are up.
-->

<div
	role="region"
	aria-label={label}
	{...rest}
	class={cn(
		'relative grid min-w-0 grid-cols-[auto_minmax(0,1fr)] grid-rows-[auto_1fr] content-start gap-x-3 overflow-hidden rounded-panel border border-line-strong p-3 shadow-panel',
		tone === 'overlay' ? overlayPlate : 'bg-surface-raised text-ink',
		left !== undefined && 'pb-4',
		className
	)}
>
	<Cover
		{title}
		{src}
		{srcset}
		{sizes}
		{shape}
		class={cn('sm:row-span-2', shape === 'landscape' ? 'w-24 sm:w-28' : 'w-22')}
	/>
	<div class="min-w-0">
		<p class="text-xs text-ink-muted">
			{label}
			{#if seconds !== undefined}
				<span aria-hidden="true" class="tabular-nums">in {Math.max(0, Math.ceil(seconds))}</span>
			{/if}
		</p>
		<p class="line-clamp-2 text-sm font-semibold">{title}</p>
		{#if sub}
			<p class="truncate text-xs text-ink-muted">{sub}</p>
		{/if}
	</div>
	{#if onplay || oncancel}
		<!-- A narrow screen gives the buttons the whole width. -->
		<div class="col-span-2 mt-2 flex flex-wrap items-start gap-2 sm:col-span-1">
			{#if onplay}
				<Button variant="primary" size="sm" onclick={onplay}>{playLabel}</Button>
			{/if}
			{#if oncancel}
				<Button variant="ghost" size="sm" onclick={oncancel}>{cancelLabel}</Button>
			{/if}
		</div>
	{/if}
	{#if left !== undefined}
		<span aria-hidden="true" class="absolute inset-x-0 bottom-0 h-1 bg-line">
			<span
				class="block h-full bg-accent-ink transition-[width] duration-1000 ease-linear"
				style:width="{left * 100}%"
			></span>
		</span>
	{/if}
	<span role="status" class="sr-only top-0 left-0">{announced}</span>
</div>
