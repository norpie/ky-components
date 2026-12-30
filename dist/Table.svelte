<script lang="ts">
	import ArrowDownIcon from 'phosphor-svelte/lib/ArrowDownIcon';
	import ArrowsDownUpIcon from 'phosphor-svelte/lib/ArrowsDownUpIcon';
	import ArrowUpIcon from 'phosphor-svelte/lib/ArrowUpIcon';
	import type { Snippet } from 'svelte';
	import { cn } from './cn.js';
	import Th, { setRows, setSized, setSurface } from './Th.svelte';
	import type { TableColumn } from './types.js';

	interface Props {
		/** With `columns`, the body rows. Without it, the whole table. */
		children: Snippet;
		/**
		 * The column model. Given one, the table sizes its columns in pixels and renders
		 * the header row itself, so the caller supplies only `<tbody>`. An empty list
		 * counts as none, for a host whose columns arrive later. A word too long for its column
		 * breaks. A cell kept on one line with `whitespace-nowrap` is cut with "…";
		 * `class="overflow-visible"` lets it show.
		 */
		columns?: TableColumn[];
		/**
		 * Widths in pixels, by column key. Bindable, so a host that wants a width to
		 * survive a reload has somewhere to read it from and write it back to. Null, as an
		 * empty storage entry parses to, counts as no widths.
		 */
		widths?: Record<string, number> | null;
		/** The column ordering the rows. The table reports a header press and orders nothing itself. */
		sort?: string | null;
		descending?: boolean;
		onsort?: (key: string) => void;
		/** Whether the header cells carry drag handles. */
		resizable?: boolean;
		/**
		 * Names the scroll region. Once the table overflows, the container becomes a
		 * focusable region so a keyboard can scroll it, and a focus stop with no name
		 * announces as "group".
		 */
		label?: string;
		/** Names the `<table>` itself, and the scroll region too when `label` is not given. */
		tableLabel?: string;
		/** The scroll container, for a host that needs to return it to the top. */
		viewport?: HTMLDivElement | null;
		/**
		 * Whether the rows on screen answer a question the host has already moved past.
		 * A re-sort keeps the old ordering until the response lands, and an ordering that
		 * looks settled is read as the answer.
		 */
		busy?: boolean;
		/**
		 * What the table stands on: the page background (`canvas`), or a dialog or another raised
		 * layer (`raised`). The sticky header is painted in that colour.
		 */
		surface?: 'raised' | 'canvas';
		/**
		 * Lets the table reach past the text around it by the padding of its outer cells, so that its
		 * text lines up with the page. Needs that much room beside it.
		 */
		bleed?: boolean;
		/**
		 * `rows` lays each row out as two lines below `md` and hides the header. Each cell names its
		 * place with `phone`.
		 */
		phone?: 'rows';
		/**
		 * Applied to the scroll container, which is where a height belongs. A sticky
		 * header sticks to this element, so it needs a height here to stick to: without
		 * one the container never scrolls, the page scrolls instead, and the header
		 * leaves with it.
		 */
		class?: string;
	}

	// `widths` and `viewport` have no fallback: Svelte throws when a host binds an undefined
	// variable to a prop that has one.
	let {
		children,
		columns,
		widths = $bindable(),
		sort = null,
		descending = false,
		onsort,
		resizable = true,
		label,
		tableLabel,
		viewport = $bindable(),
		busy = false,
		surface = 'canvas',
		bleed = false,
		phone,
		class: className
	}: Props = $props();

	setSized(() => !!columns?.length);
	setSurface(() => surface);
	setRows(() => phone === 'rows');

	// The layout below `md` changes `display`, which takes a table's semantics away in some
	// browsers. The rows are the caller's own markup, so the roles are put on from here.
	function nameRows(table: HTMLTableElement) {
		if (phone !== 'rows') return;

		const name = () => {
			table.role = 'table';
			for (const group of [table.tHead, ...table.tBodies, table.tFoot]) {
				if (!group) continue;
				group.role = 'rowgroup';
				for (const row of group.rows) {
					row.role = 'row';
					for (const cell of row.cells) {
						if (cell.tagName === 'TD') cell.role = 'cell';
						else cell.role = cell.scope === 'row' ? 'rowheader' : 'columnheader';
					}
				}
			}
		};
		name();
		const observer = new MutationObserver(name);
		observer.observe(table, { childList: true, subtree: true });
		return () => observer.disconnect();
	}

	// The handles position against the header cell, which needs no `relative` of its own:
	// `Th` is sticky, and sticky is a positioned value. Passing `relative` in would take
	// the sticky away, because `cn` resolves the two as one conflict and the caller wins.

	/** Narrow enough for a count, wide enough to keep a header legible. */
	const MIN_WIDTH = 48;
	/** One arrow key press. */
	const STEP = 8;

	// The column that states no width takes the remainder, which is what keeps the
	// table exactly as wide as its container. Fixed layout hands leftover space to
	// the columns that have no width of their own, so there is nothing to compute.
	let elastic = $derived(columns?.find((column) => column.width == null)?.key ?? null);

	function width(column: TableColumn): number | null {
		if (column.key === elastic) return null;
		return widths?.[column.key] ?? column.width ?? null;
	}

	function floor(column: TableColumn): number {
		return column.minWidth ?? MIN_WIDTH;
	}

	function set(column: TableColumn, next: number): void {
		widths = { ...widths, [column.key]: Math.round(Math.max(floor(column), next)) };
	}

	let dragging = $state<string | null>(null);
	let origin = 0;
	let originWidth = 0;

	// Measured rather than read from `widths`, because a column that has never been
	// dragged has no entry there and the declared width is not necessarily what the
	// browser gave it.
	function startDrag(event: PointerEvent, column: TableColumn): void {
		if (event.button !== 0) return;

		const handle = event.currentTarget as HTMLElement;
		const cell = handle.closest('th');
		if (!cell) return;

		handle.setPointerCapture(event.pointerId);
		dragging = column.key;
		origin = event.clientX;
		originWidth = cell.getBoundingClientRect().width;
		event.preventDefault();
	}

	function moveDrag(event: PointerEvent, column: TableColumn): void {
		if (dragging !== column.key) return;
		// The main button is up, so its release went somewhere else.
		if (!(event.buttons & 1)) return endDrag(event);
		set(column, originWidth + (event.clientX - origin));
	}

	function endDrag(event: PointerEvent): void {
		const handle = event.currentTarget as HTMLElement;
		if (handle.hasPointerCapture(event.pointerId)) handle.releasePointerCapture(event.pointerId);
		dragging = null;
	}

	/** The keyboard half of the handle, without which a width is pointer-only. */
	function nudge(event: KeyboardEvent, column: TableColumn): void {
		const current = width(column) ?? 0;

		if (event.key === 'ArrowLeft') set(column, current - STEP);
		else if (event.key === 'ArrowRight') set(column, current + STEP);
		else if (event.key === 'Home' && column.width != null) set(column, column.width);
		else return;

		event.preventDefault();
	}

	function reset(column: TableColumn): void {
		if (column.width != null) set(column, column.width);
	}

	// Both dimensions are definite, which is what keeps a body cell out of the
	// sizing. `table-layout: fixed` is supposed to take column widths from the first
	// row alone; Chrome still resolves `max-content` against the rows, so a nowrap
	// owner name in the elastic column put a 284px floor under a column that was
	// meant to give way, and widening its neighbour scrolled the table instead.
	let fixedTotal = $derived(
		(columns ?? []).reduce((total, column) => total + (width(column) ?? 0), 0)
	);

	let tableStyle = $derived.by(() => {
		if (!columns?.length) return undefined;

		const held = columns.find((column) => column.key === elastic);
		// Without an elastic column the table is exactly its columns, and may leave
		// room to its right rather than stretch them past what they were given.
		if (!held) return `width:${fixedTotal}px`;
		return `width:100%;min-width:${fixedTotal + floor(held)}px`;
	});

	// A scroll container carries no keyboard affordance of its own in Chrome, so a
	// table wider than its panel cannot be scrolled without a pointer. Focusable only
	// while it overflows: a table that fits would otherwise be a tab stop that does
	// nothing. So would one overflowing a container the caller made `overflow-visible`,
	// hence the computed style. One pixel of tolerance, because both figures are rounded.
	let overflowing = $state(false);

	$effect(() => {
		const region = viewport;
		if (!region) return;

		// A change of class can turn scrolling on or off without resizing anything.
		void className;

		const scrolls = (overflow: string) => overflow === 'auto' || overflow === 'scroll';
		const measure = () => {
			const { overflowX, overflowY } = getComputedStyle(region);
			overflowing =
				(scrolls(overflowX) && region.scrollWidth - region.clientWidth > 1) ||
				(scrolls(overflowY) && region.scrollHeight - region.clientHeight > 1);
		};

		// The table as well as the container: a drag changes the table's width without
		// changing the container's.
		const observer = new ResizeObserver(measure);
		observer.observe(region);
		if (region.firstElementChild) observer.observe(region.firstElementChild);
		measure();

		return () => observer.disconnect();
	});

	function ordering(column: TableColumn): 'ascending' | 'descending' | 'none' | undefined {
		if (!column.sortable) return undefined;
		if (sort !== column.key) return 'none';
		return descending ? 'descending' : 'ascending';
	}
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div
	bind:this={viewport}
	class={cn('overflow-auto', bleed && '-mx-3', className)}
	role={overflowing ? 'region' : undefined}
	tabindex={overflowing ? 0 : undefined}
	aria-label={overflowing ? (label ?? tableLabel) : undefined}
	aria-busy={busy || undefined}
>
	<!-- A fixed layout and a definite width are what make a stated width the width. The
	     column that stated none takes the difference, so the table is the container wide
	     until the others are dragged past it and it scrolls. A table left to size itself
	     spreads the surplus over every column, and a drag then lands somewhere other than
	     the pointer. -->
	<!-- The body alone dims, because the header is not stale: it carries the sort the host
	     has already moved to, over rows still ordered by the one before it. -->
	<table
		aria-label={tableLabel}
		class={cn(
			'w-full border-collapse text-sm [&_tbody]:transition-opacity',
			// The header draws its own rule, which the first row's border would double.
			'[&_thead+tbody>tr:first-child>*]:border-t-0',
			columns?.length && 'table-fixed',
			// Rows of two lines: the column widths, set inline, give way, and the row is a grid.
			phone === 'rows' && [
				'max-md:block max-md:w-full! max-md:min-w-0! max-md:[&>colgroup]:hidden max-md:[&>tbody]:block max-md:[&>tfoot]:block max-md:[&>thead]:hidden',
				'max-md:[&>*>tr]:grid max-md:[&>*>tr]:min-h-14.5 max-md:[&>*>tr]:grid-cols-[minmax(0,1fr)_auto_auto] max-md:[&>*>tr]:content-center max-md:[&>*>tr]:items-baseline max-md:[&>*>tr]:border-t max-md:[&>*>tr]:border-line max-md:[&>*>tr]:px-3 max-md:[&>*>tr]:py-2',
				'max-md:[&>*>tr]:[grid-template-areas:"title_value_action"_"detail_note_action"]'
			],
			busy && '[&_tbody]:opacity-40'
		)}
		style={tableStyle}
		{@attach nameRows}
	>
		{#if columns?.length}
			<colgroup>
				{#each columns as column (column.key)}
					{@const px = width(column)}
					<col style={px == null ? undefined : `width:${px}px`} />
				{/each}
			</colgroup>

			<thead>
				<tr>
					{#each columns as column (column.key)}
						<!-- Named outright: a name taken from the content includes the handle's value. -->
						<Th
							align={column.align}
							title={column.title}
							aria-label={column.label || column.title}
							aria-sort={ordering(column)}
							style={column.key === elastic ? `min-width:${floor(column)}px` : undefined}
						>
							{#if column.sortable}
								<!-- Inside the cell's own padding rather than replacing it, so a header
								     sits over its column instead of eight pixels to the side of it.
								     The focus ring is drawn inward because the button spans the cell and
								     the first and last columns have no outer padding for a ring to sit
								     in, so an outset one is clipped by the scroll container. -->
								<button
									type="button"
									class="w-full overflow-clip text-ellipsis hover:text-ink focus-visible:-outline-offset-2 {column.align ===
									'right'
										? 'text-right'
										: 'text-left'}"
									onclick={() => onsort?.(column.key)}
								>
									{column.label}
									<!-- Always drawn, faint until this column is the sort, so which headers order
									     the table is visible at rest rather than only under a pointer. One width, so
									     the label does not shift as the sort moves. -->
									<span
										aria-hidden="true"
										class="inline-block w-3.5 align-[-0.125em] {sort === column.key
											? 'text-ink'
											: 'text-ink-faint'}"
									>
										{#if sort !== column.key}
											<ArrowsDownUpIcon size="100%" weight="light" />
										{:else if descending}
											<ArrowDownIcon size="100%" weight="light" />
										{:else}
											<ArrowUpIcon size="100%" weight="light" />
										{/if}
									</span>
								</button>
							{:else}
								{column.label}
							{/if}

							<!-- A button carrying `role="separator"`, which is what ARIA asks a width
							     handle to be. The element is a button so that focus, the focus ring and
							     the tab order come from the platform rather than from a `tabindex` on a
							     `<div>`. The maximum is stated because it defaults to 100, and the
							     browser caps the reported width to it. -->
							{#if resizable && column.key !== elastic}
								<!-- svelte-ignore a11y_no_interactive_element_to_noninteractive_role -->
								<button
									type="button"
									role="separator"
									aria-orientation="vertical"
									aria-label="Resize {column.label}"
									aria-valuenow={width(column) ?? undefined}
									aria-valuemin={floor(column)}
									aria-valuemax={Number.MAX_SAFE_INTEGER}
									class={[
										'absolute inset-y-0 right-0 w-2 cursor-col-resize touch-none before:absolute before:inset-y-1 before:right-[3px] before:w-px hover:before:bg-line-strong focus-visible:-outline-offset-2',
										dragging === column.key && 'before:bg-line-strong'
									]}
									onpointerdown={(event) => startDrag(event, column)}
									onpointermove={(event) => moveDrag(event, column)}
									onpointerup={endDrag}
									onpointercancel={endDrag}
									onlostpointercapture={endDrag}
									onkeydown={(event) => nudge(event, column)}
									ondblclick={() => reset(column)}
								></button>
							{/if}
						</Th>
					{/each}
				</tr>
			</thead>
		{/if}

		{@render children()}
	</table>
</div>
