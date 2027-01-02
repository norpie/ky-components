import { type Snippet } from 'svelte';
import type { SidebarGroup } from './types.js';
interface Props {
    groups: SidebarGroup[];
    label: string;
    collapsed: boolean;
    drawer: boolean;
    corner?: Snippet;
    cornerCell?: boolean;
    header?: Snippet;
    footer?: Snippet;
    /** How far the links were scrolled, kept by the owner while the drawer is closed. */
    scrollTop?: number;
    ontoggle: () => void;
    onclose: () => void;
}
declare const SidebarPanel: import("svelte").Component<Props, {}, "scrollTop">;
type SidebarPanel = ReturnType<typeof SidebarPanel>;
export default SidebarPanel;
