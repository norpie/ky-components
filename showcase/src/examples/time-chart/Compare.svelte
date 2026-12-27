<script lang="ts">
	import { TimeChart } from 'ky-components/charts';

	const day = (i: number) => Date.UTC(2026, 4, 1 + i);
	const inside = Array.from({ length: 30 }, (_, i) => ({
		at: day(i),
		value: 62 + 9 * Math.sin(i / 4) + (i % 3)
	}));
	const outside = Array.from({ length: 30 }, (_, i) => ({
		at: day(i),
		value: 48 + 14 * Math.sin(i / 3 + 1) - (i % 4)
	}));
</script>

<TimeChart
	points={inside}
	seriesLabel="Greenhouse"
	compare={{ points: outside, label: 'Garden' }}
	label="Humidity"
	format={(value) => `${Math.round(value)}%`}
/>
