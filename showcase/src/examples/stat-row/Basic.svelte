<script lang="ts">
	import { StatRow, type Stat } from 'ky-components';

	const stats: Stat[] = [
		{
			label: 'Volume',
			value: '1.24M',
			exact: '1,241,880',
			note: 'Units traded in 30 days',
			detail: 'Counts both sides of each trade once. Cancelled orders are left out.'
		},
		{ label: 'Last price', value: '4.20', note: 'Per unit', tone: 'text-green' },
		{ label: 'Change', value: '−3.1%', note: 'Against the previous 30 days', tone: 'text-red' },
		{
			label: 'Open orders',
			value: '17',
			note: 'Across both sides',
			warn: 'Two orders are past their expiry'
		}
	];
</script>

<StatRow {stats} />
