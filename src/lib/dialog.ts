export const dialogOverlay = 'fixed inset-0 z-60 bg-scrim';
export const dialogContent =
	'fixed top-1/2 left-1/2 z-61 max-h-[calc(100dvh-2rem)] w-[min(27.5rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-panel border border-line-strong bg-surface-raised p-5 shadow-panel';
export const dialogTitle = 'text-xl font-medium wrap-anywhere text-ink';
export const dialogDescription = 'mt-3 text-sm wrap-anywhere text-ink-muted';

/**
 * Keeps a dialog open while a toast is used. On touch this runs after the toast's own click, which may
 * already have removed the target from the page.
 */
export function ignoreToaster(event: Event) {
	const target = event.target as Element;
	if (!target.isConnected || target.closest('[data-toaster]')) event.preventDefault();
}
