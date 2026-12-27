import type { Snippet } from 'svelte';
import type { SidebarGroup } from './types.js';
interface Props {
    groups: SidebarGroup[];
    /** The sidebar as the icon rail. */
    collapsed?: boolean;
    /** The phone drawer, opened by the top bar's menu button. */
    open?: boolean;
    /** `localStorage` key that remembers `collapsed`. */
    storageKey?: string;
    /** Accessible name of the navigation. */
    label?: string;
    /** Above the sidebar's links: the place for a `SidebarSwitcher`. */
    sidebarHeader?: Snippet;
    /** Below the sidebar's links: the place for a `SidebarToggle`. */
    sidebarFooter?: Snippet;
    /** In the top bar, after the menu button: the place for a `Breadcrumb`. */
    breadcrumb?: Snippet;
    /** At the right of the top bar: the place for the user's menu. */
    account?: Snippet;
    /** Full width under the top bar, such as a notice. Nothing is drawn without it. */
    banner?: Snippet;
    /** The page, in the scrolling main area. */
    children: Snippet;
    /** Accessible name of the menu button, shown below the `md` breakpoint. */
    menuLabel?: string;
    skipLabel?: string;
    class?: string;
}
declare const AppShell: import("svelte").Component<Props, {}, "open" | "collapsed">;
type AppShell = ReturnType<typeof AppShell>;
export default AppShell;
