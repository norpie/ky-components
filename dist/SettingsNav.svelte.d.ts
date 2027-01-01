import type { SettingsGroup } from './types.js';
interface Props {
    groups: SettingsGroup[];
    /** Accessible name of the navigation. */
    label?: string;
    class?: string;
}
declare const SettingsNav: import("svelte").Component<Props, {}, "">;
type SettingsNav = ReturnType<typeof SettingsNav>;
export default SettingsNav;
