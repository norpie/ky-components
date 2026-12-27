<script lang="ts">
	import { LineChart } from 'ky-components/charts';

	const series = Array.from({ length: 10 }, (_, line) => ({
		id: `server-${line + 1}`,
		label: `Server ${line + 1}`,
		points: Array.from({ length: 30 }, (_, i) => ({
			at: Date.UTC(2026, 10, 2) + i * 3_600_000,
			value: 20 + line * 12 + 5 * Math.sin(i / 4 + line)
		}))
	}));
</script>

<LineChart {series} label="Jobs per hour" format={(value) => `${Math.round(value)}`} zero />
