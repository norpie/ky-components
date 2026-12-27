import { onMount, untrack } from 'svelte';
import { MediaQuery } from 'svelte/reactivity';
import { backStack, listen } from './backStack.js';

interface OverlayOptions {
	open: () => boolean;
	close: () => void;
	/** Whether this overlay may take the sheet's form on a phone. */
	sheet: () => boolean;
	/** Whether Back closes it. */
	history: () => boolean;
	/** Registers with the back stack in either form. */
	always?: boolean;
}

/** What an overlay shares: the form it opens in, and its place on the back stack. */
export function createOverlay(options: OverlayOptions) {
	const touch = new MediaQuery('(max-width: 47.99rem), (pointer: coarse)');
	const open = $derived(options.open());
	let sheet = $state(false);

	// The form is kept until the overlay has closed, so that resizing the window doesn't remount it
	// and lose what was typed.
	$effect.pre(() => {
		if (open) untrack(() => (sheet = options.sheet() && touch.current));
	});

	const registers = $derived(open && options.history() && (options.always || sheet));
	$effect(() => {
		if (registers) return untrack(() => backStack.open(options.close));
	});

	onMount(listen);

	return {
		get sheet() {
			return sheet;
		}
	};
}
