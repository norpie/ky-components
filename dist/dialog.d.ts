export declare const dialogOverlay: string;
/** The centred box. Its width and layout are the dialog's own. */
export declare const dialogContent: string;
export declare const dialogTitle = "text-lg font-semibold wrap-anywhere text-ink";
export declare const dialogDescription = "mt-2 text-sm wrap-anywhere text-ink-muted";
/**
 * Keeps a dialog open while a toast is used. On touch this runs after the toast's own click, which may
 * already have removed the target from the page.
 */
export declare function ignoreToaster(event: Event): void;
