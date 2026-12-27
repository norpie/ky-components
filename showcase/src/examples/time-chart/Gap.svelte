<script lang="ts">
	import { TimeChart } from 'ky-components/charts';

	// The station was offline for hours 9 to 14, with one reading in between.
	const points = Array.from({ length: 24 }, (_, i) => ({
		at: Date.UTC(2026, 6, 10, i),
		value: i >= 9 && i <= 14 && i !== 12 ? null : 18 + 5 * Math.sin((i - 6) / 4)
	}));
</script>

<TimeChart {points} label="Water temperature" format={(value) => `${value.toFixed(1)} °C`} />
