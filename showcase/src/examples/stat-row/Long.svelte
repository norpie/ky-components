<script lang="ts">
	import { StatRow, type Stat } from 'ky-components';

	const stats: Stat[] = [
		{ label: 'Largest buyer', value: 'Quarrymanstrades', note: 'By units' },
		{ label: 'Units bought', value: '88,412', note: 'In 30 days' },
		{ label: 'Orders', value: '1,209' },
		{ label: 'Average price', value: '4.20', note: 'Per unit' },
		{ label: 'Change', value: '+12.4%', tone: 'text-green' }
	];
</script>

<StatRow {stats} />
