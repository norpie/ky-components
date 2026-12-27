import type { Snippet } from 'svelte';
import type { HTMLButtonAttributes } from 'svelte/elements';
interface Props extends HTMLButtonAttributes {
    children: Snippet;
    /**
     * `accent` is the link colour. `danger` is an action in plain ink that turns red under
     * the pointer, so it reads as available on its own and stays quieter than the accent
     * next to it. Use it for a destructive or cancelling action, alone or beside siblings.
     */
    tone?: 'accent' | 'danger';
}
declare const TextAction: import("svelte").Component<Props, {}, "">;
type TextAction = ReturnType<typeof TextAction>;
export default TextAction;
