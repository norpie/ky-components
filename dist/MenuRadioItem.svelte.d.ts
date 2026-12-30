import type { Snippet } from 'svelte';
interface Props {
    value: string;
    children: Snippet;
    disabled?: boolean;
    class?: string;
}
declare const MenuRadioItem: import("svelte").Component<Props, {}, "">;
type MenuRadioItem = ReturnType<typeof MenuRadioItem>;
export default MenuRadioItem;
