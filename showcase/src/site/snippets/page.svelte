<script lang="ts">
	import { load, LoadState, Page, PageHeader, RowItem, RowList } from 'ky-components';

	interface Shipment {
		id: string;
		supplier: string;
	}

	const shipments = load(async (signal): Promise<Shipment[]> => {
		const response = await fetch('/api/shipments', { signal });
		if (!response.ok) throw response;
		return response.json();
	});
</script>

<Page>
	<PageHeader title="Shipments" summary="What is on its way to the depot." />
	<LoadState
		loaded={shipments}
		isEmpty={(rows) => rows.length === 0}
		emptyTitle="No shipments yet"
		emptyText="They appear here once a supplier sends one."
	>
		{#snippet children(rows)}
			<RowList>
				{#each rows as shipment (shipment.id)}
					<RowItem href="/shipments/{shipment.id}" title={shipment.supplier} />
				{/each}
			</RowList>
		{/snippet}
	</LoadState>
</Page>
