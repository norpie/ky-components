interface Pointer {
	x: number;
	y: number;
	/** How far over the pointer the tooltip stands. */
	above: number;
}

/**
 * What a chart's tooltip is open on. A pointer goes before the keyboard, and when it leaves the
 * reading returns to the keyboard's place.
 */
export class Reading<T> {
	#keyed = $state.raw<{ on: T }>();
	#pointed = $state.raw<{ on: T; pointer: Pointer }>();

	get on(): T | undefined {
		return (this.#pointed ?? this.#keyed)?.on;
	}

	/** Where the pointer is, when a pointer is what reads. */
	get pointer(): Pointer | undefined {
		return this.#pointed?.pointer;
	}

	key(on: T) {
		this.#keyed = { on };
		this.#pointed = undefined;
	}

	point(on: T, pointer: Pointer) {
		this.#pointed = { on, pointer };
	}

	/** The pointer is gone. */
	leave() {
		this.#pointed = undefined;
	}

	/** The focus is gone. */
	blur() {
		this.#keyed = undefined;
	}

	hide() {
		this.leave();
		this.blur();
	}
}

/**
 * For `onkeyup`: reads when Tab brought the focus. A `focus` event also comes when a dialog opens
 * on the chart, which shouldn't open a tooltip.
 */
export const onTabbed = (read: () => void) => (event: KeyboardEvent) => {
	if (event.key === 'Tab') read();
};
