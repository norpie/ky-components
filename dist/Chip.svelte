<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import { cn } from './cn.js';

	interface Props extends Omit<HTMLButtonAttributes, 'children' | 'class'> {
		children: Snippet;
		/** Whether a toggle is on. Leave it out for a chip that does something once. */
		pressed?: boolean;
		class?: string;
	}

	let { children, pressed, type = 'button', class: className, ...rest }: Props = $props();
</script>

<button
	{type}
	aria-pressed={pressed}
	{...rest}
	class={cn(
		'relative inline-flex min-h-8 min-w-0 items-center justify-center gap-1.5 rounded-control border px-3 py-0.25 text-center text-sm font-medium wrap-anywhere',
		'transition-[color,background-color,border-color,scale] duration-fast enabled:motion-safe:active:scale-[0.98]',
		pressed
			? 'border-accent-ink bg-accent-soft text-accent-ink enabled:hover:bg-[color-mix(in_srgb,var(--color-accent)_17%,transparent)] enabled:active:bg-[color-mix(in_srgb,var(--color-accent)_22%,transparent)]'
			: 'border-line-strong bg-surface-raised text-ink enabled:hover:bg-surface-hover enabled:active:bg-surface-active',
		'disabled:cursor-not-allowed disabled:border-line disabled:text-ink-faint',
		pressed ? 'disabled:bg-disabled' : 'disabled:bg-transparent',
		// Forced colours would leave on and off alike.
		pressed &&
			'forced-colors:border-[Highlight]! forced-colors:bg-[Highlight]! forced-colors:text-[HighlightText]! forced-colors:outline-[CanvasText] forced-colors:forced-color-adjust-none forced-colors:disabled:border-[GrayText]! forced-colors:disabled:bg-[GrayText]! forced-colors:disabled:text-[Canvas]!',
		// The chip's own box is raised above a neighbour's 44px area, so it takes its own presses.
		'touch:before:absolute touch:before:-inset-px touch:before:z-[1] touch:before:rounded-control',
		'touch:after:absolute touch:after:top-1/2 touch:after:left-1/2 touch:after:size-full touch:after:min-h-touch touch:after:min-w-touch touch:after:-translate-1/2',
		className
	)}
>
	{@render children()}
</button>
