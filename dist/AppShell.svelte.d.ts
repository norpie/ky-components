import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { SidebarGroup } from './types.js';
interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'class'> {
    groups: SidebarGroup[];
    /** The sidebar as the icon rail. */
    collapsed?: boolean;
    /** The phone drawer, opened by the top bar's menu button. */
    open?: boolean;
    /** `localStorage` key that remembers `collapsed`. */
    storageKey?: string;
    /** Accessible name of the navigation. */
    label?: string;
    /**
     * The cell where the sidebar meets the top bar: the place for a `SidebarBrand` or a
     * `SidebarSwitcher`. It fills the cell, and the drawer shows it too.
     */
    corner?: Snippet;
    /** Above the sidebar's links, under the corner, such as a search field. The rail leaves it out. */
    sidebarHeader?: Snippet;
    /** Below the sidebar's links: the place for a `SidebarToggle`. */
    sidebarFooter?: Snippet;
    /** At the left of the top bar, after the menu button: the place for a `Breadcrumb`. */
    breadcrumb?: Snippet;
    /**
     * At the right of the top bar: the place for the user's menu. It ends close to the window's
     * edge, as suits a button. `--bar-gap` is the space it leaves there, so text or a badge at its
     * end lines up with a `Page` under
     * `class="mr-[calc(--spacing(4)-var(--bar-gap))] md:mr-[calc(--spacing(8)-var(--bar-gap))]"`.
     */
    account?: Snippet;
    /** Under the top bar, over the main area's width, such as a notice. Nothing is drawn without it. */
    banner?: Snippet;
    /**
     * The page, in the scrolling main area, `#main`. The window doesn't scroll, so a router's own
     * handling of the scroll position has no effect.
     */
    children: Snippet;
    /** Under the main area, over the whole width: the place for a `BottomNav`. */
    bottom?: Snippet;
    /** Accessible name of the menu button, shown below the `md` breakpoint. */
    menuLabel?: string;
    skipLabel?: string;
    /** Whether Back closes the phone drawer. */
    history?: boolean;
    class?: string;
}
declare const AppShell: import("svelte").Component<Props, {}, "open" | "collapsed">;
type AppShell = ReturnType<typeof AppShell>;
export default AppShell;
