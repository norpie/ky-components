<script lang="ts">
	import { seriesColour, timeLabel } from './axes.js';
	import Plot from './Plot.svelte';
	import { timeAxis, timePoints } from './plot.js';
	import type { LineSeries } from './types.js';

	interface Props {
		/** Coloured in this order unless a series says its `colour`. */
		series: LineSeries[];
		/** The chart's accessible name. */
		label: string;
		/** A value as the axis and the tooltip write it. */
		format: (value: number) => string;
		/** A value on the axis, where that is shorter than `format`. */
		formatAxis?: (value: number) => string;
		/** Two points further apart than this many milliseconds aren't joined. */
		maxGap?: number;
		/** A dashed horizontal line, such as a limit, named under the chart. */
		reference?: { value: number; label: string };
		/** Takes 0 into the value axis. */
		zero?: boolean;
		/** A time as the tooltip and a screen reader get it. */
		formatTime?: (time: number) => string;
		/** A time on the axis. `spacing` is the gap between ticks in milliseconds. */
		formatTick?: (time: number, spacing: number) => string;
		/** Shows the legend, which there is with two series or a reference. */
		legend?: boolean;
		/** Shown when there is no value to draw. */
		empty?: string;
		/** Stands for a time at which a series has no value. */
		noData?: string;
		/** Describes the data to a screen reader, instead of each series' lowest, highest and latest. */
		summary?: string;
		/** Of the plot and its axes, in px. The legend comes under it. */
		height?: number;
		class?: string;
	}

	let {
		series,
		label,
		format,
		formatAxis,
		maxGap,
		reference,
		zero,
		formatTime = (time) => new Date(time).toLocaleString(),
		formatTick = timeLabel,
		legend,
		empty,
		noData,
		summary,
		height = 280,
		class: className
	}: Props = $props();

	let lines = $derived(
		series.map((line, index) => ({
			id: line.id,
			label: line.label,
			colour: line.colour ?? seriesColour(index),
			points: timePoints(line.points)
		}))
	);
</script>

<Plot
	series={lines}
	{label}
	{format}
	{formatAxis}
	{maxGap}
	{reference}
	{height}
	{zero}
	{legend}
	{empty}
	{noData}
	{summary}
	formatX={formatTime}
	xLabels={timeAxis(formatTick)}
	class={className}
/>
