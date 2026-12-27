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
    /** Above the links: the place for a `SidebarSwitcher`. */
    header?: Snippet;
    /** Below the links: the place for a `SidebarToggle`. */
    footer?: Snippet;
    class?: string;
}
declare const Sidebar: import("svelte").Component<Props, {}, "open" | "collapsed">;
type Sidebar = ReturnType<typeof Sidebar>;
export default Sidebar;
