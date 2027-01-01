import type { Snippet } from 'svelte';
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
    /** Drawn before the current entry in place of its icon, such as the application's mark. */
    mark?: Snippet;
    /** A last action under the entries, such as creating a new one. */
    add?: {
        label: string;
        onselect: () => void;
    };
    open?: boolean;
    /** On a phone and a touch screen the menu is a sheet at the bottom of the window. */
    sheet?: boolean;
    /** Whether Back closes the sheet. */
    history?: boolean;
    /** Of the sheet's close button, which shows when it has the keyboard focus. */
    closeLabel?: string;
}
declare const SidebarSwitcher: import("svelte").Component<Props, {}, "value" | "open">;
type SidebarSwitcher = ReturnType<typeof SidebarSwitcher>;
export default SidebarSwitcher;
