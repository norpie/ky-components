<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from './cn.js';

	interface Props extends HTMLAttributes<HTMLUListElement> {
		/** The `RowItem`s. An empty list draws nothing; put an `EmptyState` in an `{#if}` around it. */
		children: Snippet;
	}

	let { children, class: className, ...rest }: Props = $props();
</script>

<ul {...rest} class={cn('divide-y divide-line', className)}>
	{@render children()}
</ul>
