/** What a price chart shows, in bucket coordinates: bucket `b` covers `[b, b + 1)`. */
export interface View {
	/** The right edge. */
	end: number;
	/** How many buckets are visible. */
	count: number;
}

export interface Bounds {
	/** The first held bucket. */
	first: number;
	/** The newest bucket. */
	newest: number;
	/** How many buckets fit across the plot. */
	most: number;
}

export const MIN_VISIBLE = 10;
export const MIN_INITIAL = 20;
export const INITIAL = 100;
/** Buckets left free past the newest one. */
export const ROOM = 2;

function rightmost(bounds: Bounds): number {
	return bounds.newest + 1 + ROOM;
}

function clampCount(count: number, bounds: Bounds): number {
	return Math.min(Math.max(count, MIN_VISIBLE), Math.max(bounds.most, MIN_VISIBLE));
}

/** Keeps the view inside the history; a history shorter than the view sits at the newest. */
export function clamp(view: View, bounds: Bounds): View {
	const count = clampCount(view.count, bounds);
	const max = rightmost(bounds);
	if (max - bounds.first < count) return { end: max, count };
	return { end: Math.min(Math.max(view.end, bounds.first + count), max), count };
}

export function initial(bounds: Bounds): View {
	const span = rightmost(bounds) - bounds.first;
	const count = Math.min(bounds.most, Math.max(MIN_INITIAL, Math.min(INITIAL, span)));
	return clamp({ end: rightmost(bounds), count }, bounds);
}

export function pan(view: View, buckets: number, bounds: Bounds): View {
	return clamp({ ...view, end: view.end + buckets }, bounds);
}

/** `factor` scales how many buckets show (below 1 zooms in); `anchor` stays where it is on screen. */
export function zoom(view: View, factor: number, anchor: number, bounds: Bounds): View {
	const count = clampCount(view.count * factor, bounds);
	const fraction = (anchor - (view.end - view.count)) / view.count;
	const left = anchor - fraction * count;
	return clamp({ end: left + count, count }, bounds);
}

export function needsOlder(view: View, bounds: Bounds): boolean {
	return view.end - view.count - bounds.first < view.count;
}
