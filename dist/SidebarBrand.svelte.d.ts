import type { Snippet } from 'svelte';
import type { HTMLAnchorAttributes } from 'svelte/elements';
interface Props extends Omit<HTMLAnchorAttributes, 'children'> {
    /** Where the application starts. Without one it is not a link. */
    href?: string;
    /**
     * The application's name, set after the mark. The rail doesn't draw it, and has it as the
     * link's accessible name.
     */
    name?: string;
    /**
     * The mark, or without a `name` the whole wordmark. `rail` says there is room for the mark
     * alone.
     */
    children: Snippet<[{
        rail: boolean;
    }]>;
    class?: string;
}
declare const SidebarBrand: import("svelte").Component<Props, {}, "">;
type SidebarBrand = ReturnType<typeof SidebarBrand>;
export default SidebarBrand;
