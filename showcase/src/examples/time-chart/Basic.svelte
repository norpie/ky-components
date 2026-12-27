<script lang="ts">
	import { TimeChart, type TimePoint } from 'ky-components/charts';

	const start = Date.UTC(2026, 2, 1);
	const points: TimePoint[] = Array.from({ length: 48 }, (_, i) => {
		const value = 9 + 6 * Math.sin((i - 8) / 3.8) + (i % 5) * 0.3;
		return { at: start + i * 3_600_000, value, low: value - 1.6, high: value + 1.9 };
	});
</script>

<TimeChart
	{points}
	label="Outdoor temperature"
	format={(value) => `${value.toFixed(1)} °C`}
	rangeLabel="Sensors"
	reference={{ value: 4, label: 'Frost watch' }}
/>
