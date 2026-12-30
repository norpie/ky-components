<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../cn.js';
	import { setTv } from './tv.js';
	import { barItem, focusOn, isArrow, isBack, move, resume, type Arrow } from './tvFocus.js';

	interface Props extends HTMLAttributes<HTMLDivElement> {
		children: Snippet;
		/** Stays at the top, such as a `TvBar`. */
		bar?: Snippet;
		/** Back pressed on the bar's current item, or with no bar anywhere: leave this screen. */
		onback?: () => void;
	}

	let { children, bar, onback, class: className, ...rest }: Props = $props();

	let screen = $state<HTMLDivElement>();
	/** Where the focus was under the bar. */
	let last: HTMLElement | undefined;

	setTv({
		get element() {
			return screen;
		}
	});

	// A key is this screen's when the focus is in it, or nowhere and the screen fills the window and
	// is the one on top in its middle.
	function mine(target: EventTarget | null): boolean {
		if (!screen || !(target instanceof Element)) return false;
		if (screen.contains(target)) return true;
		if (target !== document.body && target !== document.documentElement) return false;
		const { width, height } = screen.getBoundingClientRect();
		if (width < innerWidth * 0.9 || height < innerHeight * 0.9) return false;
		const top = document.elementFromPoint(innerWidth / 2, innerHeight / 2);
		return top?.closest('[data-tv]') === screen;
	}

	const plain = (event: KeyboardEvent) =>
		!event.defaultPrevented && !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey;

	const textual = (element: Element) =>
		element.matches(
			'textarea, [contenteditable="true"], input:not([type="button"], [type="checkbox"], [type="radio"], [type="range"], [type="submit"], [type="reset"], [type="file"], [type="color"], [type="image"])'
		);

	/** Whether what has the focus needs this arrow itself. */
	function keeps(element: Element, key: Arrow, repeat: boolean): boolean {
		const sideways = key === 'ArrowLeft' || key === 'ArrowRight';
		if (element.matches('textarea')) {
			const field = element as HTMLTextAreaElement;
			if (sideways) return true;
			const at = key === 'ArrowUp' ? 0 : field.value.length;
			return field.selectionStart !== at || field.selectionEnd !== at;
		}
		if (element.matches('[contenteditable="true"]')) return true;
		if (sideways && element.matches('input[type="range"]')) {
			const { value, min, max, step } = element as HTMLInputElement;
			// At its end a new press moves on, but a held key stops there. A value is rounded to the
			// step, so the end is anything closer to it than that.
			const left = Math.abs(Number(value) - Number(key === 'ArrowLeft' ? min : max));
			return repeat || !(left < Number(step || 1));
		}
		return sideways && (textual(element) || element.matches('select, input[type="radio"]'));
	}

	function go(event: KeyboardEvent, from: Element, key: Arrow) {
		event.preventDefault();
		const next =
			from instanceof HTMLElement && from !== screen && screen!.contains(from)
				? move(screen!, from, key, last)
				: resume(screen!, last);
		if (next) focusOn(next, event.repeat);
	}

	// A slider and a radio take all four arrows, and a closed `Select` or `Menu` opens on Up and
	// Down, so that a remote could not get past them: those two keys are caught first. Enter still
	// opens.
	const holds =
		'input[type="range"], input[type="radio"], [role="radio"], [aria-haspopup][aria-expanded="false"]';

	function early(event: KeyboardEvent) {
		// A remote's OK is Enter, which a checkbox doesn't take.
		if (event.key === 'Enter') {
			const box = event.target as HTMLElement;
			if (!plain(event) || event.repeat || !mine(box)) return;
			if (!box.matches('[role="checkbox"], input[type="checkbox"]')) return;
			event.preventDefault();
			box.click();
			return;
		}
		if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
		const target = event.target as Element;
		if (!plain(event) || !mine(target) || !target.matches(holds)) return;
		event.stopPropagation();
		go(event, target, event.key);
	}

	function keydown(event: KeyboardEvent) {
		if (!plain(event) || !mine(event.target)) return;
		const target = event.target as HTMLElement;
		if (isArrow(event.key)) {
			if (!keeps(target, event.key, event.repeat)) go(event, target, event.key);
			return;
		}
		// A dialog closes itself.
		if (!isBack(event.key) || target.closest('[role="dialog"]')) return;
		if (event.key === 'Backspace' && textual(target)) return;
		const current = barItem(screen!);
		if (current && current !== target) {
			event.preventDefault();
			focusOn(current, event.repeat);
		} else if (onback && !event.repeat) {
			event.preventDefault();
			onback();
		}
	}

	function focusin(event: FocusEvent) {
		const target = event.target as HTMLElement;
		if (!target.closest('[data-tv-bar], [role="dialog"]')) last = target;
	}

	// Text and icons with the focus turn into a filled plate. A card with a picture draws its own.
	const plate = [
		'[&_:is(a,button,summary):not([data-tv-card]):focus-visible]:bg-ink',
		'[&_:is(a,button,summary):not([data-tv-card]):focus-visible]:text-canvas',
		'[&_:is(a,button,summary):not([data-tv-card]):focus-visible]:outline-none',
		'[&_:is(a,button,summary):not([data-tv-card]):focus-visible_*:not([data-tv-keep],[data-tv-keep]_*)]:text-canvas'
	];
</script>

<svelte:window onkeydowncapture={early} onkeydown={keydown} />

<!--
@component
A screen for a TV, worked with the arrow keys. Everything inside is larger, since it is read from
across a room, and what has the focus is clearly marked. The arrows move the focus to what lies
that way. Back (Escape, Backspace, a remote's Back) goes to the bar's current item, and from there
to `onback`.

Mark an element `data-tv-row` to keep Left and Right inside it, as a `Shelf` and a `TvBar` do, or
`data-tv-row="current"` to also land on its current item when it is entered from above or below.
`data-tv-first` on a group lands on its first item instead: what stands before a slider can't be
reached from it with Left. `data-tv-start` marks what the first press goes to. The margin of the screen is `--tv-margin`.
-->

<div
	{...rest}
	bind:this={screen}
	data-tv
	class={cn(
		'relative flex h-dvh max-h-full min-h-0 w-full flex-col overflow-hidden bg-canvas text-base text-ink',
		// One step for a 1920 by 1080 screen, in proportion on others; text goes with it.
		'[--spacing:clamp(0.25rem,min(100vw/240,100vh/135),1rem)]',
		'[--text-2xs:max(0.75rem,calc(var(--spacing)*2.5))] [--text-sm:max(0.875rem,calc(var(--spacing)*3.25))] [--text-xs:max(0.8125rem,calc(var(--spacing)*2.75))]',
		'[--text-base:max(1rem,calc(var(--spacing)*3.5))] [--text-lg:max(1.125rem,calc(var(--spacing)*4))] [--text-xl:max(1.25rem,calc(var(--spacing)*4.75))]',
		'[--text-2xl:max(1.5rem,calc(var(--spacing)*5.5))] [--text-3xl:max(1.75rem,calc(var(--spacing)*7.5))] [--text-4xl:max(2rem,calc(var(--spacing)*9))]',
		'[--text-5xl:max(2.5rem,calc(var(--spacing)*10.5))]',
		'[--radius-control:calc(var(--spacing)*1.5)] [--radius-panel:calc(var(--spacing)*2.5)] [--tv-margin:5vw]',
		'[&_:is(input,textarea,select):focus-visible]:outline-[length:calc(var(--spacing)*0.5)]',
		'[&_input:focus-visible~[data-slider-thumb]]:scale-150 [&_input:focus-visible~[data-slider-thumb]]:outline-[length:calc(var(--spacing)*0.75)] [&_input:focus-visible~[data-slider-thumb]]:outline-offset-[calc(var(--spacing)*0.5)]',
		// An `IconButton` gives its icon a size in pixels.
		"[&_button_svg[width='19']]:size-5",
		plate,
		className
	)}
	onfocusin={focusin}
>
	{#if bar}
		<div data-tv-bar class="shrink-0 px-(--tv-margin) pt-[5vh] pb-4">{@render bar()}</div>
	{/if}
	<div
		class={cn(
			'min-h-0 flex-1 [scrollbar-width:none] overflow-x-hidden overflow-y-auto px-(--tv-margin) pb-[5vh]',
			bar ? 'pt-3' : 'pt-[5vh]'
		)}
	>
		{@render children()}
	</div>
</div>
