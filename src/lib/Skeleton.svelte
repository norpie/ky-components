<script lang="ts">
	import { cn } from './cn.js';

	interface Props {
		/** Width, height and shape. Defaults to a full-width line of text. */
		class?: string;
		/** For a width computed rather than chosen, which no utility can carry. */
		style?: string;
	}

	let { class: className, style }: Props = $props();
</script>

<!-- `aria-hidden`, and never given a label: a reader should be told the region is busy by
     the `aria-busy` on whatever holds these, not read a bar per cell. The global
     reduced-motion rule in styles.css settles the pulse. -->
<span
	class={cn('block h-[1em] w-full animate-pulse rounded-control bg-surface-strong', className)}
	{style}
	aria-hidden="true"
></span>
