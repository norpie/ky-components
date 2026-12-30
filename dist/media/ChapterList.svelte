<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../cn.js';
	import Equaliser from './Equaliser.svelte';
	import { clock, spoken, startedBy } from './time.js';
	import { overlayPlate, type Tone } from './tone.js';
	import type { Chapter } from './types.js';

	/** Other attributes, and `class`, go on the box that scrolls. Give it a height or a `max-h-*`. */
	interface Props extends HTMLAttributes<HTMLDivElement> {
		/** In order of their starts. */
		chapters: Chapter[];
		/** Where the playing is, which says which chapter is current. */
		position?: number;
		/** The index of the current chapter, in place of `position`. */
		activeIndex?: number;
		/** For the last chapter's length. */
		duration?: number;
		playing?: boolean;
		onpick: (chapter: Chapter, index: number) => void;
		/** The accessible name. */
		label?: string;
		/** `overlay` is for a list on a picture or a video. */
		tone?: Tone;
	}

	let {
		chapters,
		position,
		activeIndex,
		duration,
		playing = false,
		onpick,
		label = 'Chapters',
		tone = 'default',
		class: className,
		...rest
	}: Props = $props();

	// Rows are redrawn when this changes, not with every `position`.
	const at = $derived(activeIndex ?? (position === undefined ? -1 : startedBy(chapters, position)));

	let box = $state<HTMLElement>();
	let height = $state(0);
	let list = $state<HTMLElement>();
	let last: number | undefined;

	// Not `scrollIntoView`, which would move the page too.
	$effect(() => {
		const row = list?.children[at];
		// Inside something hidden there is nothing to scroll: it waits, and starts over.
		if (!height) last = undefined;
		if (!box || !row || !height) return;
		const view = box.getBoundingClientRect();
		const before = last === undefined ? undefined : list?.children[last]?.getBoundingClientRect();
		// A reader who has scrolled away from the current chapter is left there.
		if (last !== at && (!before || (before.bottom > view.top && before.top < view.bottom))) {
			const rect = row.getBoundingClientRect();
			const by = rect.top - view.top - (view.height - rect.height) / 3;
			const still =
				last === undefined ||
				Math.abs(by) > view.height ||
				matchMedia('(prefers-reduced-motion: reduce)').matches;
			box.scrollBy({ top: by, behavior: still ? 'auto' : 'smooth' });
		}
		last = at;
	});

	function lengthOf(i: number) {
		const end = chapters[i + 1]?.start ?? duration;
		return end !== undefined && end > chapters[i].start ? end - chapters[i].start : undefined;
	}
</script>

<!--
@component
The chapters of a film or a book, each a button, with the current one marked. Its own box scrolls
to the current chapter, unless the reader has scrolled away from it.
-->

<div
	bind:this={box}
	bind:clientHeight={height}
	{...rest}
	class={cn(
		'min-h-0 overflow-y-auto overscroll-contain p-1',
		tone === 'overlay' && `${overlayPlate} rounded-panel`,
		className
	)}
>
	<ol bind:this={list} aria-label={label} class="flex flex-col">
		{#each chapters as chapter, i (i)}
			{@const length = lengthOf(i)}
			<li>
				<button
					type="button"
					aria-current={i === at ? 'true' : undefined}
					class={cn(
						'relative flex min-h-[max(--spacing(10),var(--touch-size,0px))] w-full items-center gap-3 rounded-control px-2 py-1.5 text-start text-sm text-ink',
						i === at ? 'bg-row-selected font-medium text-accent-ink' : 'hover:bg-surface-hover'
					)}
					onclick={() => onpick(chapter, i)}
				>
					<span class="flex w-6 shrink-0 justify-center text-xs tabular-nums">
						{#if i === at}
							<Equaliser {playing} />
							<span class="sr-only top-0 left-0">{i + 1}</span>
						{:else}
							<span class="text-ink-muted">{i + 1}</span>
						{/if}
					</span>
					<span class="min-w-0 flex-1 wrap-anywhere">{chapter.title ?? `Chapter ${i + 1}`}</span>
					{#if length !== undefined}
						<span aria-hidden="true" class="shrink-0 text-xs text-ink-muted tabular-nums">
							{clock(length)}
						</span>
						<span class="sr-only top-0 left-0">{spoken(length)}</span>
					{/if}
				</button>
			</li>
		{/each}
	</ol>
</div>
