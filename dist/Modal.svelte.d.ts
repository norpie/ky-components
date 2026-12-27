import type { Snippet } from 'svelte';
interface Props {
    open?: boolean;
    title: string;
    description?: string;
    /**
     * On opening, focus moves into the dialog and stays there until it closes. Set false only for a
     * dialog shown open as an illustration: it then neither takes focus nor holds it, and does not
     * lock the page's scroll.
     */
    trapFocus?: boolean;
    children: Snippet;
}
declare const Modal: import("svelte").Component<Props, {}, "open">;
type Modal = ReturnType<typeof Modal>;
export default Modal;
