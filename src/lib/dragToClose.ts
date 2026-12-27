import type { Attachment } from 'svelte/attachments';

/** The first few pixels decide between a drag and a scroll. */
const SLOP = 6;

function scrolled(target: Element, sheet: Element): boolean {
	for (let node: Element | null = target; node; node = node.parentElement) {
		if (node.scrollTop > 0) return true;
		if (node === sheet) return false;
	}
	return false;
}

/**
 * Lets a sheet be dragged down and off the screen: with a finger anywhere on it, unless what is under
 * the finger can still scroll up, and with a mouse by its `[data-sheet-handle]`. What needs the drag
 * itself has `data-no-drag`.
 */
export function dragToClose(close: () => void): Attachment<HTMLElement> {
	return (sheet) => {
		let start: { x: number; y: number } | null = null;
		let dragging = false;
		let last = { y: 0, time: 0 };
		let speed = 0;

		function begin(x: number, y: number) {
			start = { x, y };
			dragging = false;
			last = { y, time: performance.now() };
			speed = 0;
		}

		/** Whether the move belongs to the drag. */
		function move(x: number, y: number): boolean {
			if (!start) return false;
			const dx = x - start.x;
			const dy = y - start.y;
			if (!dragging) {
				if (Math.hypot(dx, dy) < SLOP) return false;
				if (dy <= Math.abs(dx)) {
					start = null;
					return false;
				}
				dragging = true;
				sheet.dataset.dragging = '';
			}
			const now = performance.now();
			if (now > last.time) speed = (y - last.y) / (now - last.time);
			last = { y, time: now };
			sheet.style.translate = `0 ${Math.max(0, dy)}px`;
			return true;
		}

		function end(cancelled = false) {
			if (!dragging) {
				start = null;
				return;
			}
			const distance = last.y - (start?.y ?? last.y);
			const resting = performance.now() - last.time > 100;
			start = null;
			dragging = false;
			delete sheet.dataset.dragging;
			const far = distance > sheet.offsetHeight / 3;
			const flung = !resting && speed > 0.5;
			if (!cancelled && distance > 0 && (far || flung)) close();
			// The sheet's own transition takes it from where it was let go, back up or off the screen.
			requestAnimationFrame(() => {
				// Under reduced motion it has none, and fades where it is.
				const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
				if (!still || sheet.dataset.state !== 'closed') sheet.style.translate = '';
			});
		}

		const touchstart = (event: TouchEvent) => {
			const target = event.target as Element;
			if (event.touches.length > 1) return end(true);
			if (target.closest('input[type=range], [data-no-drag]') || scrolled(target, sheet)) {
				start = null;
				return;
			}
			begin(event.touches[0].clientX, event.touches[0].clientY);
		};
		const touchmove = (event: TouchEvent) => {
			if (move(event.touches[0].clientX, event.touches[0].clientY) && event.cancelable) {
				event.preventDefault();
			}
		};
		const touchend = () => end();
		const touchcancel = () => end(true);

		const mousemove = (event: PointerEvent) => void move(event.clientX, event.clientY);
		const release = (event?: PointerEvent) => {
			removeEventListener('pointermove', mousemove);
			removeEventListener('pointerup', release);
			removeEventListener('pointercancel', release);
			end(event?.type !== 'pointerup');
		};
		const pointerdown = (event: PointerEvent) => {
			if (event.pointerType === 'touch' || event.button !== 0) return;
			if (!(event.target as Element).closest('[data-sheet-handle]')) return;
			event.preventDefault();
			begin(event.clientX, event.clientY);
			addEventListener('pointermove', mousemove);
			addEventListener('pointerup', release);
			addEventListener('pointercancel', release);
		};

		sheet.addEventListener('touchstart', touchstart, { passive: true });
		sheet.addEventListener('touchmove', touchmove, { passive: false });
		sheet.addEventListener('touchend', touchend);
		sheet.addEventListener('touchcancel', touchcancel);
		sheet.addEventListener('pointerdown', pointerdown);
		return () => {
			sheet.removeEventListener('touchstart', touchstart);
			sheet.removeEventListener('touchmove', touchmove);
			sheet.removeEventListener('touchend', touchend);
			sheet.removeEventListener('touchcancel', touchcancel);
			sheet.removeEventListener('pointerdown', pointerdown);
			release();
		};
	};
}
