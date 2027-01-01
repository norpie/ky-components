import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLDivElement> {
    /** The buttons, the confirming one last. */
    children: Snippet;
}
declare const DialogActions: import("svelte").Component<Props, {}, "">;
type DialogActions = ReturnType<typeof DialogActions>;
export default DialogActions;
