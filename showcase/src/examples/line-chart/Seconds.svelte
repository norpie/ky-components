<script lang="ts">
	import { LineChart } from 'ky-components/charts';

	const series = [
		{ id: 'in', label: 'Inbound', phase: 0 },
		{ id: 'out', label: 'Outbound', phase: 2 }
	].map(({ id, label, phase }) => ({
		id,
		label,
		points: Array.from({ length: 91 }, (_, i) => ({
			at: Date.UTC(2026, 11, 8, 14, 30) + i * 1000,
			value: 40 + 18 * Math.sin(i / 11 + phase) + (i % 7)
		}))
	}));
</script>

<LineChart {series} label="Traffic" format={(value) => `${Math.round(value)} Mb/s`} />
