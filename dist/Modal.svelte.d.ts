import type { Snippet } from 'svelte';
import { type DialogAttributes } from './dialog.js';
interface Props extends DialogAttributes {
    open?: boolean;
    title: string;
    description?: string;
    /**
     * `sm` is as narrow as a confirmation, `md` is for a form, `lg` for two columns and `xl` for a wide
     * table or a calendar. A sheet has one width.
     */
    size?: 'sm' | 'md' | 'lg' | 'xl';
    /**
     * Stays in view under the content, which scrolls: for the deciding buttons. A submit button here
     * names its form with `form="id"`.
     */
    footer?: Snippet;
    /**
     * Opens as a sheet from the bottom edge on a phone or a touch screen. Set false to keep it
     * centred.
     */
    sheet?: boolean;
    /**
     * Whether a press outside closes it, and a pull when it is a sheet. Set false where that would lose
     * what was typed: then only the close button, Escape, Back and the app close it.
     */
    dismissible?: boolean;
    /** Whether Back closes it, as a sheet or on a touch screen. */
    history?: boolean;
    /** Of the close button. */
    closeLabel?: string;
    /**
     * On opening, focus moves into the dialog and stays there until it closes. Set false only for a
     * dialog shown open as an illustration: it then neither takes focus nor holds it, does not lock
     * the page's scroll and leaves Back alone.
     */
    trapFocus?: boolean;
    children: Snippet;
}
declare const Modal: import("svelte").Component<Props, {}, "open">;
type Modal = ReturnType<typeof Modal>;
export default Modal;
