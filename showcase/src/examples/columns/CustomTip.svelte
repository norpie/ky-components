<script lang="ts">
	import { Columns, type Column } from 'ky-components/charts';

	const columns: Column[] = Array.from({ length: 31 }, (_, i) => ({
		key: `${i + 1}`,
		label: `${i + 1}`,
		segments: [{ id: 'rain', value: (i * 13) % 17, colour: 'var(--color-series-2)' }]
	}));
</script>

<Columns {columns} label="Rainfall in July" labelEvery={5} class="h-32">
	{#snippet tip(column)}
		<p class="text-2xs text-ink-muted">July {column.label}</p>
		<p class="font-mono text-sm tabular-nums">{column.segments[0].value} mm</p>
	{/snippet}
</Columns>
