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
export declare const isValue: (value: number | null | undefined) => value is number;
export declare function timePoints(points: TimePoint[]): PlotPoint[];
/** Without the points that have no place on the axis, in order. */
export declare function sortPoints(points: PlotPoint[]): PlotPoint[];
/** The stretches that are drawn as one line each. */
export declare function toRuns(points: PlotPoint[], maxGap?: number): PlotPoint[][];
type Read = (point: PlotPoint) => number;
/**
 * Cuts a run down to what `buckets` columns can show: where more than four points share one, its
 * first, lowest, highest and last.
 */
export declare function thin(run: PlotPoint[], buckets: number, bottom?: Read, top?: Read): PlotPoint[];
type Scale = (value: number) => number;
/** One stroke through a run. A run of one point has no length, and shows with a round cap. */
export declare function linePath(run: PlotPoint[], x: Scale, y: Scale): string;
/** The area between `low` and `high`, over each stretch that has both. */
export declare function bandPath(run: PlotPoint[], x: Scale, y: Scale, buckets: number): string;
/** The index of the entry of `sorted` closest to `value`, or -1 when there is none. */
export declare function nearest(sorted: number[], value: number): number;
/**
 * What a line has at `x`: its point there, or else the nearer end of the stroke that passes over
 * it, or a point no further off than half the line's usual `spacing`. `undefined` without a value.
 */
export declare function pointAt(points: PlotPoint[], times: number[], x: number, spacing: number, maxGap?: number): PlotPoint | undefined;
/** Every time of every list, once, in order. */
export declare function union(times: number[][]): number[];
/** The usual distance between neighbours, or 0 when there are none. */
export declare function medianSpacing(sorted: number[]): number;
/** An estimate of a label's width in px at `text-2xs`, for use before and without measuring. */
export declare function labelWidth(text: string): number;
/** Where the middle of a label goes, in CSS, so that it stays between the ends of its row. */
export declare function labelLeft(text: string, fraction: number): string;
/** A row's width as `fitLabels` counts it, from the row's height of 1.5em: text may be larger. */
export declare function rowWidth(width: number, height: number): number;
/** The labels that don't touch the one before them, along an axis `width` px long. */
export declare function fitLabels(labels: XLabel[], fraction: (x: number) => number, width: number): XLabel[];
/**
 * What can be pressed for each part of a stack, from its base outwards, as fractions like `part`.
 * A low linked part gets 12 px, partly from its neighbour, and the outermost reaches 24 px into the
 * empty space. None overlap or pass `side`, the room there is. `px` is the plot's height.
 */
export declare function pressTargets(parts: {
    part: number;
    linked: boolean;
}[], side: number, px: number): {
    from: number;
    to: number;
}[];
/** Labels for a time axis: as many round times as fit, and two wherever two do. */
export declare function timeAxis(format: (time: number, spacing: number, utc: boolean) => string, utc?: boolean): (first: number, last: number, width: number) => XLabel[];
export {};
