<script lang="ts">
	import { Button, RowItem, RowList, StatusBadge, TextAction } from 'ky-components';
</script>

<RowList>
	<RowItem
		title="Import 2026-12-11 (orders.csv)"
		href="#run-41"
		meta={['Failed 3 minutes ago', '12 rows']}
	>
		{#snippet badge()}<StatusBadge tone="bad">Failed</StatusBadge>{/snippet}
		{#snippet action()}<Button>Retry</Button>{/snippet}
	</RowItem>
	<RowItem title="inventory-december.xlsx" href="#file-7" meta={['Uploaded 1 hour ago', '4.2 MB']}>
		{#snippet badge()}<StatusBadge tone="warning">Waiting</StatusBadge>{/snippet}
		{#snippet action()}<TextAction>Discard</TextAction>{/snippet}
	</RowItem>
	<RowItem title="Nightly sync" meta={['Finished yesterday', '1,204 rows']}>
		{#snippet badge()}<StatusBadge tone="good">Done</StatusBadge>{/snippet}
	</RowItem>
</RowList>
