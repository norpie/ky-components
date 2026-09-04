<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';

	interface Props {
		children?: Snippet;
		/** Alignment is per column and stated here. The stylesheet used to right-align by
		    column index, which right-aligned "Asset / market" on the activity table. */
		align?: 'left' | 'right';
		class?: string;
	}

	let { children, align = 'left', class: className }: Props = $props();

	// Columns carry their own gutter: right-aligned figures otherwise butt straight into the
	// next heading, which is what "Limit priceCreated" was.
</script>

<th
	scope="col"
	class={cn(
		'sticky top-0 z-1 bg-surface px-2 pb-2 text-2xs font-normal text-ink-muted first:pl-0 last:pr-0',
		align === 'right' ? 'text-right' : 'text-left',
		className
	)}
>
	{#if children}{@render children()}{/if}
</th>
