import { MediaQuery } from 'svelte/reactivity';

let reduced: MediaQuery | undefined;

function still(): boolean {
	reduced ??= new MediaQuery('(prefers-reduced-motion: reduce)');
	return reduced.current;
}

/**
 * For Svelte's `fly`, `slide` and `flip`, which CSS media queries don't reach:
 * `duration: motion.duration(180)`. Both give 0 to a reader who asked for
 * less movement. A plain `fade` moves nothing and needs neither.
 */
export const motion = {
	/** A duration in milliseconds of something that moves. */
	duration: (ms: number): number => (still() ? 0 : ms),
	/** A distance in pixels, such as the `x` or `y` of `fly`. */
	distance: (px: number): number => (still() ? 0 : px)
};
