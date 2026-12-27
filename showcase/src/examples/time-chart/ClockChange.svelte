<script lang="ts">
	import { TimeChart } from 'ky-components/charts';

	const hours = (from: number, count: number) =>
		Array.from({ length: count }, (_, i) => ({
			at: from + i * 3_600_000,
			value: 300 + 120 * Math.sin(i / 4)
		}));
	const format = (value: number) => `${Math.round(value)} W`;
</script>

<TimeChart points={hours(Date.UTC(2026, 2, 27, 23), 72)} label="Power, three days" {format} />
<TimeChart
	points={hours(Date.UTC(2026, 2, 28, 22), 10)}
	label="Power, the night the clocks change"
	{format}
	height={180}
	class="mt-6"
/>
