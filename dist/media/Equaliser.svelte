<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../cn.js';

	interface Props extends HTMLAttributes<HTMLSpanElement> {
		/** The bars move. Paused, or under reduced motion, they stand still. */
		playing?: boolean;
		/** The accessible name, such as "Playing". Without one the mark is decoration. */
		label?: string;
	}

	let { playing = false, label, class: className, ...rest }: Props = $props();

	const name = $derived(rest['aria-label'] ?? label);
</script>

<!--
@component
Three bars that mark what is playing, in the colour of the text around them.
-->

<span
	role={name ? 'img' : undefined}
	aria-label={name}
	aria-hidden={name ? undefined : 'true'}
	{...rest}
	class={cn(
		'inline-flex size-3.5 shrink-0 items-end justify-between',
		playing && 'moving',
		className
	)}
>
	<span class="h-3/5 w-[22%] rounded-full bg-current forced-colors:bg-[CanvasText]"></span>
	<span class="h-full w-[22%] rounded-full bg-current forced-colors:bg-[CanvasText]"></span>
	<span class="h-2/5 w-[22%] rounded-full bg-current forced-colors:bg-[CanvasText]"></span>
</span>

<style>
	@media (prefers-reduced-motion: no-preference) {
		/* Scaled, not resized, which would lay the page out on every frame. `--low` brings each bar
		   down to a quarter of the mark. */
		.moving > span {
			transform-origin: bottom;
			animation: bounce 0.9s ease-in-out infinite;
			--low: calc(25 / 60);
		}

		.moving > span:nth-child(2) {
			animation-delay: -0.6s;
			--low: 0.25;
		}

		.moving > span:nth-child(3) {
			animation-delay: -0.3s;
			--low: calc(25 / 40);
		}
	}

	@keyframes bounce {
		50% {
			transform: scaleY(var(--low));
		}
	}
</style>
