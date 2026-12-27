<script lang="ts">
	import { Columns, type Column } from 'ky-components/charts';

	const columns: Column[] = Array.from({ length: 30 }, (_, i) => ({
		key: `${i + 1}`,
		label: `Jun ${i + 1}`,
		segments: [
			{
				id: 'visits',
				label: 'Visitors',
				value: Math.round(180 + 90 * Math.sin(i / 2.2) + 3 * i)
			}
		]
	}));
</script>

<Columns
	{columns}
	label="Library visitors per day in June"
	format={(value) => value.toLocaleString('en')}
/>
