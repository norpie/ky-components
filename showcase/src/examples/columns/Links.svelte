<script lang="ts">
	import { Columns, type Column } from 'ky-components/charts';

	const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
	const returned = [41, 1, 53, 30, 62, 38, 2];
	const renewed = [22, 0, 1, 35, 18, 1, 0];
	const columns: Column[] = days.map((day, i) => ({
		key: day,
		label: day,
		segments: [
			{ id: 'renewals', label: 'Renewals', value: renewed[i], href: `#renewals-${i}` },
			{ id: 'returns', label: 'Returns', value: returned[i], href: `#returns-${i}` }
		]
	}));
</script>

<Columns {columns} label="Books returned and renewed this week" format={(value) => `${value}`} />
