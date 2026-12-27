<script lang="ts">
	import { TimeChart } from 'ky-components/charts';

	const at = (i: number) => Date.UTC(2026, 0, 1) + i * 86_400_000;
	const large = Array.from({ length: 20 }, (_, i) => ({ at: at(i), value: 1e12 + i * i * 40 }));
	const small = Array.from({ length: 20 }, (_, i) => ({
		at: at(i),
		value: (2 + Math.sin(i / 3)) * 1e-6
	}));
</script>

<div class="grid gap-6 lg:grid-cols-2">
	<TimeChart
		points={large}
		label="Requests served in total"
		format={(value) => value.toLocaleString('en')}
		height={200}
	/>
	<TimeChart
		points={small}
		label="Sensor current"
		format={(value) => `${(value * 1e6).toFixed(2)} µA`}
		height={200}
	/>
</div>
