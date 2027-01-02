import { dialogMotion, scrimMotion } from './overlayMotion.js';

// On the layer of the content, so that a dialog opened from another one dims it.
export const dialogOverlay = `fixed inset-0 z-61 bg-scrim ${scrimMotion}`;
/** The centred box. Its width and layout are the dialog's own. */
export const dialogContent = `fixed top-1/2 left-1/2 z-61 max-h-[calc(100dvh-2rem)] -translate-x-1/2 -translate-y-1/2 rounded-panel border border-line-strong bg-surface-raised shadow-panel outline-none ${dialogMotion}`;
export const dialogTitle = 'text-lg font-semibold wrap-anywhere text-ink';
export const dialogDescription = 'mt-2 text-sm wrap-anywhere text-ink-muted';

/**
 * Keeps a dialog open while a toast is used. On touch this runs after the toast's own click, which may
 * already have removed the target from the page.
 */
export function ignoreToaster(event: Event) {
	const target = event.target as Element;
	if (!target.isConnected || target.closest('[data-toaster]')) event.preventDefault();
}

/** What a caller can put on a dialog's element. All of `HTMLAttributes` is too much for TypeScript beside bits-ui's props. */
export interface DialogAttributes {
	id?: string;
	[data: `data-${string}`]: string | number | boolean | undefined;
}
