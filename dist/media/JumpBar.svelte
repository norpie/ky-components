<script lang="ts">
	import { untrack } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../cn.js';
	import type { JumpMark } from './types.js';

	interface Props extends HTMLAttributes<HTMLDivElement> {
		/** In the order of the list, such as one for each letter. */
		marks: JumpMark[];
		/** The index of the item the list is at. The mark it falls under is the current one. */
		activeIndex?: number;
		onjump: (mark: JumpMark) => void;
		/** How many labels the bar has room for without thinning them, for grouping the marks. */
		oncapacity?: (count: number) => void;
		/** The accessible name. */
		label?: string;
	}

	let {
		marks,
		activeIndex,
		onjump,
		oncapacity,
		label = 'Jump to',
		class: className,
		...rest
	}: Props = $props();

	let column = $state<HTMLElement>();
	let height = $state(0);
	/** The pointer that is down on the bar, with the mark under it and where the finger is. */
	let drag = $state<{ pointer: number; mark: number; y: number }>();
	/** The mark that Tab goes to, once an arrow key has moved. */
	let moved = $state<number>();
	let rem = $state(16);

	const current = $derived.by(() => {
		if (activeIndex === undefined) return -1;
		let found = -1;
		for (let i = 0; i < marks.length; i++) {
			if (!marks[i].disabled && marks[i].index <= activeIndex) found = i;
		}
		return found;
	});
	const stop = $derived(
		moved !== undefined && marks[moved] && !marks[moved].disabled
			? moved
			: current >= 0
				? current
				: marks.findIndex((mark) => !mark.disabled)
	);
	/** One label in this many is written where the bar is too short for all, with a dot midway. */
	const every = $derived(
		height && height < marks.length * rem * 0.875
			? 2 * Math.ceil((marks.length * rem * 0.625) / height)
			: 1
	);

	const capacity = $derived(height ? Math.floor(height / (rem * 0.875)) : undefined);
	$effect(() => {
		const count = capacity;
		if (count !== undefined) untrack(() => oncapacity?.(count));
	});

	function written(i: number) {
		if (every === 1 || i === current) return true;
		return i % every === 0 && (current < 0 || Math.abs(i - current) >= every);
	}

	function dotted(i: number) {
		return i % every === every / 2 && (current < 0 || Math.abs(i - current) > 1);
	}

	$effect(() => {
		if (!column) return;
		const observer = new ResizeObserver(() => {
			height = column!.clientHeight;
			rem = parseFloat(getComputedStyle(column!).getPropertyValue('font-size')) || 16;
		});
		observer.observe(column);
		return () => observer.disconnect();
	});

	/** The mark at a height in the window, or the nearest that can be jumped to. */
	function markAt(clientY: number): number {
		const box = column!.getBoundingClientRect();
		const at = Math.floor(((clientY - box.top) / box.height) * marks.length);
		const index = Math.min(Math.max(at, 0), marks.length - 1);
		for (let distance = 0; distance < marks.length; distance++) {
			for (const i of [index - distance, index + distance]) {
				if (marks[i] && !marks[i].disabled) return i;
			}
		}
		return -1;
	}

	function follow(event: PointerEvent) {
		const found = markAt(event.clientY);
		if (found < 0) return;
		const box = column!.getBoundingClientRect();
		const y = Math.min(Math.max(event.clientY - box.top, 0), box.height);
		const before = drag?.mark;
		drag = { pointer: event.pointerId, mark: found, y };
		if (found !== before) {
			moved = undefined;
			onjump(marks[found]);
		}
	}

	function down(event: PointerEvent) {
		if (event.button !== 0 || drag) return;
		column!.setPointerCapture(event.pointerId);
		follow(event);
	}

	function move(event: PointerEvent) {
		if (event.pointerId === drag?.pointer) follow(event);
	}

	function up(event: PointerEvent) {
		if (event.pointerId === drag?.pointer) drag = undefined;
	}

	function keydown(event: KeyboardEvent) {
		const buttons = [...column!.querySelectorAll('button')];
		const at = buttons.indexOf(document.activeElement as HTMLButtonElement);
		if (at < 0) return;
		const enabled = marks.flatMap((mark, i) => (mark.disabled ? [] : [i]));
		const next = {
			ArrowUp: enabled.filter((i) => i < at).at(-1),
			ArrowDown: enabled.find((i) => i > at),
			Home: enabled[0],
			End: enabled.at(-1)
		}[event.key];
		if (!['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return;
		event.preventDefault();
		if (next === undefined) return;
		moved = next;
		buttons[next].focus();
	}

	// A pointer has jumped by the time it clicks.
	function click(event: MouseEvent, mark: JumpMark) {
		if (event.detail === 0) onjump(mark);
	}

	function focusout(event: FocusEvent) {
		if (!column!.contains(event.relatedTarget as Node | null)) moved = undefined;
	}
</script>

<!--
@component
A column of marks beside a long list, such as its letters. A press or a drag along it jumps, with
the mark under the finger shown large beside it; the arrow keys move along it and Enter jumps. It
takes its height from its container, and thins the labels to dots where that is short.
-->

<div
	bind:this={column}
	role="group"
	aria-label={label}
	{...rest}
	data-tv-stretch
	data-no-drag
	class={cn(
		'relative flex h-full min-h-0 w-[max(--spacing(7),var(--touch-size,0px))] touch-none flex-col items-stretch select-none',
		className
	)}
	onpointerdown={down}
	onpointermove={move}
	onpointerup={up}
	onpointercancel={up}
	onlostpointercapture={up}
	onkeydown={keydown}
	onfocusout={focusout}
>
	{#each marks as mark, i (i)}
		<button
			type="button"
			tabindex={i === stop ? 0 : -1}
			title={mark.title}
			aria-label={mark.title ?? mark.label}
			aria-current={i === current ? 'true' : undefined}
			disabled={mark.disabled}
			class={cn(
				'group/mark flex min-h-0 flex-1 items-center justify-center rounded-control text-2xs leading-none',
				mark.disabled ? 'text-ink-faint' : 'text-ink-muted hover:text-ink'
			)}
			onclick={(event) => click(event, mark)}
		>
			<span
				class={cn(
					'flex min-w-5 items-center justify-center rounded-full px-1',
					i === current && 'bg-accent-soft py-0.5 font-semibold text-accent-ink'
				)}
			>
				{#if written(i)}
					{mark.label}
				{:else if dotted(i)}
					<span class="size-0.75 rounded-full bg-current"></span>
				{/if}
			</span>
		</button>
	{/each}
	{#if drag}
		<span
			aria-hidden="true"
			data-jump-bubble
			class="pointer-events-none absolute end-full z-10 me-3 flex size-14 -translate-y-1/2 items-center justify-center rounded-full border border-line-strong bg-surface-raised text-2xl font-semibold text-ink shadow-panel"
			style:top="clamp(var(--spacing) * 7, {drag.y}px, 100% - var(--spacing) * 7)"
		>
			{marks[drag.mark]?.label}
		</span>
	{/if}
</div>
