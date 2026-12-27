<script lang="ts">
	import { TimeChart } from 'ky-components/charts';

	const points = Array.from({ length: 20_000 }, (_, i) => ({
		at: Date.UTC(2026, 2, 1) + i * 60_000,
		value: 120 + 40 * Math.sin(i / 900) + 12 * Math.sin(i / 7) + (i % 4999 === 2500 ? 160 : 0)
	}));
</script>

<TimeChart {points} label="Response time" format={(value) => `${Math.round(value)} ms`} zero />
