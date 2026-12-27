export interface ToastOptions {
    /** A bold line above the message, such as "Order refused" above the API's error. */
    title?: string;
    /** Milliseconds before the toast dismisses itself. Success defaults to 5000; an error has no timeout. */
    duration?: number;
}
export type ToastKind = 'success' | 'error';
export interface ToastItem {
    id: number;
    kind: ToastKind;
    message: string;
    title?: string;
}
/**
 * Shows a toast in the app's `Toaster`. `success` dismisses itself after five seconds, paused while
 * the pointer or focus is on it; `error` stays until dismissed. Both return the toast's id for
 * `dismiss`. On the server they do nothing and return -1.
 */
export declare const toast: {
    success: (message: string, options?: ToastOptions) => number;
    error: (message: string, options?: ToastOptions) => number;
    dismiss(id: number): void;
};
/** Read by `Toaster`; not part of the package's public API. */
export declare function toasts(): readonly ToastItem[];
/** Stops a toast's countdown, keeping the time it has left. */
export declare function pauseToast(id: number): void;
export declare function resumeToast(id: number): void;
