<script module lang="ts">
	import { getContext, setContext } from 'svelte';

	const key = Symbol('ky-table');

	/** Whether the table sizes its columns in pixels, so a cell can be narrower than its text. */
	export function setSized(sized: () => boolean): void {
		setContext(key, sized);
	}

	export function getSized(): () => boolean {
		return getContext<(() => boolean) | undefined>(key) ?? (() => false);
	}

	const surfaceKey = Symbol('ky-table-surface');

	/** What the table stands on. The sticky header matches it. */
	export function setSurface(surface: () => 'raised' | 'canvas'): void {
		setContext(surfaceKey, surface);
	}

	/**
	 * Cuts a body cell's text in such a table. The margin, as wide as the cell's own padding, keeps a
	 * focus outline whole at an edge without padding.
	 */
	export const cut = 'overflow-clip text-ellipsis [overflow-clip-margin:content-box_--spacing(2)]';
</script>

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

	const sized = getSized();
	const surface = getContext<(() => 'raised' | 'canvas') | undefined>(surfaceKey);

	// Columns carry their own gutter: right-aligned figures otherwise butt straight into the
	// next heading, which is what "Limit priceCreated" was.
	//
	// The header rule is an inset shadow rather than a border. `border-collapse: collapse`
	// gives the border between the header and the first row to the table, which scrolls,
	// so a sticky header drawn with one loses its underline the moment it starts sticking.
	//
	// A column heading is cut without the margin, which counts from the content box and so would
	// clip the resize handle of the last column.
</script>

<th
	{scope}
	class={cn(
		scope === 'row'
			? 'h-touch border-t border-line px-2 py-1.5 font-normal wrap-break-word text-ink first:pl-3 last:pr-3'
			: // The last column keeps its padding: a vertical scrollbar lands on that edge, and an
				// overlay one paints over the digits rather than taking width from them.
				'sticky top-0 z-1 h-touch bg-canvas px-2 py-1.5 text-xs font-normal text-ink-muted shadow-[inset_0_-1px_0_var(--color-line)] first:pl-3 last:pr-3 aria-[sort=ascending]:font-medium aria-[sort=ascending]:text-ink aria-[sort=descending]:font-medium aria-[sort=descending]:text-ink',
		scope !== 'row' && surface?.() === 'raised' && 'bg-surface-raised',
		align === 'right' ? 'text-right' : 'text-left',
		sized() && (scope === 'row' ? cut : 'overflow-clip text-ellipsis'),
		className
	)}
	{...rest}
>
	{#if children}{@render children()}{/if}
</th>
