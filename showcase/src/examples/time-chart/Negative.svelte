<script lang="ts">
	import { TimeChart } from 'ky-components/charts';

	const points = Array.from({ length: 36 }, (_, i) => ({
		at: Date.UTC(2026, 0, 1 + i),
		value: -4 + 7 * Math.sin(i / 5) - (i % 4) * 0.5
	}));
</script>

<TimeChart {points} label="Night temperature" format={(value) => `${value.toFixed(1)} °C`} />
