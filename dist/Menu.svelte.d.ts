import type { Snippet } from 'svelte';
interface Props {
    /** What opens the menu. Rendered inside the trigger button. */
    trigger: Snippet;
    children: Snippet;
    open?: boolean;
    /** The accessible name of the trigger, for a trigger that is an icon or an initial. */
    label?: string;
    /** Which edge of the trigger the menu lines up with. */
    align?: 'start' | 'center' | 'end';
    class?: string;
    contentClass?: string;
}
declare const Menu: import("svelte").Component<Props, {}, "open">;
type Menu = ReturnType<typeof Menu>;
export default Menu;
