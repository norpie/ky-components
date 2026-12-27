/**
 * The items of a long list to have in the DOM: `from` up to but not `to`, and the focused one with
 * its neighbours, so that the focus stays when its item scrolls away and Tab goes on from it.
 */
export function rendered(
	count: number,
	from: number,
	to: number,
	focused: number | undefined
): number[] {
	const indices: number[] = [];
	const kept =
		focused === undefined ? [] : [focused - 1, focused, focused + 1].filter((i) => i < count);
	for (const i of kept) if (i >= 0 && i < from) indices.push(i);
	for (let i = Math.max(0, from); i < Math.min(count, to); i++) indices.push(i);
	for (const i of kept) if (i >= Math.max(from, to)) indices.push(i);
	return indices;
}

export type Key = string | number;

/** A `key` for every index, also one whose item has none to give yet. */
export function keyed(key: ((index: number) => Key | undefined) | undefined, index: number): Key {
	return key ? (key(index) ?? `index-${index}`) : index;
}

/** The item that has the focus: where it was, and what it is known by. */
export interface Focused {
	index: number;
	key: Key;
}

/** Where the focused item is now, which changes when items are put in or taken out before it. */
export function locate(
	count: number,
	key: (index: number) => Key,
	focused: Focused | undefined
): number | undefined {
	if (!focused) return undefined;
	const { index, key: wanted } = focused;
	for (let distance = 0; distance < Math.max(count, index + 1); distance++) {
		for (const i of [index - distance, index + distance]) {
			if (i >= 0 && i < count && key(i) === wanted) return i;
		}
	}
	// Its key has changed, as when a placeholder is replaced by the item.
	return index < count ? index : undefined;
}

/** The handlers for a list whose items carry `data-index`: calls `set` with the focused one. */
export function trackFocus(set: (index: number | undefined) => void) {
	return {
		onfocusin(event: FocusEvent) {
			const item = (event.target as Element).closest<HTMLElement>('[data-index]');
			set(item ? Number(item.dataset.index) : undefined);
		},
		onfocusout(event: FocusEvent & { currentTarget: HTMLElement }) {
			// Within the list `focusin` follows. A microtask would run before it, with nothing focused,
			// and drop the item that is about to take the focus.
			const list = event.currentTarget;
			if (list.contains(event.relatedTarget as Node | null)) return;
			// The window losing the focus leaves it on the element, which is only known afterwards.
			queueMicrotask(() => {
				if (!list.contains(document.activeElement)) set(undefined);
			});
		}
	};
}
