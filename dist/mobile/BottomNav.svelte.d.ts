import type { BottomNavItem } from './types.js';
interface Props {
    /** The destinations, two to five. */
    items: BottomNavItem[];
    /** Names the navigation for a screen reader. */
    label?: string;
    /** On the `nav`. It is hidden from `md` up, which `md:block` undoes. */
    class?: string;
}
declare const BottomNav: import("svelte").Component<Props, {}, "">;
type BottomNav = ReturnType<typeof BottomNav>;
export default BottomNav;
