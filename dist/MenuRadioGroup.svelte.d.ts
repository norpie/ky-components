import type { Snippet } from 'svelte';
interface Props {
    children: Snippet;
    value?: string;
    /** Names the group for a reader, and titles it on screen. */
    label?: string;
    class?: string;
}
declare const MenuRadioGroup: import("svelte").Component<Props, {}, "value">;
type MenuRadioGroup = ReturnType<typeof MenuRadioGroup>;
export default MenuRadioGroup;
