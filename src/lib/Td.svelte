<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLTdAttributes } from 'svelte/elements';
	import { cn } from './cn.js';
	import { cut, getSized } from './Th.svelte';

	/**
	 * Extends the cell's own attributes, so `title`, `colspan` and the aria
	 * properties pass through. A dense figures column has room for the number and
	 * nothing else, and `title` is where the reading behind it goes — its date,
	 * its source, the shop it came from. A `Td` that swallowed those would push
	 * every caller into wrapping its content in a `<span>` to get one back.
	 */
	interface Props extends HTMLTdAttributes {
		children?: Snippet;
		align?: 'left' | 'right';
		/** Amounts and quantities: monospaced, tabular figures, right-aligned so decimal
		    points line up down the column. */
		numeric?: boolean;
		class?: string;
	}

	let { children, align, numeric = false, class: className, ...rest }: Props = $props();

	const sized = getSized();

	let alignment = $derived((align ?? (numeric ? 'right' : 'left')) === 'right');
</script>

<td
	class={cn(
		// The last column keeps its padding: a vertical scrollbar lands on that edge, and an
		// overlay one paints over the digits rather than taking width from them.
		'h-touch border-t border-line px-2 py-1.5 text-ink-muted first:pl-3 last:pr-3',
		numeric ? 'font-mono text-xs text-ink tabular-nums' : 'wrap-break-word',
		alignment ? 'text-right' : 'text-left',
		sized() && cut,
		className
	)}
	{...rest}
>
	{#if children}{@render children()}{/if}
</td>
