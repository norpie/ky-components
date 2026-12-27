<script lang="ts">
	import { Trend, type TrendPoint } from 'ky-components/charts';

	const points: TrendPoint[] = Array.from({ length: 21 }, (_, i) => ({
		day: `Jan ${i + 1}`,
		value: Math.round((5 * Math.sin(i / 2.8) - 1) * 10) / 10
	}));
</script>

<Trend
	{points}
	label="Night temperature"
	format={(value) => `${value.toFixed(1)} °C`}
	colour="var(--color-series-2)"
/>
