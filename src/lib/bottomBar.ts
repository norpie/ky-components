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
	let moved: IntersectionObserver | undefined;
	let place = '';

	function measure() {
		const { top, right, bottom, left } = bar.getBoundingClientRect();
		const { innerWidth, innerHeight } = window;
		const docked = Math.abs(innerHeight - bottom) <= DOCKED_WITHIN;
		heights.set(bar, docked ? Math.max(0, innerHeight - top) : 0);
		publish();

		const inset = [top, innerWidth - right, innerHeight - bottom, left]
			.map((edge) => `${-Math.floor(edge)}px`)
			.join(' ');
		if (inset !== place) {
			place = inset;
			watch(inset);
		}
	}

	// Content that grows or shrinks around the bar moves it without a scroll or a resize. The observed
	// area is where the bar is now, so it reports when the bar leaves that place.
	function watch(rootMargin: string) {
		moved?.disconnect();
		let first = true;
		moved = new IntersectionObserver(
			() => {
				if (!first) measure();
				first = false;
			},
			{ rootMargin, threshold: 1 }
		);
		moved.observe(bar);
	}

	const resized = new ResizeObserver(measure);
	resized.observe(bar);
	window.addEventListener('resize', measure);
	window.addEventListener('scroll', measure, { capture: true, passive: true });
	// A bar that slides in, or a sheet it is in, is first measured where it starts.
	const slid = (event: TransitionEvent) => {
		if ((event.target as Node).contains(bar)) measure();
	};
	window.addEventListener('transitionend', slid, true);
	measure();

	return () => {
		resized.disconnect();
		moved?.disconnect();
		window.removeEventListener('resize', measure);
		window.removeEventListener('scroll', measure, { capture: true });
		window.removeEventListener('transitionend', slid, true);
		heights.delete(bar);
		publish();
	};
}
