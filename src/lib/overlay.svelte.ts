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
	/** Where Back closes it: as a `sheet` (the default), on a phone in any form, or everywhere. */
	backs?: 'sheet' | 'touch' | 'always';
}

/** After the longest way out, 180 ms. */
const GONE = 250;

const openDialog = '[role="dialog"][data-state="open"], [role="alertdialog"][data-state="open"]';

/** What an overlay shares: the form it opens in, and its place on the back stack. */
export function createOverlay(options: OverlayOptions) {
	const touch = new MediaQuery('(max-width: 47.99rem), (pointer: coarse)');
	const open = $derived(options.open());

	// The form is chosen on opening and kept until the overlay has closed, so that resizing the window
	// doesn't remount it and lose what was typed. Derived, since an effect comes too late: the other
	// form would mount first, and swapping it can leave the page locked against taps.
	let last = { onPhone: false, sheet: false, place: 0 };
	const form = $derived.by(() => {
		if (open) {
			untrack(() => {
				const onPhone = touch.current;
				const over = typeof document !== 'undefined' && document.querySelector(openDialog);
				last = {
					onPhone,
					sheet: onPhone && options.sheet(),
					place: over ? last.place + 1 : last.place
				};
			});
		}
		return last;
	});

	const where = $derived(
		{ sheet: form.sheet, touch: form.onPhone, always: true }[options.backs ?? 'sheet']
	);
	const registers = $derived(open && options.history() && where);
	$effect(() => {
		if (registers) return untrack(() => backStack.open(options.close));
	});

	// The focus goes back to what opened it. Where a dialog closes together with the one it was opened
	// from, bits-ui leaves the focus on the body. So does a link that was followed, and that is right.
	let returning: ReturnType<typeof setTimeout> | undefined;
	$effect(() => {
		if (!open) return;
		clearTimeout(returning);
		const opener = document.activeElement;
		const place = location.pathname + location.hash;
		return () => {
			returning = setTimeout(() => {
				// A test can have taken its page away by now.
				if (typeof document === 'undefined') return;
				if (document.activeElement !== document.body || !opener?.isConnected) return;
				if (location.pathname + location.hash !== place) return;
				(opener as HTMLElement).focus({ preventScroll: true });
			}, GONE);
		};
	});

	onMount(listen);

	return {
		get sheet() {
			return form.sheet;
		},
		/**
		 * The key of a dialog's portal. It changes when the dialog opens over another one, since a portal
		 * keeps its place in the document from when it was mounted, and dialogs are stacked in that order.
		 */
		get place() {
			return form.place;
		}
	};
}
