import type { Component, Snippet } from 'svelte';
import type { IconProps } from './types.js';
interface Props {
    /** On the row, and the title of the sheet. The rail shows it in a tooltip. */
    label: string;
    /** Without one, the icon rail shows the label's first letter. */
    icon?: Component<IconProps>;
    /** What the menu holds, as in a `Menu`. */
    children: Snippet;
    open?: boolean;
    /** On a phone and a touch screen the menu is a sheet at the bottom of the window. */
    sheet?: boolean;
    /** Whether Back closes the sheet. */
    history?: boolean;
    /** Of the sheet's close button, which shows when it has the keyboard focus. */
    closeLabel?: string;
    contentClass?: string;
}
declare const SidebarMenu: Component<Props, {}, "open">;
type SidebarMenu = ReturnType<typeof SidebarMenu>;
export default SidebarMenu;
