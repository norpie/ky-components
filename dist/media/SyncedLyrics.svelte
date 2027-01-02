<script lang="ts">
	import ArrowsInLineVerticalIcon from 'phosphor-svelte/lib/ArrowsInLineVerticalIcon';
	import MusicNoteIcon from 'phosphor-svelte/lib/MusicNoteIcon';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../cn.js';
	import Button from '../Button.svelte';
	import { startedBy } from './time.js';
	import { overlayPlate, type Tone } from './tone.js';
	import type { LyricLine } from './types.js';

	/** Give it a height; it is at least 48 spacing steps high. */
	interface Props extends HTMLAttributes<HTMLDivElement> {
		/**
		 * In order of their starts. Without any `start` they are plain text. Keep the same array
		 * between ticks of `position`: a new one brings back a reader who has scrolled away.
		 */
		lines: LyricLine[];
		position?: number;
		onseek?: (start: number) => void;
		/** On the button that goes back to the current line. */
		backLabel?: string;
		/** The accessible name. */
		label?: string;
		/** `overlay` is for lyrics on a picture or a video. */
		tone?: Tone;
	}

	let {
		lines,
		position = 0,
		onseek,
		backLabel = 'Back to the current line',
		label = 'Lyrics',
		tone = 'default',
		class: className,
		...rest
	}: Props = $props();

	/** How far down the box the current line's middle is kept. The list's padding says it too. */
	const ANCHOR = 0.35;
	const SCROLL_KEYS = ['PageUp', 'PageDown', 'Home', 'End', 'ArrowUp', 'ArrowDown'];

	const synced = $derived(lines.some((line) => line.start !== undefined));
	/** Whether a press seeks. Without it the box is what the keyboard reaches. */
	const seeks = $derived(synced && !!onseek);
	// Lines are redrawn when this changes, not with every `position`.
	const current = $derived(synced ? startedBy(lines, position) : -1);

	let box = $state<HTMLElement>();
	let list = $state<HTMLElement>();
	let height = $state(0);
	let width = $state(0);
	// Changes only with the array, not with an object that holds it.
	const words = $derived(lines);
	/** Until the reader scrolls. Back with other lines. */
	let following = $derived.by(() => {
		void words;
		return true;
	});
	/** The box's size and lines at the last scroll of its own. */
	let placed: [number, number, LyricLine[]] | undefined;

	$effect(() => {
		const line = list?.children[Math.max(current, 0)];
		if (!synced || !following || !box || !line || !height) return;
		const rect = line.getBoundingClientRect();
		const by = rect.top - box.getBoundingClientRect().top + rect.height / 2 - height * ANCHOR;
		const same = placed?.[0] === width && placed[1] === height && placed[2] === lines;
		placed = [width, height, lines];
		const still =
			!same || Math.abs(by) > height || matchMedia('(prefers-reduced-motion: reduce)').matches;
		touched = false;
		box.scrollBy({ top: by, behavior: still ? 'auto' : 'smooth' });
	});

	/** The reader has a hand on the box, so that a scroll now is theirs. */
	let touched = false;
	let backer = $state<HTMLElement>();

	const touch = () => (touched = true);
	const stop = () => (following = false);

	function back() {
		// The button goes, and the focus would go with it.
		box?.focus({ preventScroll: true });
		following = true;
	}

	/** At the end of a scroll of the reader's: following again if they are back at the line. */
	function settled() {
		const line = list?.children[Math.max(current, 0)];
		if (following || !box || !line) return;
		// The browser scrolls to a line that takes the focus, which isn't the reader coming back.
		if (list?.querySelector(':focus-visible')) return;
		const rect = line.getBoundingClientRect();
		const off = rect.top - box.getBoundingClientRect().top + rect.height / 2 - height * ANCHOR;
		// Under an arrow key's step, which would otherwise be taken straight back. The first and last
		// lines are half their height from the box's ends, give or take the rounding.
		if (Math.abs(off) > Math.min(rect.height / 2, 32) + 1) return;
		// The button goes, and a focus on it would go with it.
		if (backer?.contains(document.activeElement)) back();
		else following = true;
	}
</script>

<!--
@component
The words of a song. With times, the current line is kept about a third of the way down and a press
on a line seeks to it; scrolling stops the following until the button that appears is pressed or
the reader scrolls back to the current line. An empty line is a break. The size of the text is the
box's, so `class="text-2xl"` enlarges the lines.
-->

<div
	{...rest}
	class={cn(
		'relative h-full min-h-48 min-w-0 overflow-hidden text-lg',
		tone === 'overlay' && `${overlayPlate} rounded-panel`,
		className
	)}
>
	<!-- The handlers only tell the reader's scrolling from the component's. Plain text scrolls with
	     the keys, so the keyboard has to reach it. -->
	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<div
		bind:this={box}
		bind:clientHeight={height}
		bind:clientWidth={width}
		role={seeks ? undefined : 'region'}
		aria-label={seeks ? undefined : label}
		tabindex={seeks ? -1 : 0}
		class="[container-type:size] absolute inset-0 overflow-y-auto overscroll-contain [mask-image:linear-gradient(to_bottom,transparent,black_2rem,black_calc(100%-2rem),transparent)] px-2 focus-visible:[mask-image:none] focus-visible:-outline-offset-2"
		onwheel={synced ? touch : undefined}
		ontouchmove={synced ? touch : undefined}
		onpointerdown={(event) => {
			// A press on the box itself is on its scrollbar or beside the lines.
			if (synced && event.target === event.currentTarget) touch();
		}}
		onkeydown={(event) => {
			// Space scrolls the box, and on a line it presses it.
			const space = event.key === ' ' && event.target === event.currentTarget;
			if (synced && (space || SCROLL_KEYS.includes(event.key))) touch();
		}}
		onscroll={() => {
			if (touched) stop();
		}}
		onscrollend={synced ? settled : undefined}
		onfocusin={(event) => {
			const focused = event.target as Element;
			if (focused !== event.currentTarget && focused.matches(':focus-visible')) stop();
		}}
	>
		{#if synced}
			<ol bind:this={list} aria-label={label} class="flex flex-col gap-1 pt-[35cqh] pb-[65cqh]">
				{#each lines as line, i (i)}
					<li>
						<button
							type="button"
							aria-current={i === current ? 'true' : undefined}
							disabled={line.start === undefined || !onseek}
							class={cn(
								'relative flex min-h-[max(--spacing(9),var(--touch-size,0px))] w-full items-center rounded-control px-3 py-1 text-start leading-snug font-semibold wrap-anywhere enabled:hover:bg-surface-hover',
								i === current
									? 'text-ink before:absolute before:inset-y-2 before:start-0 before:w-1 before:rounded-full before:bg-accent-ink'
									: 'text-ink-muted'
							)}
							onclick={() => {
								onseek?.(line.start as number);
								following = true;
							}}
						>
							{#if line.text.trim()}
								{line.text}
							{:else}
								<MusicNoteIcon class="size-5" weight="light" aria-hidden="true" />
								<span class="sr-only top-0 left-0">Instrumental break</span>
							{/if}
						</button>
					</li>
				{/each}
			</ol>
		{:else}
			<div class="px-3 py-8 leading-relaxed font-medium wrap-anywhere text-ink">
				{#each lines as line, i (i)}
					{#if line.text.trim()}
						<p>{line.text}</p>
					{:else}
						<p class="h-5"></p>
					{/if}
				{/each}
			</div>
		{/if}
	</div>
	{#if synced && !following}
		<div
			bind:this={backer}
			class="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center px-3"
		>
			<Button
				size="sm"
				class={cn(
					'pointer-events-auto gap-1.5 rounded-full shadow-panel',
					tone === 'overlay' && 'bg-[rgb(from_var(--color-overlay-strong)_r_g_b/1)]'
				)}
				onclick={back}
			>
				<ArrowsInLineVerticalIcon class="size-4" weight="light" aria-hidden="true" />
				{backLabel}
			</Button>
		</div>
	{/if}
</div>
