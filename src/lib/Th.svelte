<script module lang="ts">
	import { getContext, setContext } from 'svelte';
	import { cn } from './cn.js';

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

	const rowsKey = Symbol('ky-table-rows');

	/** Whether the table lays its rows out as two lines below `md`. */
	export function setRows(rows: () => boolean): void {
		setContext(rowsKey, rows);
	}

	export function getRows(): () => boolean {
		return getContext<(() => boolean) | undefined>(rowsKey) ?? (() => false);
	}

	/** Where a cell goes in that form. */
	export type PhoneCell = 'title' | 'detail' | 'value' | 'note' | 'action';

	const places: Record<PhoneCell, string> = {
		title:
			'max-md:[grid-area:title] max-md:text-left max-md:text-base max-md:[--cell-ink:var(--color-ink)]',
		detail:
			'max-md:[grid-area:detail] max-md:text-left max-md:text-sm max-md:[--cell-ink:var(--color-ink-muted)]',
		value:
			'max-md:[grid-area:value] max-md:ml-3 max-md:text-right max-md:text-base max-md:[--cell-ink:var(--color-ink)]',
		note: 'max-md:[grid-area:note] max-md:ml-3 max-md:text-right max-md:text-sm max-md:[--cell-ink:var(--color-ink-muted)]',
		action:
			'max-md:[grid-area:action] max-md:ml-2 max-md:self-center max-md:text-right max-md:text-sm max-md:[--cell-ink:var(--color-ink-muted)]'
	};

	/** A cell's classes below `md` in such a table. */
	export function phoneCell(phone: PhoneCell | undefined, colspan: number): string {
		if (!phone && colspan < 2) return 'max-md:hidden';
		return cn(
			'max-md:block max-md:h-auto max-md:border-0 max-md:p-0 max-md:font-sans max-md:tabular-nums',
			phone ? places[phone] : 'max-md:col-span-full'
		);
	}

	/**
	 * A cell's padding, wider at the table's edges. Through variables, since a `first:pl-3` would win
	 * over a caller's `p-0`. The last column has it too: a vertical scrollbar lands on that edge, and
	 * an overlay one paints over the digits rather than taking width from them.
	 */
	export const padding =
		'py-1.5 pr-(--cell-end) pl-(--cell-start) [--cell-end:--spacing(2)] [--cell-start:--spacing(2)] first:[--cell-start:--spacing(3)] last:[--cell-end:--spacing(3)]';

	/**
	 * Cuts a body cell's text in such a table. The margin, as wide as the cell's own padding, keeps a
	 * focus outline whole at an edge without padding.
	 */
	export const cut = 'overflow-clip text-ellipsis [overflow-clip-margin:content-box_--spacing(2)]';
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLThAttributes } from 'svelte/elements';

	/** Extends the cell's own attributes, for the same reason `Td` does. */
	interface Props extends HTMLThAttributes {
		children?: Snippet;
		/** Set per column: `right` for a column of figures, matched by the `align` of its `Td`s. */
		align?: 'left' | 'right';
		/** `row` makes a row header: drawn like a `Td` in plain ink, not sticky. */
		scope?: HTMLThAttributes['scope'];
		/** A row header's place in a table with `phone="rows"`, as on a `Td`. */
		phone?: PhoneCell;
		class?: string;
	}

	let {
		children,
		align = 'left',
		scope = 'col',
		phone,
		colspan,
		class: className,
		...rest
	}: Props = $props();

	const rows = getRows();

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
		padding,
		scope === 'row'
			? 'h-touch border-t border-line font-normal wrap-break-word text-ink'
			: 'sticky top-0 z-1 h-touch bg-canvas text-xs font-normal text-ink-muted shadow-[inset_0_-1px_0_var(--color-line)] aria-[sort=ascending]:font-medium aria-[sort=ascending]:text-ink aria-[sort=descending]:font-medium aria-[sort=descending]:text-ink',
		scope !== 'row' && surface?.() === 'raised' && 'bg-surface-raised',
		align === 'right' ? 'text-right' : 'text-left',
		sized() && (scope === 'row' ? cut : 'overflow-clip text-ellipsis'),
		rows() && scope === 'row' && phoneCell(phone, Number(colspan ?? 1)),
		className
	)}
	{colspan}
	{...rest}
>
	{#if children}{@render children()}{/if}
</th>
