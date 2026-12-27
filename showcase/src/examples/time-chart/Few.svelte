<script lang="ts">
	import { TimeChart } from 'ky-components/charts';

	const format = (value: number) => `${value} mm`;
	const one = [{ at: Date.UTC(2026, 5, 4, 12), value: 7 }];
	const equal = Array.from({ length: 7 }, (_, i) => ({
		at: Date.UTC(2026, 5, 1 + i),
		value: 0
	}));
</script>

<div class="grid gap-6 md:grid-cols-3">
	<TimeChart points={[]} label="Rain, no readings" empty="No readings yet" {format} height={160} />
	<TimeChart points={one} label="Rain, one reading" {format} height={160} />
	<TimeChart points={equal} label="Rain, a dry week" {format} height={160} />
</div>
