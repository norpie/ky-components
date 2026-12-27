<script lang="ts">
	import { Columns, type Column } from 'ky-components/charts';

	const columns: Column[] = Array.from({ length: 365 }, (_, i) => {
		const label = new Date(Date.UTC(2026, 0, 1 + i)).toLocaleDateString('en', {
			month: 'short',
			day: 'numeric',
			timeZone: 'UTC'
		});
		return {
			key: `${i}`,
			label,
			segments: [{ id: 'light', label: 'Daylight', value: 12 - 4.3 * Math.cos((i + 10) / 58) }]
		};
	});
</script>

<Columns {columns} label="Daylight per day" format={(value) => `${value.toFixed(1)} h`} />
