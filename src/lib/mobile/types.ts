import type { Component } from 'svelte';
import type { IconProps } from '../types.js';

/** What a swipe on a `SwipeRow` leads to. */
export interface SwipeAction {
	/** Drawn under the icon. */
	label: string;
	icon: Component<IconProps>;
	/** The colour of its ground. `neutral` when left out. */
	tone?: 'neutral' | 'accent' | 'danger';
	/** Runs on the action. For `dismiss`, a row that is still there afterwards comes back. */
	onselect: () => unknown;
}
