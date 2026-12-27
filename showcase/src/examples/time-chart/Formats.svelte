<script lang="ts">
	import { TimeChart } from 'ky-components/charts';

	const points = Array.from({ length: 14 }, (_, i) => ({
		at: Date.UTC(2026, 8, 1 + i),
		value: 1_200_000 + 90_000 * Math.sin(i / 2) + i * 15_000
	}));

	const day = new Intl.DateTimeFormat('en-GB', {
		day: 'numeric',
		month: 'short',
		timeZone: 'UTC'
	});
</script>

<div class="max-w-70">
	<TimeChart
		{points}
		label="Bytes stored"
		format={(value) => `${(value / 1000).toLocaleString('en')} kB`}
		formatTime={(time) => day.format(time)}
		formatTick={(time) => day.format(time)}
		reference={{ value: 1_300_000, label: 'Cleanup starts' }}
		summary="Storage over the first two weeks of September, growing."
		height={200}
	/>
</div>
