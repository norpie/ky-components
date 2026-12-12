<script lang="ts">
	import { EmptyState, RowItem, RowList } from 'ky-components';

	const rows: { id: string; title: string }[] = [];
</script>

{#if rows.length > 0}
	<RowList>
		{#each rows as row (row.id)}
			<RowItem title={row.title} />
		{/each}
	</RowList>
{:else}
	<EmptyState>Nothing is waiting.</EmptyState>
{/if}
