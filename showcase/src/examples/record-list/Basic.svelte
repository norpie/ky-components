<script lang="ts">
	import { RecordList, StatusBadge, type RecordItem } from 'ky-components';

	const records: RecordItem[] = [
		{
			id: '1',
			title: 'Steel bolts',
			value: '41.50',
			entries: [
				{ label: 'Amount', value: '312', numeric: true },
				{ label: 'Side', value: 'Buy', class: 'text-green' }
			]
		},
		{
			id: '2',
			title: 'Copper wire',
			value: '12.25',
			href: '#copper-wire',
			entries: [
				{ label: 'Amount', value: '88', numeric: true },
				{ label: 'Side', value: 'Sell', class: 'text-red' }
			]
		}
	];
</script>

<RecordList {records}>
	{#snippet footer(record)}
		<StatusBadge tone={record.id === '1' ? 'good' : 'neutral'}>
			{record.id === '1' ? 'Filled' : 'Open'}
		</StatusBadge>
	{/snippet}
</RecordList>
