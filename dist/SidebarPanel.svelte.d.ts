import type { Snippet } from 'svelte';
import type { SidebarGroup } from './types.js';
interface Props {
    groups: SidebarGroup[];
    label: string;
    collapsed: boolean;
    drawer: boolean;
    header?: Snippet;
    footer?: Snippet;
    ontoggle: () => void;
    onclose: () => void;
}
declare const SidebarPanel: import("svelte").Component<Props, {}, "">;
type SidebarPanel = ReturnType<typeof SidebarPanel>;
export default SidebarPanel;
