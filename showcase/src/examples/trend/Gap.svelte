<script lang="ts">
	import { Trend, type TrendPoint } from 'ky-components/charts';

	const points: TrendPoint[] = Array.from({ length: 14 }, (_, i) => ({
		day: `2026-05-${String(i + 1).padStart(2, '0')}`,
		value: i === 8 || i === 9 ? null : 18 + ((i * 7) % 11)
	}));
	const formatDay = (day: string) =>
		new Date(day).toLocaleDateString('en', { month: 'short', day: 'numeric', timeZone: 'UTC' });
</script>

<Trend
	{points}
	label="Cuttings potted"
	format={(value) => `${value} cuttings`}
	formatAxis={(value) => `${value}`}
	{formatDay}
	noData="closed"
/>
