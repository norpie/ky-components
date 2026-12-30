import type { Attachment } from 'svelte/attachments';

/** What `longPress` does with a held finger. */
export interface LongPressOptions {
	/** Runs once the finger has been held long enough, with the press that began it. */
	onhold: (event: PointerEvent) => void;
	/** Runs just before `onhold`, for the app's own vibration. */
	haptic?: () => void;
	/** How long the finger has to be held, in milliseconds. 450 when left out. */
	delay?: number;
	/** Leaves every touch to the browser. */
	disabled?: boolean;
}

/** A finger that moves further than this is not holding. */
const SLOP = 10;
/** How long after the finger is up its click and menu may still arrive. */
const TRAILING = 400;

/** A press this soon after a scroll's last move is a finger catching the fling, not a hold. */
const FLING = 100;

// The last scroll in the page, heard by one listener for every element with the attachment.
let scrolled: { on: Node; at: number } | undefined;
let attached = 0;
const heard = (event: Event) => (scrolled = { on: event.target as Node, at: event.timeStamp });

function hearScrolls(): () => void {
	if (attached++ === 0) addEventListener('scroll', heard, { capture: true, passive: true });
	return () => {
		if (--attached === 0) removeEventListener('scroll', heard, { capture: true });
	};
}

function catchesFling(node: HTMLElement, down: PointerEvent): boolean {
	return !!scrolled && down.timeStamp - scrolled.at < FLING && scrolled.on.contains(node);
}

const UNSELECTABLE = ['-webkit-user-select', 'user-select', '-webkit-touch-callout'];

/** One finger on the element, from its press until what it may still cause has passed. */
function watchPress(node: HTMLElement, down: PointerEvent, options: LongPressOptions) {
	const listening = new AbortController();
	const { signal } = listening;
	let held = false;
	let lifted = false;
	let trailing: ReturnType<typeof setTimeout> | undefined;

	const before = UNSELECTABLE.map((name) => ({
		name,
		value: node.style.getPropertyValue(name),
		priority: node.style.getPropertyPriority(name)
	}));
	for (const name of UNSELECTABLE) node.style.setProperty(name, 'none');
	let restored = false;
	function restore() {
		if (restored) return;
		restored = true;
		for (const { name, value, priority } of before) node.style.setProperty(name, value, priority);
	}

	let waiting: ReturnType<typeof setTimeout> | undefined = setTimeout(() => {
		waiting = undefined;
		held = true;
		options.haptic?.();
		options.onhold(down);
	}, options.delay ?? 450);
	const stop = () => clearTimeout(waiting);

	function end() {
		stop();
		clearTimeout(trailing);
		lifted = true;
		restore();
		listening.abort();
	}
	function lift() {
		stop();
		lifted = true;
		restore();
		trailing ??= setTimeout(end, TRAILING);
	}

	// On the window, so that they also see what happens after the element is gone.
	function onWindow<K extends keyof WindowEventMap>(
		type: K,
		listener: (event: WindowEventMap[K]) => void
	) {
		addEventListener(type, listener, { capture: true, signal });
	}

	onWindow('pointerdown', (event) => {
		// A new first finger means this one is up, whether that was heard or not.
		if (event.isPrimary) end();
		else stop();
	});
	onWindow('pointermove', (event) => {
		if (event.pointerId !== down.pointerId) return;
		if (Math.hypot(event.clientX - down.clientX, event.clientY - down.clientY) > SLOP) stop();
	});
	onWindow('pointerup', (event) => {
		if (event.pointerId === down.pointerId) lift();
	});
	onWindow('pointercancel', (event) => {
		if (event.pointerId !== down.pointerId) return;
		stop();
		// A pen may have no touch events to say when it is up.
		if (event.pointerType === 'pen') lift();
	});
	// Not while capturing: a drag inside or around the element has then had its say.
	addEventListener(
		'touchmove',
		(event) => {
			if (event.defaultPrevented) stop();
		},
		{ passive: true, signal }
	);
	onWindow('scroll', (event) => {
		const scroller = event.target as Node;
		if (scroller.contains(node) || node.contains(scroller)) stop();
	});
	onWindow('click', (event) => {
		// A click from the keyboard or from script is not this finger's.
		if (!held || !event.isTrusted || event.detail === 0) return;
		event.preventDefault();
		event.stopImmediatePropagation();
	});
	onWindow('contextmenu', (event) => {
		// A mouse's menu has `mouse` here, and the menu key's has nothing.
		const { pointerType } = event as PointerEvent;
		if (pointerType !== 'mouse' && pointerType !== '') event.preventDefault();
	});
	onWindow('dragstart', (event) => event.preventDefault());

	// An element that has left the page still gets its touch events, and the window does not.
	const touched = down.target as HTMLElement;
	const released = (event: TouchEvent) => {
		if (event.targetTouches.length === 0) lift();
	};
	touched.addEventListener('touchend', released, { signal });
	touched.addEventListener('touchcancel', released, { signal });

	return {
		/** The hold fired and the finger is still down. */
		holding: () => held && !lifted,
		/** The hold fired, and what follows it is still being caught. */
		fired: () => held,
		/** Goes on with these options, but for the delay. */
		take: (next: LongPressOptions) => void (options = next),
		signal,
		end
	};
}

type Press = ReturnType<typeof watchPress>;

/** Presses whose attachment has just been taken off, for when it is only being put back anew. */
const leaving = new WeakMap<HTMLElement, Press>();

/** Whether the press is for something in `node` that has its own use for a held or dragged finger. */
function takenInside(node: HTMLElement, target: HTMLElement): boolean {
	const taker = target.closest('input, textarea, [data-no-drag]');
	return target.isContentEditable || (!!taker && taker !== node && node.contains(taker));
}

/**
 * Reports a finger or a pen held still on the element, and keeps the click, the text selection and
 * the browser's menu that the same touch would bring. A mouse and the keyboard are left alone, so
 * what a hold does needs a visible control too. A press on a text field in the element, or on
 * something in it with `data-no-drag`, is also left alone.
 */
export function longPress(options: LongPressOptions): Attachment<HTMLElement> {
	return (node) => {
		if (options.disabled) return;
		let press = leaving.get(node);
		leaving.delete(node);
		press?.take(options);

		const pointerdown = (event: PointerEvent) => {
			if (event.pointerType === 'mouse' || !event.isPrimary || event.button !== 0) return;
			if (takenInside(node, event.target as HTMLElement)) return;
			if (catchesFling(node, event)) return;
			press?.end();
			press = watchPress(node, event, options);
		};
		// Once held, the finger scrolls nothing, and a drag around the element gives the touch up.
		const touchmove = (event: TouchEvent) => {
			if (press?.holding() && event.cancelable) event.preventDefault();
		};

		const unhear = hearScrolls();
		node.addEventListener('pointerdown', pointerdown);
		// From the start, since the browser decides at the touch whether a move can be prevented.
		node.addEventListener('touchmove', touchmove, { passive: false });
		return () => {
			unhear();
			node.removeEventListener('pointerdown', pointerdown);
			const last = press;
			const still = () => node.removeEventListener('touchmove', touchmove);
			if (!last || last.signal.aborted) return still();
			leaving.set(node, last);
			queueMicrotask(() => {
				if (leaving.get(node) !== last) return still();
				leaving.delete(node);
				// What has fired goes on catching its click and its moves, though its element may be gone.
				if (last.fired()) return last.signal.addEventListener('abort', still);
				last.end();
				still();
			});
		};
	};
}
