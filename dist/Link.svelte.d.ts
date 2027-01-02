import type { Snippet } from 'svelte';
import type { HTMLAnchorAttributes } from 'svelte/elements';
interface Props extends HTMLAnchorAttributes {
    children: Snippet;
    /**
     * `accent` is the link colour. `ink` and `muted` are for a link that should not stand out; a
     * `muted` one darkens to ink under the pointer.
     */
    tone?: 'accent' | 'ink' | 'muted';
}
declare const Link: import("svelte").Component<Props, {}, "">;
type Link = ReturnType<typeof Link>;
export default Link;
