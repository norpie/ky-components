import type { Snippet } from 'svelte';
import type { HTMLAnchorAttributes, HTMLAttributes } from 'svelte/elements';
type Rest = Omit<HTMLAttributes<HTMLElement>, 'children' | 'class' | 'role' | 'tabindex'> & Pick<HTMLAnchorAttributes, 'target' | 'rel' | 'download'>;
/**
 * Other attributes go on the item, or on the `<a>` of a link. An `onclick` runs before `onSelect`,
 * and its `preventDefault()` skips that, keeps the menu open and stops a link from being followed.
 * A disabled item runs no handlers for a press or a key.
 */
interface Props extends Rest {
    children: Snippet;
    onSelect?: () => void;
    /** Renders the item as a link, so middle-click and "open in new tab" work. */
    href?: string;
    disabled?: boolean;
    /**
     * The one of several that is in use: with a check in the accent. Sets `aria-current` to true,
     * unless you give it a value such as `page`.
     */
    current?: boolean;
    /** An item that deletes or destroys. */
    danger?: boolean;
    class?: string;
}
declare const MenuItem: import("svelte").Component<Props, {}, "">;
type MenuItem = ReturnType<typeof MenuItem>;
export default MenuItem;
