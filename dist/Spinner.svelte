<script lang="ts">
	import { cn } from './cn.js';

	interface Props {
		/**
		 * What is being waited on. Announced, so a busy control is not silent. Where text beside it
		 * already says so, wrap the spinner in an `aria-hidden` element.
		 */
		label?: string;
		/** Sized in em, so it matches whatever text it sits beside. */
		class?: string;
	}

	let { label = 'Loading', class: className }: Props = $props();
</script>

<span
	class={cn(
		'inline-block size-[1em] shrink-0 animate-spin rounded-full motion-reduce:animate-pulse',
		// Three sides in the track colour and one in the accent is what makes the
		// rotation visible; a ring of one colour spins and looks still.
		'border-2 border-line-strong border-t-accent',
		className
	)}
	data-reduced-motion="keep"
	role="status"
	aria-label={label}
></span>
