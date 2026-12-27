<script lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';
	import { cn } from './cn.js';
	import { fieldAria, getField } from './field.js';

	interface Props extends Omit<
		HTMLInputAttributes,
		'value' | 'type' | 'min' | 'max' | 'step' | 'disabled' | 'class' | 'children'
	> {
		/** Follows the thumb while it moves. */
		value?: number;
		min?: number;
		/** At or under `min`, or `NaN` as a video's duration is before it is known, the slider is empty and disabled. */
		max?: number;
		step?: number;
		/** The accessible name. Inside a `Field` the field's label names the slider instead. */
		label?: string;
		/** The value in words, such as "1 minute 5 seconds". */
		valueText?: (value: number) => string;
		/** `ink` is quiet, and `overlay` is for a slider on a picture or a video. */
		tone?: 'accent' | 'ink' | 'overlay';
		disabled?: boolean;
		/** Called with each new value while the slider moves, by a drag or a key. */
		onslide?: (value: number) => void;
		/** Called once at the end of a drag, and for each key. */
		oncommit?: (value: number) => void;
		/** Called when the browser takes a drag away, such as for a scroll. `value` is put back. */
		oncancel?: () => void;
		class?: string;
	}

	let {
		value = $bindable(),
		min = 0,
		max = 100,
		step = 1,
		label,
		valueText,
		tone = 'accent',
		disabled = false,
		onslide,
		oncommit,
		oncancel,
		class: className,
		oninput: callerOninput,
		onchange: callerOnchange,
		onpointerdown: callerOnpointerdown,
		...rest
	}: Props = $props();

	const field = getField();

	// What a form reset goes back to.
	const initial = value;

	let input = $state<HTMLInputElement>();
	/** The pointer that is dragging. */
	let pointer: number | undefined;
	/** The last value slid to, until it is committed or cancelled. */
	let slid: number | undefined;
	let before: number | undefined;
	/** What is drawn during a drag, whatever `value` the host sets meanwhile. */
	let dragged = $state<number>();

	let empty = $derived(!(max > min));
	let off = $derived(disabled || empty);
	let shown = $derived(
		empty ? min : (dragged ?? Math.min(max, Math.max(min, value ?? initial ?? min)))
	);
	let part = $derived(empty ? 0 : (shown - min) / (max - min));

	let ariaLabel = $derived(rest['aria-label'] ?? label);
	let labelledby = $derived(rest['aria-labelledby'] ?? (ariaLabel ? undefined : field?.labelledby));

	function commit() {
		if (slid === undefined) return;
		const result = slid;
		slid = undefined;
		value = result;
		oncommit?.(result);
	}

	function onpointerdown(event: PointerEvent & { currentTarget: HTMLInputElement }) {
		callerOnpointerdown?.(event);
		if (event.button !== 0 || off) return;
		pointer = event.pointerId;
		before = value;
	}

	function oninput(event: Event & { currentTarget: HTMLInputElement }) {
		callerOninput?.(event);
		const next = event.currentTarget.valueAsNumber;
		slid = next;
		if (pointer !== undefined) dragged = next;
		value = next;
		onslide?.(next);
	}

	// A drag commits when its pointer lifts: one that ends where it began fires no `change`.
	function onchange(event: Event & { currentTarget: HTMLInputElement }) {
		callerOnchange?.(event);
		if (pointer === undefined) commit();
	}

	function release(event: PointerEvent) {
		if (event.pointerId !== pointer) return;
		pointer = undefined;
		dragged = undefined;
		commit();
	}

	function cancel(event: PointerEvent) {
		if (event.pointerId !== pointer) return;
		pointer = undefined;
		dragged = undefined;
		if (slid === undefined) return;
		// A value that the host set since the last slide stays.
		if (value === slid) value = before;
		slid = undefined;
		// `shown` may be what it was before the drag, so Svelte would not write it again.
		if (input) input.value = String(value ?? initial ?? min);
		oncancel?.();
	}

	function onreset(event: Event) {
		if (event.target === input?.form && !event.defaultPrevented) value = initial;
	}

	const tones = {
		accent: {
			track: 'bg-line-strong',
			fill: 'bg-accent',
			thumb: 'bg-accent peer-focus-visible:outline-focus'
		},
		ink: {
			track: 'bg-line-strong',
			fill: 'bg-ink',
			thumb: 'bg-ink peer-focus-visible:outline-focus'
		},
		overlay: {
			track: 'bg-on-overlay/40 ring-1 ring-overlay',
			fill: 'bg-on-overlay',
			thumb: 'bg-on-overlay ring-1 ring-overlay-strong peer-focus-visible:outline-on-overlay'
		}
	};
</script>

<!-- In the capture phase, since an ancestor may stop these events. -->
<svelte:window onpointerupcapture={release} onpointercancelcapture={cancel} />
<svelte:document {onreset} />

<span
	class={cn(
		'relative grid h-[max(--spacing(9),var(--touch-size,0px))] min-w-0 grid-cols-[minmax(0,1fr)]',
		className
	)}
	style:--part={part}
>
	<!-- A native range, unseen, over what is drawn: a phone's screen reader can't adjust a
	     `role="slider"` that isn't one. Its thumb is as wide as the drawn one, so both agree on
	     where a value is. -->
	<input
		bind:this={input}
		{...rest}
		{...fieldAria(field, rest)}
		type="range"
		{min}
		max={empty ? min : max}
		{step}
		value={shown}
		defaultValue={initial ?? min}
		disabled={off}
		aria-label={ariaLabel}
		aria-labelledby={labelledby}
		aria-valuetext={valueText && !empty ? valueText(shown) : rest['aria-valuetext']}
		class={cn(
			'peer z-[1] m-0 h-full w-full cursor-pointer touch-pan-y appearance-none opacity-0 disabled:cursor-not-allowed',
			'[&::-webkit-slider-thumb]:h-9 [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:appearance-none',
			'[&::-moz-range-thumb]:h-9 [&::-moz-range-thumb]:w-3.5 [&::-moz-range-thumb]:border-0'
		)}
		{onpointerdown}
		{oninput}
		{onchange}
	/>
	<span
		aria-hidden="true"
		class={cn(
			'absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full peer-disabled:bg-line forced-colors:bg-[GrayText] forced-colors:peer-disabled:bg-[GrayText]',
			tones[tone].track
		)}
	></span>
	{#if !empty}
		<span
			aria-hidden="true"
			class={cn(
				'absolute start-0 top-1/2 h-1 w-[calc(var(--part)*(100%-var(--spacing)*3.5)+var(--spacing)*1.75)] -translate-y-1/2 rounded-full peer-disabled:bg-ink-faint forced-colors:bg-[Highlight] forced-colors:peer-disabled:bg-[GrayText]',
				tones[tone].fill
			)}
		></span>
		<span
			data-slider-thumb
			aria-hidden="true"
			class={cn(
				'pointer-events-none absolute start-[calc(var(--part)*(100%-var(--spacing)*3.5))] top-1/2 size-3.5 -translate-y-1/2 rounded-full',
				'transition-[scale] duration-fast ease-move peer-enabled:peer-hover:scale-125 peer-enabled:peer-active:scale-125',
				'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-disabled:bg-ink-faint forced-colors:bg-[Highlight] forced-colors:peer-disabled:bg-[GrayText]',
				tones[tone].thumb
			)}
		></span>
	{/if}
</span>
