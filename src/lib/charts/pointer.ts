/**
 * How a chart is read by pointer. A mouse reads while it is over the chart; what a finger or pen
 * read stays until a press outside. The element the events go on needs
 * `touch-pan-y touch-pinch-zoom`, so that a vertical drag still scrolls the page.
 */
export function pointerReader(read: (event: PointerEvent) => void, hide: () => void) {
	let held: Node | undefined;

	function track(event: PointerEvent) {
		held = event.pointerType === 'mouse' ? undefined : (event.currentTarget as Node);
		read(event);
	}

	return {
		events: {
			onpointerdown: track,
			onpointermove: track,
			onpointerleave: (event: PointerEvent) => {
				if (event.pointerType === 'mouse') hide();
			},
			onpointercancel: hide
		},
		/** For `svelte:document`, in the capture phase. */
		pressOutside(event: PointerEvent) {
			if (held && !held.contains(event.target as Node)) hide();
		}
	};
}

/** How far over the pointer a tooltip stands, so that a finger or pen doesn't cover it. */
export const tipAbove = (event: PointerEvent) => (event.pointerType === 'mouse' ? 10 : 24);
