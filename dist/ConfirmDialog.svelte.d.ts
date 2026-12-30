import type { Snippet } from 'svelte';
import { type DialogAttributes } from './dialog.js';
interface Props extends DialogAttributes {
    open?: boolean;
    /** The question: "Delete this record?" */
    title: string;
    /**
     * What confirming does, and whether it can be undone. A snippet can hold paragraphs, a list or a
     * link.
     */
    description?: string | Snippet;
    /** The confirm button's look. With `danger`, focus starts on Cancel, unless `focus` says otherwise. */
    variant?: 'primary' | 'danger';
    /** The button the focus starts on. */
    focus?: 'cancel' | 'confirm';
    /** Whether Back closes it on a phone or a touch screen. */
    history?: boolean;
    confirmLabel?: string;
    cancelLabel?: string;
    /**
     * The action. The dialog is busy until the promise it returns settles, then closes. If it throws
     * or rejects, the dialog stays open and shows the error's message.
     */
    onconfirm: () => unknown;
    /** Announced while the action runs. */
    busyText?: string;
    /** Shown when the action fails with something that isn't an `Error`, or has no message. */
    errorText?: string;
    /**
     * Set false only for a dialog shown open as an illustration: it then neither takes focus nor holds
     * it, does not lock the page's scroll and leaves Back alone.
     */
    trapFocus?: boolean;
}
declare const ConfirmDialog: import("svelte").Component<Props, {}, "open">;
type ConfirmDialog = ReturnType<typeof ConfirmDialog>;
export default ConfirmDialog;
