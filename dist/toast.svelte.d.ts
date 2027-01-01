export interface ToastOptions {
    /** A bold line above the message, such as "Order refused" above the API's error. */
    title?: string;
    /** Milliseconds before the toast dismisses itself. Success and info default to 5000; an error has no timeout. */
    duration?: number;
    /**
     * A button after the message, such as "Undo", which also dismisses the toast. The toast still times
     * out, and a reader with a screen reader or a keyboard may not reach it before that, so it can't be
     * the only way to do this. A longer `duration` gives more time.
     */
    action?: {
        label: string;
        onclick: () => void;
    };
}
export type ToastKind = 'success' | 'info' | 'error';
export interface ToastItem {
    id: number;
    kind: ToastKind;
    message: string;
    title?: string;
    action?: ToastOptions['action'];
}
/**
 * Shows a toast in the app's `Toaster`. `success` and `info`, which is for what is neither a success
 * nor a failure, dismiss themselves after five seconds, paused while the pointer or focus is on
 * them; `error` stays until dismissed. All three return the toast's id for `dismiss`. On the server
 * they do nothing and return -1.
 */
export declare const toast: {
    success: (message: string, options?: ToastOptions) => number;
    info: (message: string, options?: ToastOptions) => number;
    error: (message: string, options?: ToastOptions) => number;
    dismiss(id: number): void;
};
/** Read by `Toaster`; not part of the package's public API. */
export declare function toasts(): readonly ToastItem[];
/** Stops a toast's countdown, keeping the time it has left. */
export declare function pauseToast(id: number): void;
export declare function resumeToast(id: number): void;
