import type { Snippet } from 'svelte';
interface Props {
    children: Snippet;
    onSelect?: () => void;
    /** Renders the item as a link, so middle-click and "open in new tab" work. */
    href?: string;
    disabled?: boolean;
    /** The one of several that is in use: with a check in the accent. */
    current?: boolean;
    /** An item that deletes or destroys. */
    danger?: boolean;
    class?: string;
}
declare const MenuItem: import("svelte").Component<Props, {}, "">;
type MenuItem = ReturnType<typeof MenuItem>;
export default MenuItem;
