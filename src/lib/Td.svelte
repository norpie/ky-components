<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';

	interface Props {
		children?: Snippet;
		align?: 'left' | 'right';
		/** Amounts and quantities: monospaced, tabular figures, right-aligned so decimal
		    points line up down the column. */
		numeric?: boolean;
		class?: string;
	}

	let { children, align, numeric = false, class: className }: Props = $props();

	let alignment = $derived((align ?? (numeric ? 'right' : 'left')) === 'right');
</script>

<td
	class={cn(
		'border-t border-line px-2 py-2.25 text-ink-muted first:pl-0 last:pr-0',
		numeric && 'font-mono text-2xs tabular-nums',
		alignment ? 'text-right' : 'text-left',
		className
	)}
>
	{#if children}{@render children()}{/if}
</td>
