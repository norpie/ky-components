import { type Snippet } from 'svelte';
import type { SidebarGroup } from './types.js';
interface Props {
    groups: SidebarGroup[];
    /** Shown as the icon rail rather than the full width. */
    collapsed?: boolean;
    /** The phone drawer, below the `md` breakpoint. */
    open?: boolean;
    /**
     * `localStorage` key that remembers `collapsed`. It is read after mount, so a prerendered
     * page paints expanded first.
     */
    storageKey?: string;
    /** Accessible name of the navigation. */
    label?: string;
    /**
     * A cell above everything else, as tall as `AppShell`'s top bar: the place for a
     * `SidebarBrand` or a `SidebarSwitcher`, which fill it.
     */
    corner?: Snippet;
    /** Keeps the cell's place in the sidebar when there is no `corner`. */
    cornerCell?: boolean;
    /** Above the links, under the corner, such as a search field. The rail leaves it out. */
    header?: Snippet;
    /** Below the links: the place for a `SidebarToggle`. */
    footer?: Snippet;
    /** Whether Back closes the drawer. */
    history?: boolean;
    class?: string;
}
declare const Sidebar: import("svelte").Component<Props, {}, "open" | "collapsed">;
type Sidebar = ReturnType<typeof Sidebar>;
export default Sidebar;
