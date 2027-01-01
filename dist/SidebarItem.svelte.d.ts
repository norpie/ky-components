import type { Component } from 'svelte';
import type { IconProps, SidebarCountTone, SidebarTone } from './types.js';
interface Props {
    label: string;
    icon?: Component<IconProps>;
    /** Renders a link; without it, a button. */
    href?: string;
    active?: boolean;
    tone?: SidebarTone;
    /** Accessible name where it differs from the visible label. In the rail the label is used. */
    'aria-label'?: string;
    /** Tooltip text in the rail, where it differs from the label. */
    tooltip?: string;
    /** Shown when above zero, or as text when not empty. */
    count?: number | string;
    countTone?: SidebarCountTone;
    onclick?: (event: MouseEvent) => void;
    /** What a menu's trigger puts on its button. With it, the row has a caret. */
    menu?: Record<string, unknown>;
}
declare const SidebarItem: Component<Props, {}, "">;
type SidebarItem = ReturnType<typeof SidebarItem>;
export default SidebarItem;
