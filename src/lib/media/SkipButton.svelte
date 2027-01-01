<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../cn.js';
	import IconButton from '../IconButton.svelte';
	import SkipArrow from './SkipArrow.svelte';
	import { spoken } from './time.js';
	import { overlayPlate, type Tone } from './tone.js';

	interface Props extends HTMLAttributes<HTMLSpanElement> {
		/** How far it skips. Negative goes back. */
		seconds: number;
		onskip: (seconds: number) => void;
		size?: 'sm' | 'md' | 'lg';
		/** `overlay` is for a button on a picture or a video. */
		tone?: Tone;
		disabled?: boolean;
	}

	let {
		seconds,
		onskip,
		size = 'lg',
		tone = 'default',
		disabled = false,
		class: className,
		...rest
	}: Props = $props();

	// Larger than `IconButton`'s own, to have room for the number inside the arrow.
	const icons = { sm: '[&_svg]:size-6.5', md: '[&_svg]:size-7.5', lg: '[&_svg]:size-8.5' };

	const back = $derived(seconds < 0);
</script>

<!--
@component
A button that skips back or on, with the number of seconds inside its arrow. It needs a
`TooltipProvider`, as every `IconButton` does.
-->

<span
	{...rest}
	class={cn(
		'group relative inline-flex shrink-0',
		tone === 'overlay'
			? `${overlayPlate} rounded-control ring-1 ring-on-overlay/40`
			: 'rounded-full',
		className
	)}
>
	<IconButton
		label="Skip {back ? 'back' : 'forward'} {spoken(Math.abs(seconds))}"
		icon={SkipArrow}
		{size}
		{disabled}
		tooltipSide="right"
		round={tone !== 'overlay'}
		class={cn(icons[size], back && '[&_svg]:-scale-x-100')}
		onclick={() => onskip(seconds)}
	/>
	<span
		aria-hidden="true"
		class={cn(
			'pointer-events-none absolute inset-0 flex items-center justify-center pt-0.5 text-2xs leading-none font-semibold tabular-nums',
			disabled ? 'text-ink-faint' : 'text-ink-muted group-hover:text-ink'
		)}
	>
		{Math.abs(seconds)}
	</span>
</span>
