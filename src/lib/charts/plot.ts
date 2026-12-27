import { timeTicks } from './axes.js';
import type { TimePoint } from './types.js';

export interface PlotPoint {
	x: number;
	value: number | null;
	low?: number | null;
	high?: number | null;
}

export interface PlotSeries {
	id: string;
	/** Empty for a lone line that needs no name. */
	label: string;
	colour: string;
	points: PlotPoint[];
}

export interface XLabel {
	x: number;
	text: string;
}

export const isValue = (value: number | null | undefined): value is number =>
	Number.isFinite(value);

export function timePoints(points: TimePoint[]): PlotPoint[] {
	return points.map(({ at, value, low, high }) => ({
		x: typeof at === 'number' ? at : new Date(at).getTime(),
		value,
		low,
		high
	}));
}

/** Without the points that have no place on the axis, in order. */
export function sortPoints(points: PlotPoint[]): PlotPoint[] {
	const valid = points.filter((point) => Number.isFinite(point.x));
	const sorted = valid.every((point, i) => i === 0 || valid[i - 1].x <= point.x);
	return sorted ? valid : valid.sort((a, b) => a.x - b.x);
}

/** The stretches that are drawn as one line each. */
export function toRuns(points: PlotPoint[], maxGap = Infinity): PlotPoint[][] {
	const runs: PlotPoint[][] = [];
	let run: PlotPoint[] | undefined;
	for (const point of sortPoints(points)) {
		if (!isValue(point.value)) {
			run = undefined;
		} else if (run && point.x - run[run.length - 1].x <= maxGap) {
			run.push(point);
		} else {
			run = [point];
			runs.push(run);
		}
	}
	return runs;
}

type Read = (point: PlotPoint) => number;

/**
 * Cuts a run down to what `buckets` columns can show: where more than four points share one, its
 * first, lowest, highest and last.
 */
export function thin(
	run: PlotPoint[],
	buckets: number,
	bottom: Read = (point) => point.value!,
	top: Read = bottom
): PlotPoint[] {
	if (run.length <= 4) return run;
	const start = run[0].x;
	const span = run[run.length - 1].x - start || 1;
	const bucket = (i: number) =>
		Math.min(buckets - 1, Math.floor(((run[i].x - start) / span) * buckets));
	const result: PlotPoint[] = [];
	for (let from = 0, to = 1; from < run.length; from = to++) {
		const current = bucket(from);
		let low = from;
		let high = from;
		for (; to < run.length && bucket(to) === current; to++) {
			if (bottom(run[to]) < bottom(run[low])) low = to;
			if (top(run[to]) > top(run[high])) high = to;
		}
		if (to - from <= 4) {
			for (let i = from; i < to; i++) result.push(run[i]);
		} else {
			const kept = [...new Set([from, low, high, to - 1])].sort((a, b) => a - b);
			for (const i of kept) result.push(run[i]);
		}
	}
	return result;
}

type Scale = (value: number) => number;

const place = (x: number, y: number) => `${Math.round(x * 100) / 100},${Math.round(y * 100) / 100}`;

/** One stroke through a run. A run of one point has no length, and shows with a round cap. */
export function linePath(run: PlotPoint[], x: Scale, y: Scale): string {
	const places = run.map((point) => place(x(point.x), y(point.value!)));
	return places.length === 1 ? `M${places[0]}h0` : `M${places.join('L')}`;
}

/** The area between `low` and `high`, over each stretch that has both. */
export function bandPath(run: PlotPoint[], x: Scale, y: Scale, buckets: number): string {
	let path = '';
	let part: PlotPoint[] = [];
	const close = () => {
		if (part.length > 1) {
			const kept = thin(
				part,
				buckets,
				(point) => point.low!,
				(point) => point.high!
			);
			const top = kept.map((point) => place(x(point.x), y(point.high!)));
			const bottom = kept.map((point) => place(x(point.x), y(point.low!))).reverse();
			path += `M${top.join('L')}L${bottom.join('L')}Z`;
		}
		part = [];
	};
	for (const point of run) {
		if (isValue(point.low) && isValue(point.high)) part.push(point);
		else close();
	}
	close();
	return path;
}

/** The index of the entry of `sorted` closest to `value`, or -1 when there is none. */
export function nearest(sorted: number[], value: number): number {
	let low = 0;
	let high = sorted.length - 1;
	while (high - low > 1) {
		const middle = (low + high) >> 1;
		if (sorted[middle] < value) low = middle;
		else high = middle;
	}
	if (high < 0) return -1;
	return value - sorted[low] <= sorted[high] - value ? low : high;
}

/**
 * What a line has at `x`: its point there, or else the nearer end of the stroke that passes over
 * it, or a point no further off than half the line's usual `spacing`. `undefined` without a value.
 */
export function pointAt(
	points: PlotPoint[],
	times: number[],
	x: number,
	spacing: number,
	maxGap = Infinity
): PlotPoint | undefined {
	const i = nearest(times, x);
	const point = points[i];
	if (!point || !isValue(point.value)) return undefined;
	if (point.x === x) return point;
	const other = points[point.x < x ? i + 1 : i - 1];
	const joined = other && isValue(other.value) && Math.abs(other.x - point.x) <= maxGap;
	return joined || Math.abs(point.x - x) <= spacing / 2 ? point : undefined;
}

/** Every time of every list, once, in order. */
export function union(times: number[][]): number[] {
	const all = new Set<number>();
	for (const list of times) for (const time of list) all.add(time);
	return [...all].sort((a, b) => a - b);
}

/** The usual distance between neighbours, or 0 when there are none. */
export function medianSpacing(sorted: number[]): number {
	const gaps = sorted.slice(1).map((time, i) => time - sorted[i]);
	gaps.sort((a, b) => a - b);
	return gaps[gaps.length >> 1] ?? 0;
}

/** An estimate of a label's width in px at `text-2xs`, for use before and without measuring. */
export function labelWidth(text: string): number {
	let width = 0;
	for (const char of text) width += char.codePointAt(0)! > 0x2e7f ? 12 : 7.5;
	return width;
}

/** The root font size that `labelWidth` is for makes a label's text this high. */
const LABEL_SIZE = 12;

/** Where the middle of a label goes, in CSS, so that it stays between the ends of its row. */
export function labelLeft(text: string, fraction: number): string {
	const half = `${labelWidth(text) / 2 / LABEL_SIZE}em`;
	return `clamp(${half}, ${fraction * 100}%, 100% - ${half})`;
}

/** A row's width as `fitLabels` counts it, from the row's height of 1.5em: text may be larger. */
export function rowWidth(width: number, height: number): number {
	return height ? (width * 1.5 * LABEL_SIZE) / height : width;
}

/** The labels that don't touch the one before them, along an axis `width` px long. */
export function fitLabels(
	labels: XLabel[],
	fraction: (x: number) => number,
	width: number
): XLabel[] {
	let end = -Infinity;
	return labels.filter((label) => {
		const half = labelWidth(label.text) / 2;
		const centre = Math.max(half, Math.min(width - half, fraction(label.x) * width));
		if (centre - half < end + 12) return false;
		end = centre + half;
		return true;
	});
}

/**
 * What can be pressed for each part of a stack, from its base outwards, as fractions like `part`.
 * A low linked part gets 12 px, partly from its neighbour, and the outermost reaches 24 px into the
 * empty space. None overlap or pass `side`, the room there is. `px` is the plot's height.
 */
export function pressTargets(
	parts: { part: number; linked: boolean }[],
	side: number,
	px: number
): { from: number; to: number }[] {
	const least = px ? Math.min(12 / px, side / parts.length) : 0;
	const need = (i: number) => (parts[i].linked ? least : 0);
	const ends: number[] = [];
	let drawn = 0;
	let end = 0;
	for (let i = 0; i < parts.length; i++) {
		drawn += parts[i].part;
		const outer = px && parts[i].linked && i === parts.length - 1 ? 24 / px : 0;
		end = Math.max(drawn, end + Math.max(need(i), outer));
		ends.push(end);
	}
	let limit = side;
	for (let i = parts.length - 1; i >= 0; i--) {
		ends[i] = Math.min(ends[i], limit);
		limit = ends[i] - need(i);
	}
	return ends.map((to, i) => ({ from: i ? ends[i - 1] : 0, to }));
}

/** Labels for a time axis: as many round times as fit, and two wherever two do. */
export function timeAxis(
	format: (time: number, spacing: number, utc: boolean) => string,
	utc = false
) {
	return (first: number, last: number, width: number): XLabel[] => {
		const fraction = (x: number) => (x - first) / (last - first);
		let thinned: XLabel[] | undefined;
		for (let most = Math.max(2, Math.min(7, Math.floor(width / 40))); most > 0; most--) {
			const ticks = timeTicks(first, last, most, utc);
			const spacing = ticks.length > 1 ? ticks[1] - ticks[0] : 0;
			const labels = ticks.map((x) => ({ x, text: format(x, spacing, utc) }));
			const fitted = fitLabels(labels, fraction, width);
			if (fitted.length < 2) continue;
			if (fitted.length === labels.length) return labels;
			thinned ??= fitted;
		}
		if (thinned) return thinned;
		const [only = first] = timeTicks(first, last, 1, utc);
		return [{ x: only, text: format(only, 0, utc) }];
	};
}
