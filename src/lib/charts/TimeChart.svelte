<script lang="ts">
	import { seriesColour, timeLabel } from './axes.js';
	import Plot from './Plot.svelte';
	import { timeAxis, timePoints } from './plot.js';
	import type { TimePoint } from './types.js';

	interface Props {
		points: TimePoint[];
		/** The chart's accessible name. */
		label: string;
		/** A value as the axis and the tooltip write it. */
		format: (value: number) => string;
		/** A value on the axis, where that is shorter than `format`. */
		formatAxis?: (value: number) => string;
		/** Two points further apart than this many milliseconds aren't joined. */
		maxGap?: number;
		/** What the shaded band means, shown in the tooltip beside its ends. */
		rangeLabel?: string;
		/** A dashed horizontal line, such as a target, named under the chart. */
		reference?: { value: number; label: string };
		/** Names the main line, needed once there is a second. */
		seriesLabel?: string;
		/** A second line on the same axes. */
		compare?: { points: TimePoint[]; label: string; colour?: string };
		/** Of the plot and its axes, in px. The legend comes under it. */
		height?: number;
		/** Any CSS colour for the main line. */
		colour?: string;
		/** Takes 0 into the value axis. */
		zero?: boolean;
		/** A time as the tooltip and a screen reader get it. */
		formatTime?: (time: number) => string;
		/** A time on the axis. `spacing` is the gap between ticks in milliseconds. */
		formatTick?: (time: number, spacing: number) => string;
		/** Shows the legend, which there is with a second line or a reference. */
		legend?: boolean;
		/** Shown when there is no value to draw. */
		empty?: string;
		/** Stands for a time at which a line has no value. */
		noData?: string;
		/** Describes the data to a screen reader, instead of the lowest, highest and latest values. */
		summary?: string;
		class?: string;
	}

	let {
		points,
		label,
		format,
		formatAxis,
		maxGap,
		rangeLabel,
		reference,
		seriesLabel,
		compare,
		height = 240,
		colour,
		zero,
		formatTime = (time) => new Date(time).toLocaleString(),
		formatTick = timeLabel,
		legend,
		empty,
		noData,
		summary,
		class: className
	}: Props = $props();

	let series = $derived([
		{
			id: 'main',
			label: seriesLabel ?? (compare ? label : ''),
			colour: colour ?? seriesColour(0),
			points: timePoints(points)
		},
		...(compare
			? [
					{
						id: 'compare',
						label: compare.label,
						colour: compare.colour ?? seriesColour(1),
						points: timePoints(compare.points)
					}
				]
			: [])
	]);
</script>

<Plot
	{series}
	{label}
	{format}
	{formatAxis}
	{maxGap}
	{rangeLabel}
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
