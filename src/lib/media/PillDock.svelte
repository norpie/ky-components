<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { trackBottomBar } from '../bottomBar.js';
	import { cn } from '../cn.js';

	interface Props extends HTMLAttributes<HTMLDivElement> {
		/** The pills, such as a `PlayerPill` and a `PlacePill`, in that order. */
		children: Snippet;
		/** Takes the pills away, as for a full-screen player. */
		hidden?: boolean;
	}

	let { children, hidden = false, class: className, ...rest }: Props = $props();
</script>

<!--
@component
Holds the pills that float at the bottom of the window: one over the other on a phone, side by side
where there is room. The pills go while a `SaveBar` shows. Its height is in `--bottom-bar-height` on
the root element, so give what scrolls under it that much room at its end, and keep what takes the
focus clear of it, on what scrolls:
`scroll-padding-bottom: calc(var(--bottom-bar-height, 0px) + 1rem)`.
-->

<div
	{...rest}
	{hidden}
	{@attach trackBottomBar}
	class={cn(
		'pointer-events-none fixed inset-x-0 bottom-[max(--spacing(3),var(--spacing-safe-bottom))] z-40 flex flex-col items-center gap-2 pr-[max(--spacing(3),var(--spacing-safe-right))] pl-[max(--spacing(3),var(--spacing-safe-left))] *:pointer-events-auto empty:hidden md:bottom-[max(--spacing(6),var(--spacing-safe-bottom))] md:flex-row md:flex-wrap md:justify-center md:gap-3',
		'[--player-pill-width:min(100%,--spacing(120))] md:[--player-pill-width:--spacing(80)]',
		className,
		// After the caller's classes, which must not bring back what has to be away.
		hidden && 'hidden',
		'[:root:has([data-save-bar])_&]:hidden'
	)}
>
	{@render children()}
</div>
