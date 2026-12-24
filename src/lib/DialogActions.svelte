<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from './cn.js';

	interface Props extends HTMLAttributes<HTMLDivElement> {
		/** The buttons, the confirming one last. */
		children: Snippet;
	}

	let { children, class: className, ...rest }: Props = $props();
</script>

<div {...rest} class={cn('flex flex-wrap justify-end gap-2', className)}>
	{@render children()}
</div>
