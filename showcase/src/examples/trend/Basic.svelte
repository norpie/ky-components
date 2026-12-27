<script lang="ts">
	import { Trend, type TrendPoint } from 'ky-components/charts';

	const points: TrendPoint[] = Array.from({ length: 30 }, (_, i) => ({
		day: `Sep ${i + 1}`,
		value: Math.round(2400 + 90 * i + 600 * Math.sin(i / 2.5))
	}));
</script>

<Trend
	{points}
	label="Water collected in the greenhouse tank"
	format={(value) => `${value.toLocaleString('en')} L`}
	formatAxis={(value) => (value === 0 ? '0' : `${(value / 1000).toFixed(1)}k`)}
/>
