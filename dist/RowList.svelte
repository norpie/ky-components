<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from './cn.js';

	interface Props extends HTMLAttributes<HTMLUListElement> {
		/** The `RowItem`s. An empty list draws nothing; put an `EmptyState` in an `{#if}` around it. */
		children: Snippet;
		/**
		 * Lets the list reach past the text around it by the padding of its rows, so that their text
		 * lines up with the page. Needs that much room beside it.
		 */
		bleed?: boolean;
	}

	let { children, bleed = false, class: className, ...rest }: Props = $props();
</script>

<ul {...rest} class={cn('divide-y divide-line', bleed && '-mx-3', className)}>
	{@render children()}
</ul>
