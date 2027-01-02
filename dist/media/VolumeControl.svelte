<script lang="ts">
	import SpeakerHighIcon from 'phosphor-svelte/lib/SpeakerHighIcon';
	import SpeakerLowIcon from 'phosphor-svelte/lib/SpeakerLowIcon';
	import SpeakerSlashIcon from 'phosphor-svelte/lib/SpeakerSlashIcon';
	import { flushSync } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../cn.js';
	import IconButton from '../IconButton.svelte';
	import Slider from '../Slider.svelte';
	import { overlayPlate, type Tone } from './tone.js';

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'onchange'> {
		/** From 0 to 1. */
		value?: number;
		muted?: boolean;
		/** Called with each new volume, during a drag too. */
		onchange?: (value: number) => void;
		onmute?: (muted: boolean) => void;
		/** The slider's accessible name. */
		label?: string;
		/** `overlay` is for a control on a picture or a video. */
		tone?: Tone;
	}

	let {
		value = $bindable(1),
		muted = $bindable(false),
		onchange,
		onmute,
		label = 'Volume',
		tone = 'default',
		class: className,
		...rest
	}: Props = $props();

	const silent = $derived(muted || value <= 0);
	/** What a press on a slider at zero goes back to. */
	let heard = 0.5;
	/** As it was before a drag, for one the browser takes away. */
	let before = { value: 1, muted: false };

	function set(next: number) {
		if (next === value) return;
		value = next;
		onchange?.(next);
	}

	function mute(next: boolean) {
		if (next === muted) return;
		muted = next;
		onmute?.(next);
	}

	function remember() {
		before = { value, muted };
		if (!silent) heard = value;
	}

	const KEYS = [
		'ArrowLeft',
		'ArrowRight',
		'ArrowDown',
		'ArrowUp',
		'PageDown',
		'PageUp',
		'Home',
		'End'
	];
	let keyedAt = -Infinity;

	// Keys less than a second apart are one gesture, as a drag is.
	function keydown(event: KeyboardEvent) {
		if (!KEYS.includes(event.key) || event.altKey || event.ctrlKey || event.metaKey) return;
		if (muted) {
			mute(false);
			// Before the browser moves the slider, so that it moves from the real value.
			flushSync();
		}
		if (event.timeStamp - keyedAt > 1000) remember();
		keyedAt = event.timeStamp;
	}

	function toggle() {
		if (!silent) {
			heard = value;
			mute(true);
			return;
		}
		if (value <= 0) set(heard);
		mute(false);
	}
</script>

<!--
@component
A speaker button that mutes, and a slider. Moving the slider ends the mute. It needs a
`TooltipProvider`, as every `IconButton` does.
-->

<div
	{...rest}
	data-tv-first
	class={cn(
		'flex min-w-0 items-center gap-1',
		tone === 'overlay' && `rounded-control pr-3 ring-1 ring-on-overlay/40 ${overlayPlate}`,
		className
	)}
>
	<IconButton
		label={silent ? 'Unmute' : 'Mute'}
		icon={silent ? SpeakerSlashIcon : value < 0.5 ? SpeakerLowIcon : SpeakerHighIcon}
		size={tone === 'overlay' ? 'lg' : 'md'}
		round={tone !== 'overlay'}
		tooltipSide="right"
		onclick={toggle}
	/>
	<Slider
		tone={tone === 'overlay' ? 'overlay' : 'ink'}
		{label}
		max={1}
		step={0.05}
		value={silent ? 0 : value}
		valueText={(next) => `${Math.round(next * 100)} percent`}
		onpointerdown={() => {
			keyedAt = -Infinity;
			remember();
		}}
		onkeydown={keydown}
		onslide={(next) => {
			set(next);
			mute(false);
		}}
		oncancel={() => {
			set(before.value);
			mute(before.muted);
		}}
		class="min-w-16 flex-1"
	/>
</div>
