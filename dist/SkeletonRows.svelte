<script lang="ts">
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

	// Bars of one width read as a grid rather than as text. The widths vary by
	// position instead of at random, so a re-render does not reshuffle them.
	function width(row: number, column: number): string {
		return `${[86, 62, 74, 55, 68, 79][(row * 3 + column * 5) % 6]}%`;
	}
</script>

{#each placeholders as row (row)}
	<tr>
		{#each columns as column, at (column.key)}
			<Td align={column.align}>
				<Skeleton
					class={column.align === 'right' ? 'ml-auto' : ''}
					style="width: {width(row, at)}"
				/>
			</Td>
		{/each}
	</tr>
{/each}
