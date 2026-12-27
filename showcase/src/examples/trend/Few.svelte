<script lang="ts">
	import { Trend, type TrendPoint } from 'ky-components/charts';

	const one: TrendPoint[] = [{ day: 'Sep 1', value: 8 }];
	const zero: TrendPoint[] = Array.from({ length: 7 }, (_, i) => ({
		day: `Sep ${i + 1}`,
		value: 0
	}));
	const format = (value: number) => `${value} mm`;
</script>

<div class="grid w-full grid-cols-[repeat(auto-fit,minmax(min(100%,13rem),1fr))] gap-4">
	<Trend points={[]} label="No days" {format} height={120} />
	<Trend points={one} label="One day" {format} height={120} />
	<Trend points={zero} label="A dry week" {format} height={120} />
</div>
