import type { SwitcherEntry } from './types.js';
interface Props {
    /** The menu's heading, and with the current entry the rail trigger's accessible name. */
    label: string;
    entries: SwitcherEntry[];
    /**
     * The `id` of the current entry. Without one, the first entry is current. While it matches no
     * entry, the trigger shows `label`.
     */
    value?: string;
    onselect?: (id: string) => void;
    /** A last action under the entries, such as creating a new one. */
    add?: {
        label: string;
        onselect: () => void;
    };
    open?: boolean;
}
declare const SidebarSwitcher: import("svelte").Component<Props, {}, "open" | "value">;
type SidebarSwitcher = ReturnType<typeof SidebarSwitcher>;
export default SidebarSwitcher;
