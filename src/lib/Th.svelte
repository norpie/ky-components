<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLThAttributes } from 'svelte/elements';
	import { cn } from './cn.js';

	/** Extends the cell's own attributes, for the same reason `Td` does. */
	interface Props extends HTMLThAttributes {
		children?: Snippet;
		/** Alignment is per column and stated here. The stylesheet used to right-align by
		    column index, which right-aligned "Asset / market" on the activity table. */
		align?: 'left' | 'right';
		class?: string;
	}

	let { children, align = 'left', class: className, ...rest }: Props = $props();

	// Columns carry their own gutter: right-aligned figures otherwise butt straight into the
	// next heading, which is what "Limit priceCreated" was.
	//
	// The header rule is an inset shadow rather than a border. `border-collapse: collapse`
	// gives the border between the header and the first row to the table, which scrolls,
	// so a sticky header drawn with one loses its underline the moment it starts sticking.
</script>

<th
	scope="col"
	class={cn(
		// Tables sit in panels, so the sticky header matches `surface-raised`.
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
