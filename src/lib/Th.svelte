<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLThAttributes } from 'svelte/elements';
	import { cn } from './cn.js';

	/** Extends the cell's own attributes, for the same reason `Td` does. */
	interface Props extends HTMLThAttributes {
		children?: Snippet;
		/** Set per column: `right` for a column of figures, matched by the `align` of its `Td`s. */
		align?: 'left' | 'right';
		/** `row` makes a row header: drawn like a `Td` in plain ink, not sticky. */
		scope?: HTMLThAttributes['scope'];
		class?: string;
	}

	let { children, align = 'left', scope = 'col', class: className, ...rest }: Props = $props();

	// Columns carry their own gutter: right-aligned figures otherwise butt straight into the
	// next heading, which is what "Limit priceCreated" was.
	//
	// The header rule is an inset shadow rather than a border. `border-collapse: collapse`
	// gives the border between the header and the first row to the table, which scrolls,
	// so a sticky header drawn with one loses its underline the moment it starts sticking.
</script>

<th
	{scope}
	class={cn(
		scope === 'row'
			? 'border-t border-line px-2 py-2.25 font-normal text-ink first:pl-0 last:pr-4'
			: // Tables sit in panels, so the sticky header matches `surface-raised`.
				// The last column keeps its padding: a vertical scrollbar lands on that edge, and an
				// overlay one paints over the digits rather than taking width from them.
				'sticky top-0 z-1 bg-surface-raised px-2 pb-2 text-2xs font-normal text-ink-muted shadow-[inset_0_-1px_0_var(--color-line)] first:pl-0 last:pr-4',
		align === 'right' ? 'text-right' : 'text-left',
		className
	)}
	{...rest}
>
	{#if children}{@render children()}{/if}
</th>
