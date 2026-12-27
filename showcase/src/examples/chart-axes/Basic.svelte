<script lang="ts">
	import { seriesColour, timeLabel, timeTicks, valueTicks } from 'ky-components/charts';

	const values = (data: number[]) => valueTicks(data).ticks.join(', ');

	function times(from: string, to: string) {
		const ticks = timeTicks(Date.parse(from), Date.parse(to), 6);
		const spacing = ticks.length > 1 ? ticks[1] - ticks[0] : 0;
		return ticks.map((tick) => timeLabel(tick, spacing)).join(', ');
	}

	const rows = [
		{ range: 'Values 3 to 47', ticks: values([3, 47]) },
		{ range: 'Values -0.2 to 0.3', ticks: values([-0.2, 0.3]) },
		{ range: 'Every value 12', ticks: values([12, 12]) },
		{ range: 'Ninety seconds', ticks: times('2026-03-03T09:00:00Z', '2026-03-03T09:01:30Z') },
		{ range: 'One day', ticks: times('2026-03-03T00:00:00Z', '2026-03-04T00:00:00Z') },
		{ range: 'Six weeks', ticks: times('2026-03-03T00:00:00Z', '2026-04-14T00:00:00Z') },
		{ range: 'Forty years', ticks: times('1990-01-01T00:00:00Z', '2030-01-01T00:00:00Z') }
	];
</script>

<dl class="grid gap-x-4 gap-y-2 text-sm sm:grid-cols-[auto_minmax(0,1fr)]">
	{#each rows as row (row.range)}
		<dt class="text-ink-muted">{row.range}</dt>
		<dd class="font-mono wrap-anywhere text-ink tabular-nums">{row.ticks}</dd>
	{/each}
</dl>
<ul class="mt-5 flex flex-wrap gap-x-4 gap-y-1">
	{#each { length: 9 }, index (index)}
		<li class="flex items-center gap-1.5 text-xs text-ink-muted">
			<span
				aria-hidden="true"
				class="size-3 rounded-full forced-color-adjust-none"
				style:background={seriesColour(index)}
			></span>
			{index + 1}
		</li>
	{/each}
</ul>
