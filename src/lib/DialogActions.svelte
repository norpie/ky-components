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

<!-- On a phone the buttons share the width. A busy `Button`'s hidden status is left alone. -->
<div
	{...rest}
	class={cn(
		'flex flex-wrap justify-end gap-2.5 touch:[&>:not(.sr-only)]:min-w-fit touch:[&>:not(.sr-only)]:flex-1',
		className
	)}
>
	{@render children()}
</div>
