// How tall the bar at the window's bottom edge is, as `--bottom-bar-height` on the root element,
// for what has to stay clear of it: toasts, and the scroll margin of fields reached by Tab.

/** A bar whose bottom edge is further than this from the window's is resting in the page. */
const DOCKED_WITHIN = 64;

const heights = new Map<HTMLElement, number>();

function publish() {
	const height = Math.max(0, ...heights.values());
	const style = document.documentElement.style;
	if (height > 0) style.setProperty('--bottom-bar-height', `${height}px`);
	else style.removeProperty('--bottom-bar-height');
}

/** Counts a bar that is showing until the returned function is called. Usable as an attachment. */
export function trackBottomBar(bar: HTMLElement): () => void {
	function measure() {
		const { top, bottom } = bar.getBoundingClientRect();
		const docked = Math.abs(window.innerHeight - bottom) <= DOCKED_WITHIN;
		heights.set(bar, docked ? Math.max(0, window.innerHeight - top) : 0);
		publish();
	}

	const observer = new ResizeObserver(measure);
	observer.observe(bar);
	window.addEventListener('resize', measure);
	window.addEventListener('scroll', measure, { capture: true, passive: true });
	// A bar that slides in is first measured where it starts.
	bar.addEventListener('transitionend', measure);
	measure();

	return () => {
		observer.disconnect();
		window.removeEventListener('resize', measure);
		window.removeEventListener('scroll', measure, { capture: true });
		bar.removeEventListener('transitionend', measure);
		heights.delete(bar);
		publish();
	};
}
