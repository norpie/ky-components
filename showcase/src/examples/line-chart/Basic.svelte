<script lang="ts">
	import { LineChart, type LineSeries } from 'ky-components/charts';

	const minute = 60_000;
	const start = Date.UTC(2026, 9, 6, 8);

	const series: LineSeries[] = ['North', 'East', 'South', 'West'].map((name, line) => ({
		id: name.toLowerCase(),
		label: `${name} bed`,
		points: Array.from({ length: 60 }, (_, i) => ({
			at: start + i * 5 * minute,
			value: 30 + line * 6 + 4 * Math.sin(i / 6 + line * 2) + ((i * (line + 3)) % 4) * 0.4
		})).filter((_, i) => line !== 2 || i < 22 || i > 34)
	}));
</script>

<LineChart
	{series}
	label="Soil moisture"
	format={(value) => `${Math.round(value)}%`}
	maxGap={8 * minute}
	reference={{ value: 25, label: 'Water below' }}
/>
