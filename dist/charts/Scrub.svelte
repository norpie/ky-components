<!-- @component
The keyboard's and screen reader's way through a chart's stops: a native range, unseen, over the
plot. A phone's screen reader can't adjust a `role="slider"` that isn't one.
-->
<script lang="ts">
	import { on } from 'svelte/events';
	import { onTabbed } from './reading.svelte.js';

	interface Props {
		count: number;
		/** The stop being read, or `null`. */
		index: number | null;
		/** The stop the keyboard starts at, the last one by default. */
		rest?: number;
		/** The stop in words. */
		valueText: (index: number) => string;
		label: string;
		describedby?: string;
		onread: (index: number) => void;
		onhide: () => void;
		onblur: () => void;
	}

	let { count, index, rest, valueText, label, describedby, onread, onhide, onblur }: Props =
		$props();

	let shown = $derived(index ?? rest ?? count - 1);

	const moves = [
		'ArrowLeft',
		'ArrowRight',
		'ArrowUp',
		'ArrowDown',
		'PageUp',
		'PageDown',
		'Home',
		'End'
	];

	// A key that can't move the value fires no `input`, and should still bring the reading back.
	function onkeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') onhide();
		else if (moves.includes(event.key)) onread(shown);
	}

	// Listened to on the input itself: Svelte's own `oninput` runs only after the event has bubbled,
	// and a form around the chart would take a reading for a change of its data.
	function contain(input: HTMLInputElement) {
		const offInput = on(input, 'input', (event) => {
			event.stopPropagation();
			onread(input.valueAsNumber);
		});
		const offChange = on(input, 'change', (event) => event.stopPropagation());
		return () => {
			offInput();
			offChange();
		};
	}
</script>

<input
	type="range"
	min="0"
	max={count - 1}
	step="1"
	value={shown}
	aria-label={label}
	aria-valuetext={valueText(shown)}
	aria-describedby={describedby}
	class="pointer-events-none absolute inset-0 m-0 size-full opacity-0"
	{onblur}
	{onkeydown}
	onkeyup={onTabbed(() => onread(shown))}
	{@attach contain}
/>
