<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLTdAttributes } from 'svelte/elements';
	import { cn } from './cn.js';
	import { cut, getRows, getSized, phoneCell, type PhoneCell } from './Th.svelte';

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
		/**
		 * The cell's place below `md` in a table with `phone="rows"`, where a row is two lines:
		 * `title` and `value` above, `detail` and `note` below, `action` beside both. A cell without
		 * it is hidden there, unless it spans columns.
		 */
		phone?: PhoneCell;
		/** A muted word before the content, only in that form: what the hidden header said. */
		before?: string;
		/** The same, after the content. */
		after?: string;
		class?: string;
	}

	let {
		children,
		align,
		numeric = false,
		phone,
		before,
		after,
		colspan,
		class: className,
		...rest
	}: Props = $props();

	const sized = getSized();
	const rows = getRows();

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
		rows() && [
			'text-(--cell-ink)',
			numeric ? '[--cell-ink:var(--color-ink)]' : '[--cell-ink:var(--color-ink-muted)]',
			phoneCell(phone, Number(colspan ?? 1))
		],
		className
	)}
	{colspan}
	{...rest}
>
	<!-- The accessible name drops a plain space between the word and the figure, and a line break here
	     would be a second space on screen. -->
	<!-- prettier-ignore -->
	{#if rows() && before}<span class="text-sm text-ink-muted md:hidden">{before}&nbsp;</span>{/if}{@render children?.()}{#if rows() && after}<span
			class="text-sm text-ink-muted md:hidden"
		>
			&nbsp;{after}
		</span>{/if}
</td>
