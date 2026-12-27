<script lang="ts">
	import { cn } from './cn.js';
	import Skeleton from './Skeleton.svelte';
	import Td from './Td.svelte';
	import type { TableColumn } from './types.js';

	interface Props {
		/** The same model the table was given, so the bars land in its columns. */
		columns: TableColumn[];
		/** How many rows to stand in for. */
		rows?: number;
	}

	let { columns, rows = 6 }: Props = $props();

	// A host may subtract its way to the count, as in `total - loaded`.
	let count = $derived(rows > 0 && rows < Infinity ? Math.floor(rows) : 0);
	let placeholders = $derived([...Array(count).keys()]);

	// In a table of phone rows: the first column as the title, the second under it, the last as
	// the value.
	function place(at: number) {
		if (at === 0) return 'title';
		if (at === columns.length - 1) return 'value';
		return at === 1 ? 'detail' : undefined;
	}

	// Bars of one width read as a grid rather than as text. The widths vary by
	// position instead of at random, so a re-render does not reshuffle them.
	function width(row: number, column: number): string {
		return `${[86, 62, 74, 55, 68, 79][(row * 3 + column * 5) % 6]}%`;
	}
</script>

{#each placeholders as row (row)}
	<tr>
		{#each columns as column, at (column.key)}
			<Td align={column.align} phone={place(at)}>
				<!-- The value's track is as wide as its content, of which a percentage is nothing. -->
				<Skeleton
					class={cn(
						column.align === 'right' && 'ml-auto',
						place(at) === 'value' && 'max-md:ml-auto max-md:w-14!'
					)}
					style="width: {width(row, at)}"
				/>
			</Td>
		{/each}
	</tr>
{/each}
